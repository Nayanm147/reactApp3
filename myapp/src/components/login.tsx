import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

type Props = {
    onLogin?: () => void;
};

const Login = ({ onLogin }: Props) => {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [loggedIn, setLoggedIn] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (username && password) {
            setLoggedIn(true);
            localStorage.setItem('loggedIn', 'true');
            onLogin && onLogin();
            console.log("Logged in:", username);
            navigate("/");
        } else {
            alert("Please enter username and password");
        }
    };

    return (
        <div style={{ padding: 16 }}>
            <h1>Login</h1>
            <form onSubmit={handleSubmit}>
                <div>
                    <input
                        type="text"
                        placeholder="Username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                    />
                </div>
                <div style={{ marginTop: 8 }}>
                    <input
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                </div>
                <div style={{ marginTop: 12 }}>
                    <button type="submit">Login</button>
                </div>
            </form>
            <p style={{ marginTop: 12 }}>
                Don't have an account? <Link to="/register">Register</Link>
            </p>
            {loggedIn && <p style={{ color: "green" }}>Successfully logged in.</p>}
        </div>
    );
};

export default Login;
