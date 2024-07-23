import React, { useState } from 'react';
import { useAuth } from '../auth/AuthContext';
import '../../css/AdminLoginPage.css';

const AdminLoginPage = () => {
    const { login } = useAuth();
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (login(username, password)) {
            window.location.href = '/adminpage'; // Redirect to admin page on success
        } else {
            setError('Invalid username or password');
        }
    };

    return (
        <div className="admin-login-container">
            <h1 className="admin-login-title">Admin Login</h1>
            <form className="admin-login-form" onSubmit={handleSubmit}>
                <label htmlFor="username">Username:</label>
                <input
                    type="text"
                    id="username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    required
                />
                <label htmlFor="password">Password:</label>
                <input
                    type="password"
                    id="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />
                {error && <p className="error-message">{error}</p>}
                <button type="submit">Login</button>
            </form>
        </div>
    );
};

export default AdminLoginPage;