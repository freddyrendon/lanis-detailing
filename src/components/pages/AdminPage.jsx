import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext'; 
import { Helmet } from 'react-helmet';

const AdminPage = () => {
    const navigate = useNavigate();
    const { logout } = useAuth();

    const handleLogout = () => {
        logout();
        navigate('/'); 
    };

    return (
        <div>
            <Helmet>
                <title>Admin Page | Lani's Auto Detailing</title>
                <meta name="description" content="Admin page for managing Lani Auto Detailing. Here you can manage the website and perform administrative tasks." />
            </Helmet>
            <h1>Admin Page</h1>
            <p>Welcome to the Admin page.</p>
            <button onClick={handleLogout}>Logout</button>
        </div>
    );
};

export default AdminPage;