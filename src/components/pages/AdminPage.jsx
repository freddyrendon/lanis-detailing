import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext'; 

const AdminPage = () => {
    const navigate = useNavigate();
    const { logout } = useAuth();

    const handleLogout = () => {
        logout();
        navigate('/'); 
    };

    return (
        <div>
            <h1>Admin Page</h1>
            <p>Welcome to the Admin page.</p>
            <button onClick={handleLogout}>Logout</button>
        </div>
    );
};

export default AdminPage;