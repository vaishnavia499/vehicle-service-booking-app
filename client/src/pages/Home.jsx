import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Wrench, Car, Zap, Plus, ChevronDown, Bike, Truck, Shield, CreditCard, LogOut, Settings, User, Calendar, ShoppingCart } from 'lucide-react';
import Navbar from '../components/Navbar';
import BottomSheet from '../components/BottomSheet';
import { useUI } from '../context/UIContext';

const AutoIconSide = ({ size = 24, className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        {/* Main Body */}
        <path d="M4 17h16" />
        <path d="M18 17l1-4h-5l-1-7h-8l-1 11h1" />
        <path d="M7 6l-1 5" />
        <path d="M12 6l-1 5" />
        {/* Wheels */}
        <circle cx="6" cy="17" r="2.5" />
        <circle cx="18" cy="17" r="2.5" />
        {/* Front Wheel (3-wheeler indicator slightly offset or front-focused) */}
        <path d="M21 17h1" />
        <path d="M2 17h1" />
        {/* Roof/Window */}
        <path d="M9 7h4l1 3h-6z" />
    </svg>
);

const Home = () => {
    const [user, setUser] = useState(null);
    const { activeSheet, openSheet, closeSheet } = useUI();
    const navigate = useNavigate();

    useEffect(() => {
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
    }, []);

    const checkAuth = (action) => {
        if (!localStorage.getItem('token')) {
            navigate('/login');
        } else {
            action();
        }
    };

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        closeSheet();
        navigate('/');
    };

    const renderSheetContent = () => {
        switch (activeSheet) {
            case 'profile':
                return (
                    <>
                        <div className="profile-summary">
                            <div className="profile-avatar">
                                <User size={32} />
                            </div>
                            <div className="profile-info">
                                <h3>{user?.name || 'User Name'}</h3>
                                <p>{user?.email || 'user@example.com'}</p>
                            </div>
                        </div>
                        <div className="menu-sections">
                            <div className="menu-item">
                                <div className="menu-icon"><Settings size={20} /></div>
                                <span>Account Settings</span>
                            </div>
                            <div className="menu-item">
                                <div className="menu-icon"><Shield size={20} /></div>
                                <span>Privacy & Safety</span>
                            </div>
                            <div className="menu-item" onClick={handleLogout} style={{ color: '#ff4444' }}>
                                <div className="menu-icon"><LogOut size={20} /></div>
                                <span>Logout</span>
                            </div>
                        </div>
                    </>
                );
            case 'service':
                return (
                    <div className="sheet-services-grid">
                        <div className="sheet-service-card" onClick={() => { navigate('/select-vehicle'); closeSheet(); }}>
                            <Bike size={32} />
                            <span>2-Wheeler</span>
                        </div>
                        <div className="sheet-service-card" onClick={() => { navigate('/select-vehicle'); closeSheet(); }}>
                            <AutoIconSide size={32} />
                            <span>3-Wheeler</span>
                        </div>
                        <div className="sheet-service-card" onClick={() => { navigate('/select-vehicle'); closeSheet(); }}>
                            <Car size={32} />
                            <span>4-Wheeler</span>
                        </div>
                    </div>
                );
            case 'booking':
                return (
                    <div className="empty-sheet-state">
                        <Calendar size={48} style={{ opacity: 0.2, marginBottom: '15px' }} />
                        <p>No upcoming bookings found.</p>
                        <button className="sheet-action-btn" onClick={() => { navigate('/select-vehicle'); closeSheet(); }}>Book Now</button>
                    </div>
                );
            case 'cart':
                return (
                    <div className="empty-sheet-state">
                        <ShoppingCart size={48} style={{ opacity: 0.2, marginBottom: '15px' }} />
                        <p>Your cart is empty.</p>
                        <button className="sheet-action-btn" onClick={() => { navigate('/select-vehicle'); closeSheet(); }}>Go to Services</button>
                    </div>
                );
            default:
                return null;
        }
    };

    const brands = [
        { name: 'Toyota', img: 'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?q=80&w=200&auto=format&fit=crop' },
        { name: 'Nissan', img: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?q=80&w=200&auto=format&fit=crop' },
        { name: 'BMW', img: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?q=80&w=200&auto=format&fit=crop' },
        { name: 'Merc', img: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?q=80&w=200&auto=format&fit=crop' }
    ];

    const featured = [
        { id: 1, name: 'Elite Service Center', dist: '2.5 km', price: '$89/hr', img: 'https://images.unsplash.com/photo-1625047509168-a7026f36de04?q=80&w=400&auto=format&fit=crop' },
        { id: 2, name: 'Quick Fix Auto', dist: '0.8 km', price: '$60/hr', img: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?q=80&w=400&auto=format&fit=crop' },
        { id: 3, name: 'Precision Motors', dist: '3.2 km', price: '$95/hr', img: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=400&auto=format&fit=crop' },
        { id: 4, name: 'Universal Car Care', dist: '1.5 km', price: '$55/hr', img: 'https://images.unsplash.com/photo-1517524008410-b44c6e59abbb?q=80&w=400&auto=format&fit=crop' }
    ];

    return (
        <div className="home-page-container">
            <Navbar user={user} onProfileClick={() => openSheet('profile')} />

            <main className="main-content">
                <div className="welcome-section" style={{ marginTop: '40px' }}>
                    <p className="welcome-label">{user ? 'Welcome Back' : 'Get Started'}</p>
                    <h2 className="welcome-title">
                        {user ? `Hello, ${user.name}!` : 'Premium Vehicle Care'}
                    </h2>
                </div>

                <div className="search-container" onClick={() => checkAuth(() => { })}>
                    <div className="search-bar">
                        <Search size={18} style={{ opacity: 0.4, marginRight: '10px' }} />
                        <input type="text" placeholder="Search for service, brands..." readOnly />
                    </div>
                    <button className="filter-btn">
                        <ChevronDown size={20} />
                    </button>
                </div>

                <div className="vehicle-types-container">
                    <div className="vehicle-type-card" onClick={() => navigate('/select-vehicle')}>
                        <div className="vt-icon"><Bike size={24} /></div>
                        <span>2-wheeler</span>
                    </div>
                    <div className="vehicle-type-card active" onClick={() => navigate('/select-vehicle')}>
                        <div className="vt-icon"><AutoIconSide size={24} /></div>
                        <span>3-wheeler</span>
                    </div>
                    <div className="vehicle-type-card" onClick={() => navigate('/select-vehicle')}>
                        <div className="vt-icon"><Car size={24} /></div>
                        <span>4-wheeler</span>
                    </div>
                </div>

                <div className="section-header">
                    <div>
                        <h3>Search by Brand</h3>
                        <p>Manufacture parts</p>
                    </div>
                    <span className="view-all" onClick={() => checkAuth(() => { })}>View All</span>
                </div>

                <div className="brands-scroll">
                    {brands.map((brand, i) => (
                        <div key={i} className="brand-card" onClick={() => checkAuth(() => { })}>
                            <img src={brand.img} alt={brand.name} className="brand-img" />
                            <span>{brand.name}</span>
                        </div>
                    ))}
                </div>

                <div className="section-header">
                    <h3>Featured Services</h3>
                </div>

                <div className="featured-list">
                    {featured.map(feat => (
                        <div key={feat.id} className="featured-card"
                            style={{ backgroundImage: `url(${feat.img})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
                            onClick={() => checkAuth(() => { })}>
                            <div className="featured-content">
                                <div className="feat-info">
                                    <h4>{feat.name}</h4>
                                    <p>{feat.dist} • {feat.price}</p>
                                </div>
                                <div className="add-btn"><Plus size={18} /></div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="plan-section">
                    <p className="plan-label">CURRENT PLAN</p>
                    <h4 className="plan-name">{user ? 'Premium Member' : 'Guest Access'}</h4>
                    <button className="upgrade-btn" style={{ maxWidth: '300px', margin: '0 auto' }} onClick={() => checkAuth(() => { })}>Upgrade Subscription</button>
                </div>
            </main>

            <BottomSheet 
                isOpen={!!activeSheet} 
                onClose={closeSheet} 
                title={activeSheet ? activeSheet.charAt(0).toUpperCase() + activeSheet.slice(1) : ''}
            >
                {renderSheetContent()}
            </BottomSheet>

            <style>{`
                .home-page-container {
                    min-height: 100vh;
                    background-color: transparent;
                }
                .main-content {
                    padding-bottom: 60px;
                }

                .sheet-services-grid {
                    display: grid;
                    grid-template-columns: repeat(3, 1fr);
                    gap: 15px;
                    padding: 10px;
                }

                .sheet-service-card {
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    gap: 10px;
                    padding: 20px 10px;
                    background: #f8f9fa;
                    border-radius: 16px;
                    cursor: pointer;
                    transition: all 0.2s;
                    color: #444;
                }

                .sheet-service-card:hover {
                    background: #f0f1f2;
                    transform: translateY(-2px);
                    color: #7ced00;
                }

                .sheet-service-card span {
                    font-size: 0.85rem;
                    font-weight: 700;
                }

                .empty-sheet-state {
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    justify-content: center;
                    padding: 40px 20px;
                    text-align: center;
                    color: #666;
                }

                .empty-sheet-state p {
                    margin-bottom: 20px;
                    font-weight: 600;
                }

                .sheet-action-btn {
                    background: #7ced00;
                    color: black;
                    border: none;
                    padding: 12px 24px;
                    border-radius: 10px;
                    font-weight: 800;
                    cursor: pointer;
                    box-shadow: 0 4px 12px rgba(124, 237, 0, 0.2);
                }
            `}</style>
        </div>
    );
};

export default Home;
