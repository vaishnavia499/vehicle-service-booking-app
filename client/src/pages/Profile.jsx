import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Profile = () => {
    const [user, setUser] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        } else {
            navigate('/login');
        }
    }, [navigate]);

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/service-selection');
    };

    if (!user) return null;

    return (
        <div className="profile-page auth-page">
            <div className="auth-header">
                <h1>Your Profile</h1>
                <p>Manage your account settings</p>
            </div>

            <div className="profile-card service-card" style={{ padding: '30px', cursor: 'default' }}>
                <span className="icon">👤</span>
                <h2 style={{ margin: '10px 0', color: '#1a237e' }}>{user.name}</h2>
                <p style={{ color: '#666' }}>{user.email}</p>
                <div className="badge" style={{
                    display: 'inline-block',
                    padding: '4px 12px',
                    background: '#e8eaf6',
                    borderRadius: '20px',
                    marginTop: '15px',
                    color: '#3f51b5',
                    fontSize: '0.8rem',
                    fontWeight: '700',
                    textTransform: 'uppercase'
                }}>{user.role}</div>
            </div>

            <button onClick={handleLogout} className="btn-primary" style={{ backgroundColor: '#f44336', marginTop: '30px' }}>
                Logout (Clear Session)
            </button>

            <button onClick={() => navigate('/service-selection')} className="btn-primary" style={{ backgroundColor: '#eee', color: '#333', marginTop: '10px' }}>
                Back to Service Selection
            </button>
        </div>
    );
};

export default Profile;
