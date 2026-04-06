/* eslint-disable @typescript-eslint/no-explicit-any */
import { Button, ComposedModal, ModalHeader, ModalBody, ModalFooter } from 'carbon-components-react';
import { useAppSelector, useAppDispatch } from '../store/hooks';
import { closeModal } from '../store/modalSlice';
import { setError as setSliceError, logout as logoutAction } from '../store/authSlice';
import { clearAuth } from '../api/auth';
import { RoutePaths } from '../routes/paths';

export const AuthModal = () => {
    const modal = useAppSelector((s) => (s as any).modal);
    const dispatch = useAppDispatch();

    const handleClose = () => {
        dispatch(closeModal());
        // clear auth error as well so modal doesn't reopen
        dispatch(setSliceError(null));
    };

    const handleConfirm = () => {
        if (modal.confirmAction) {
            // special-case the logout-and-redirect descriptor used by Navbar
            if ((modal.confirmAction as any).type === 'auth/logoutAndRedirect') {
                clearAuth();
                dispatch(logoutAction());
                window.location.href = RoutePaths.LOGIN;
            } else {
                dispatch(modal.confirmAction as any);
            }
        }
        handleClose();
    };

    const handleCancel = () => {
        if (modal.cancelAction) {
            dispatch(modal.cancelAction as any);
        }
        handleClose();
    };

    return (
        <ComposedModal open={!!modal.open} onClose={handleClose}>
            <ModalHeader title={modal.title ?? (modal.kind === 'error' ? 'Error' : 'Message')} />
            <ModalBody>
                <p>{modal.message}</p>
            </ModalBody>
            <ModalFooter>
                {modal.cancelAction ? (
                    <Button kind="secondary" onClick={handleCancel}>{modal.cancelLabel ?? 'Cancel'}</Button>
                ) : null}

                {modal.confirmAction ? (
                    <Button kind="primary" onClick={handleConfirm}>{modal.confirmLabel ?? 'Confirm'}</Button>
                ) : (
                    <Button kind="secondary" onClick={handleClose}>Close</Button>
                )}
            </ModalFooter>
        </ComposedModal>
    );
};

export default AuthModal; 
