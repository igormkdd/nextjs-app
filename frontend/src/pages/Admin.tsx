import { Content, Button } from 'carbon-components-react';
import '../styles/App.css';
import { Navbar } from '../components/Navbar';
import { HeaderLogo } from '../components/HeaderLogo';
import { Footer } from '../components/Footer';
import { useEffect } from 'react';
import { useAppDispatch } from '../store/hooks';
import { openModal } from '../store/modalSlice';
import { setError as setAuthError } from '../store/authSlice';
import { closeModal } from '../store/modalSlice';

export default function Admin() {
	const dispatch = useAppDispatch();

	useEffect(() => {
	}, []);

	return (
		<div data-carbon-theme="g100">

			<HeaderLogo />
			<Navbar />

			<Content style={{ padding: '2rem' }}>
				<h2 style={{ color: "red" }}>This is the Admin Area</h2>

				<p></p>
				<hr style={{ marginBottom: '3rem' }} />

				<p><a href='#'>View users</a></p><br></br>
				<p><a href='#'>Create user</a></p><br></br>
				<p><a href='#'>Modify user</a></p><br></br>
				<p>
					<Button kind="danger" onClick={() => dispatch(openModal({
						title: 'Delete user',
						message: 'Delete the demo user? This action cannot be undone',
						kind: 'warning',
						confirmAction: { type: setAuthError.type, payload: 'Demo user deleted' },
						cancelAction: { type: closeModal.type },
						confirmLabel: 'Delete user',
						cancelLabel: 'Cancel'
					}))}>
						Delete Demo User
					</Button>
				</p>
			</Content>

			<Footer />
		</div>
	);
}
