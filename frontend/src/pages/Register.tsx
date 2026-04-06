/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState } from "react";
import { register } from "../api/auth";
import { Link, useNavigate } from "react-router-dom";
import '../styles/App.css';
import { HeaderLogo } from "../components/HeaderLogo";
import { Footer } from "../components/Footer";
import { RoutePaths } from "../routes/paths";
import { useAppDispatch } from "../store/hooks";
import { setError as setSliceError } from "../store/authSlice";

export default function Register() {
    const dispatch = useAppDispatch();
    const [name, setName] = useState("");
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const result = await register(name, username, email, password);

            if (result.message) {
                alert("User created. Please login");
                navigate(RoutePaths.LOGIN);
            } else {
                dispatch(setSliceError(result.error || "Registration failed"));
            }
        } catch (err: any) {
            console.error("Registration error: ", err.message);
            dispatch(setSliceError("Server unavailable, please try again later"));
        } finally {
            setLoading(false);
        }
    };

    return (
        <div data-carbon-theme="g100">
            <HeaderLogo />

            <h2>Register</h2><br />

            {loading && (
                <div className="spinner-overlay">
                    <div className="spinner">Loading...</div>
                </div>
            )}

            <form onSubmit={handleSubmit}>
                <input
                    placeholder="Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                /><br />
                <input
                    placeholder="Username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                /><br />
                <input
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                /><br />
                <input
                    placeholder="Password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                /><br /><br />
                <button type="submit" disabled={loading}>Register</button>
            </form>

            <br /><br />
            <p>Already have an account? Login <Link to={RoutePaths.LOGIN}>here.</Link></p>

            <Footer />
        </div>
    );
}
