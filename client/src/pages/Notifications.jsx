import React from 'react';
import { useNavigate } from 'react-router-dom';

const Notifications = () => {
    const navigate = useNavigate();

    const mockNotifications = [
        { id: 1, title: 'Welcome to AutoCare!', message: 'Thanks for joining us. Book your first service today.', time: 'Just now' },
        { id: 2, title: 'Profile Updated', message: 'Your profile has been successfully updated.', time: '2 hours ago' },
        { id: 3, title: 'Upcoming Service', message: 'Reminder: Your car service is due in 3 days.', time: 'Yesterday' }
    ];

    return (
        <div className="notifications-page auth-page">
            <div className="auth-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h1>Notifications</h1>
                <button onClick={() => navigate('/home')} style={{ border: 'none', background: 'none', fontSize: '1.5rem', cursor: 'pointer' }}>✕</button>
            </div>

            <div className="notifications-list" style={{ marginTop: '20px' }}>
                {mockNotifications.map(notif => (
                    <div key={notif.id} className="notification-item" style={{
                        background: 'white',
                        padding: '16px',
                        borderRadius: '12px',
                        marginBottom: '12px',
                        border: '1px solid #eee',
                        boxShadow: '0 2px 4px rgba(0,0,0,0.02)'
                    }}>
                        <h4 style={{ color: '#1a237e', marginBottom: '4px' }}>{notif.title}</h4>
                        <p style={{ fontSize: '0.9rem', color: '#555' }}>{notif.message}</p>
                        <span style={{ fontSize: '0.75rem', color: '#999', marginTop: '8px', display: 'block' }}>{notif.time}</span>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Notifications;
