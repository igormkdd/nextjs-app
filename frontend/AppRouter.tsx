import { useRoutes } from 'react-router-dom';
import { routes } from './routes';
import AuthModal from './components/AuthModal';
import AuthErrorListener from './components/AuthErrorListener';

export default function AppRouter() {
    const element = useRoutes(routes);
    return (
        <>
            <AuthModal />
            <AuthErrorListener />
            {element}
        </>
    );
}
