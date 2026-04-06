import { Link } from 'react-router-dom';
import { RoutePaths } from '../routes/paths';
import { useAppSelector, useAppDispatch } from '../store/hooks';
import { openModal } from '../store/modalSlice';

export const Navbar = () => {
  const roles = useAppSelector((s) => s.auth.roles);
  const dispatch = useAppDispatch();

  const handleLogoutClicked = (e: React.MouseEvent) => {
    e.preventDefault();
    dispatch(
      openModal({
        title: 'Confirm sign out',
        message: 'Are you sure you want to sign out?',
        kind: 'warning',
        confirmAction: { type: 'auth/logoutAndRedirect' },
        confirmLabel: 'Sign out',
        cancelAction: { type: 'modal/closeModal' },
        cancelLabel: 'Stay logged in'
      })
    );
  };

  return (
    <div style={{ padding: '1rem', background: '#393939', marginBottom: '1rem' }}>
      <Link to={RoutePaths.HOME} style={{ color: 'white', marginRight: '2rem' }}>Home</Link>
      <Link to={RoutePaths.APP} style={{ color: 'white', marginRight: '2rem' }}>Live</Link>
      <Link to={RoutePaths.HISTORY} style={{ color: 'white', marginRight: '2rem' }}>History</Link>
      {roles.includes('Admin') && (
        <Link to={RoutePaths.ADMIN} style={{ color: 'indianRed', marginRight: '2rem' }}>Admin Area</Link>
      )}
      <Link to={RoutePaths.ROOT} onClick={handleLogoutClicked} style={{ color: 'orange', marginRight: '2rem' }}>Logout</Link>
    </div>
  );
}
