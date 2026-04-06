import { useEffect } from 'react';
import { useAppSelector, useAppDispatch } from '../store/hooks';
import { openModal, closeModal } from '../store/modalSlice';

export const AuthErrorListener = () => {
    const authError = useAppSelector((s) => s.auth.error);
    const dispatch = useAppDispatch();

    useEffect(() => {
        if (authError) {
            if (typeof authError === 'string') {
                dispatch(openModal({ title: 'Authentication', message: authError, kind: 'error' }));
            } else {
                // Construct AuthError object
                dispatch(openModal({
                    title: authError.title ?? 'Authentication',
                    message: authError.message,
                    kind: 'error',
                    confirmAction: authError.confirmAction,
                    cancelAction: authError.cancelAction,
                    confirmLabel: authError.confirmLabel,
                    cancelLabel: authError.cancelLabel
                }));
            }
        } else {
            dispatch(closeModal());
        }
    }, [authError, dispatch]);

    return null;
};

export default AuthErrorListener;
