import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext'; // Import your authentication context
import "../../css/AdminLoginPage.css";
import { Helmet } from "react-helmet";

const AdminLoginPage = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();
    const { login } = useAuth(); // Assuming you have a login function in your auth context

    const handleSubmit = (event) => {
        event.preventDefault();

        if (username === 'REDACTED_USER' && password === 'REDACTED_PASS') {
            login(); // Set authentication state to true
            navigate('/adminpage'); // Redirect to admin page
        } else {
            alert('Invalid credentials');
        }
    };

    const handleGoBack = () => {
        navigate('/'); // Redirect to home page
    };

    return (
        <div className="admin-login-container">
            <Helmet>
                <title>Admin Login | Lani's Auto Detailing</title>
                <meta name="description" content="Admin login page for Lani Auto Detailing. Please enter your credentials to access the admin area." />
            </Helmet>
            <div className="admin-login-header">
                <h1>Admin Login</h1>
            </div>
            <div className="admin-login-form-container">
                <form onSubmit={handleSubmit} className="admin-login-form">
                    <label>
                        Username:
                        <input
                            type="text"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                        />
                    </label>
                    <label>
                        Password:
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </label>
                    <button type="submit">Login</button>
                </form>
                <button className="go-back-button" onClick={handleGoBack}>Go Back</button>
            </div>
        </div>
    );
};

export default AdminLoginPage;