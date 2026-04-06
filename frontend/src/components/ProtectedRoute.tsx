import { JSX } from 'react';
import { Navigate } from 'react-router-dom';
import { RoutePaths } from '../routes/paths';
import { useAppSelector, useAppDispatch } from '../store/hooks';
import { setError as setSliceError } from '../store/authSlice';

const ProtectedRoute = ({ children, roles, permissions }: { children: JSX.Element; roles?: string[]; permissions?: string[] }) => {
    const dispatch = useAppDispatch();
    const auth = useAppSelector((s) => s.auth);

    if (!auth.isAuthenticated) {
        return <Navigate to={RoutePaths.LOGIN} replace />;
    }

    // If role/permission checks were requested, verify authorization
    if ((roles && roles.length > 0) || (permissions && permissions.length > 0)) {
        const hasRole = !roles || roles.length === 0 ? true : roles.some(r => auth.roles.includes(r));
        const hasPermissions = !permissions || permissions.length === 0 ? true : permissions.every(p => auth.permissions.includes(p));

        if (!hasRole || !hasPermissions) {
            dispatch(setSliceError("Access denied: Insufficient privileges"));
            return <Navigate to={RoutePaths.FORBIDDEN} replace />; // this can be removed as we set error in global state
        }
    }

    return children;
};

export default ProtectedRoute;  
