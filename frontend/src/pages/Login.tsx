/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState } from "react";
import { login } from "../api/auth";
import { useAppDispatch } from "../store/hooks";
import { setCredentials, setLoading as setAuthLoading, setError as setSliceError } from "../store/authSlice";
import { Link, useNavigate } from "react-router-dom";
import '../styles/App.css';
import { HeaderLogo } from "../components/HeaderLogo";
import { Footer } from "../components/Footer";
import { RoutePaths } from "../routes/paths";
import { Loading } from "@carbon/react";

export default function Login() {
    // const [email, setEmail] = useState("");
    const dispatch = useAppDispatch();
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            // For testing only: Add a delay for testing purposes
            await new Promise(resolve => setTimeout(resolve, 2000));

            dispatch(setAuthLoading(true));
            const result = await login(username, password);

            if (result.token) {
                // Persist token+user and update Redux state
                dispatch(setCredentials(result));
                navigate(RoutePaths.APP);
            } else {
                const message = result.error || "Login failed";
                // set toast via Redux
                dispatch(setSliceError(message));
            }

        } catch (err: any) {
            console.error("Login error: ", err.message);
            dispatch(setSliceError("Server unavailable, please try again later"));
        } finally {
            setLoading(false);
            dispatch(setAuthLoading(false));
        }
    };

    return (
        <div data-carbon-theme="g100" style={{ position: "relative" }}>
            <HeaderLogo />

            <h2>Login</h2><br />
            <form onSubmit={handleSubmit}>
                <input
                    placeholder="Username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                /><br />
                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                /><br /><br />
                <button type="submit" disabled={loading}>
                    {loading ? "Logging in..." : "Login"}
                </button>
            </form>

            <br /><br />
            <p>
                New to the platform? Register{" "}
                <Link to={RoutePaths.REGISTER}>here.</Link>
            </p>

            <Footer />

            {/* Spinner overlay */}
            {loading && (
                <Loading
                    withOverlay={true}
                    description="Logging in..."
                    small={false}
                />
            )}

        </div>
    );
}
