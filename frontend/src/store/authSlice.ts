import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { AuthUser, AuthResponse, getToken, getUser, saveAuth, clearAuth } from '../api/auth';

export type ActionDescriptor = { type: string; payload?: unknown };

export type AuthError = {
    message: string;
    title?: string;
    confirmAction?: ActionDescriptor;
    cancelAction?: ActionDescriptor;
    confirmLabel?: string;
    cancelLabel?: string;
};

export type AuthState = {
    isAuthenticated: boolean;
    token: string | null;
    user: AuthUser | null;
    roles: string[];
    permissions: string[];
    loading: boolean;
    error: string | AuthError | null;
};

const initialUser = getUser();
const initialToken = getToken();

const initialState: AuthState = {
    isAuthenticated: !!initialToken,
    token: initialToken,
    user: initialUser,
    roles: initialUser?.roles ?? [],
    permissions: initialUser?.permissions ?? [],
    loading: false,
    error: null,
};

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        setLoading(state, action: PayloadAction<boolean>) {
            state.loading = action.payload;
        },
        // accept either a string message or an AuthError object
        setError(state, action: PayloadAction<string | AuthError | null>) {
            state.error = action.payload;
        },
        setCredentials(state, action: PayloadAction<AuthResponse>) {
            const payload = action.payload;

            if (payload.token) {
                state.token = payload.token;
                state.isAuthenticated = true;
            }

            if (payload.user) {
                state.user = payload.user;
                state.roles = payload.user.roles ?? [];
                state.permissions = payload.user.permissions ?? [];
            } else {
                // try to hydrate user from token if backend embedded it
                const u = getUser();
                state.user = u;
                state.roles = u?.roles ?? state.roles;
                state.permissions = u?.permissions ?? state.permissions;
            }

            // persist to localStorage
            saveAuth(payload);
            state.error = null;
            state.loading = false;
        },
        logout(state) {
            state.isAuthenticated = false;
            state.token = null;
            state.user = null;
            state.roles = [];
            state.permissions = [];
            state.loading = false;
            state.error = null;
            clearAuth();
        }
    }
});

export const { setLoading, setError, setCredentials, logout } = authSlice.actions;
export default authSlice.reducer;
