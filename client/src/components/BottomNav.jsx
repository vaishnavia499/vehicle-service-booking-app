import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Home, Wrench, Calendar, ShoppingCart, History } from 'lucide-react';

const BottomNav = ({ onItemClick }) => {
    const navigate = useNavigate();
    const location = useLocation();

    const handleItemClick = (item) => {
        if (onItemClick) {
            onItemClick(item);
        } else {
            navigate(item.path);
        }
    };

    const navItems = [
        { id: 'home', label: 'HOME', icon: <Home size={24} />, path: '/home' },
        { id: 'service', label: 'SERVICE', icon: <Wrench size={24} />, path: '/service-selection' },
        { id: 'booking', label: 'BOOKING', icon: <Calendar size={24} />, path: '/bookings' },
        { id: 'cart', label: 'CART', icon: <ShoppingCart size={24} />, path: '/cart' },
        { id: 'history', label: 'HISTORY', icon: <History size={24} />, path: '/history' }
    ];

    return (
        <div className="bottom-nav">
            {navItems.map((item) => (
                <div
                    key={item.id}
                    className={`nav-item ${location.pathname === item.path ? 'active' : ''}`}
                    onClick={() => handleItemClick(item)}
                >
                    <div className="nav-icon" style={{ position: 'relative' }}>
                        {item.icon}
                        {item.badge && (
                            <div className="nav-badge">{item.badge}</div>
                        )}
                    </div>
                    <span>{item.label}</span>
                </div>
            ))}

            <style>{`
                .nav-badge {
                    position: absolute;
                    top: -4px;
                    right: -4px;
                    background-color: #38b2ac;
                    color: white;
                    font-size: 0.6rem;
                    width: 14px;
                    height: 14px;
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-weight: 800;
                    border: 1px solid white;
                }
            `}</style>
        </div>
    );
};

export default BottomNav;
