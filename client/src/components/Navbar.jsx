import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Bell, Settings, User } from 'lucide-react';

const Navbar = ({ user, onProfileClick }) => {
    const navigate = useNavigate();

    return (
        <nav className="navbar" style={{
            padding: '15px 20px',
            backgroundColor: 'white',
            display: 'flex',
            justifyContent: 'center',
            boxShadow: '0 2px 10px rgba(0,0,0,0.05)',
            position: 'sticky',
            top: 0,
            zIndex: 1000,
            width: '100%'
        }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%', maxWidth: '1200px' }}>
                <div className="brand-logo" onClick={() => navigate('/home')} style={{ cursor: 'pointer' }}>
                    <div className="logo-box">C</div>
                    <div className="brand-name">CompanyName</div>
                </div>

            <div className="nav-actions" style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
                {user ? (
                    <>
                        <button className="tool-btn"><Bell size={20} /></button>
                        <button className="tool-btn" onClick={() => navigate('/profile')}><Settings size={20} /></button>
                        <div className="user-profile" style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }} onClick={onProfileClick || (() => navigate('/profile'))}>
                            <div style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: '#eee', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <User size={18} />
                            </div>
                            <span style={{ fontWeight: 600, fontSize: '0.9rem' }} className="desktop-only">{user.name}</span>
                        </div>
                    </>
                ) : (
                    <div className="auth-links">
                        <Link to="/login" style={{ textDecoration: 'none', color: 'black', fontWeight: 600, marginRight: '15px' }}>Login</Link>
                        <button className="signup-btn" onClick={() => navigate('/signup')}>Signup</button>
                    </div>
                )}
            </div>
            </div>

            <style>{`
                @media (max-width: 767px) {
                    .desktop-only { display: none; }
                }
            `}</style>
        </nav>
    );
};

export default Navbar;
