import { Button } from 'carbon-components-react';
import { HeaderLogo } from '../components/HeaderLogo';
import { Footer } from '../components/Footer';
import { RoutePaths } from '../routes/paths';

export default function Forbidden() {
    return (
        <div data-carbon-theme="g100" style={{ textAlign: 'center', marginTop: '10rem', marginLeft: 'auto', marginRight: 'auto' }} >
            <HeaderLogo />

            <h2 style={{ marginTop: '1rem', color: 'crimson' }}>403 — Access Denied</h2>

            <p>You do not have the necessary permissions to view this page</p>
            <br></br><br></br>

            <div style={{ marginTop: '1rem' }}>
                <Button kind="secondary" onClick={() => (window.location.href = RoutePaths.HOME)}>
                    Go to Home
                </Button>
            </div>

            <br></br><br></br>

            <Footer />
        </div>
    );
}
