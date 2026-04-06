import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export type ModalKind = 'error' | 'info' | 'warning' | 'success';

export type ActionDescriptor = { type: string; payload?: unknown };

export type ModalState = {
    open: boolean;
    title?: string;
    message?: string;
    kind?: ModalKind;
    // optional actions the modal will dispatch when Confirm/Cancel are pressed
    confirmAction?: ActionDescriptor;
    cancelAction?: ActionDescriptor;
    confirmLabel?: string;
    cancelLabel?: string;
};

const initialState: ModalState = {
    open: false,
    title: undefined,
    message: undefined,
    kind: 'info',
    confirmAction: undefined,
    cancelAction: undefined,
    confirmLabel: undefined,
    cancelLabel: undefined,
};

const modalSlice = createSlice({
    name: 'modal',
    initialState,
    reducers: {
        openModal(state, action: PayloadAction<{ title?: string; message?: string; kind?: ModalKind; confirmAction?: ActionDescriptor; cancelAction?: ActionDescriptor; confirmLabel?: string; cancelLabel?: string }>) {
            state.open = true;
            state.title = action.payload.title;
            state.message = action.payload.message;
            state.kind = action.payload.kind ?? 'info';
            state.confirmAction = action.payload.confirmAction;
            state.cancelAction = action.payload.cancelAction;
            state.confirmLabel = action.payload.confirmLabel;
            state.cancelLabel = action.payload.cancelLabel;
        },
        closeModal(state) {
            state.open = false;
            state.title = undefined;
            state.message = undefined;
            state.confirmAction = undefined;
            state.cancelAction = undefined;
            state.confirmLabel = undefined;
            state.cancelLabel = undefined;
        }
    }
});

export const { openModal, closeModal } = modalSlice.actions;
export default modalSlice.reducer;
