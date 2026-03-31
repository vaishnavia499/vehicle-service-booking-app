import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
    MapPin, Bell, Search, ChevronDown, 
    Droplet, UserCog, Disc, Settings, Snowflake, Zap, Car, MoreHorizontal,
    CheckCircle2
} from 'lucide-react';

const ServiceSelection = () => {
    const navigate = useNavigate();
    const [location, setLocation] = useState('Trichy, Tamil Nadu');
    const [isLocationModalOpen, setIsLocationModalOpen] = useState(false);
    const [tempLocation, setTempLocation] = useState(location);

    const handleLocationUpdate = () => {
        if (tempLocation.trim()) {
            setLocation(tempLocation);
            setIsLocationModalOpen(false);
        }
    };


    const services = [
        { id: 'oil', name: 'Oil Change', icon: <Droplet size={26} color="#00b4d8" /> },
        { id: 'engine', name: 'Engine Repair', icon: <UserCog size={26} color="#00b4d8" /> },
        { id: 'brake', name: 'Brake Check', icon: <Disc size={26} color="#00b4d8" /> },
        { id: 'tire', name: 'Tire Rotation', icon: <Settings size={26} color="#00b4d8" /> },
        { id: 'ac', name: 'AC Service', icon: <Snowflake size={26} color="#00b4d8" /> },
        { id: 'electrical', name: 'Electrical', icon: <Zap size={26} color="#00b4d8" /> },
        { id: 'body', name: 'Body Work', icon: <Car size={26} color="#00b4d8" /> },
        { id: 'others', name: 'Others', icon: <MoreHorizontal size={26} color="#999" /> },
    ];

    return (
        <div className="service-selection-page">
            {/* Header */}
            <header className="home-header">
                <div className="location-section" onClick={() => setIsLocationModalOpen(true)}>
                    <div className="location-icon-wrapper">
                        <MapPin size={22} color="#00b4d8" />
                    </div>
                    <div className="location-text">
                        <span className="location-label">YOUR LOCATION</span>
                        <div className="location-value">
                            <span>{location}</span>
                            <ChevronDown size={14} color="#666" />
                        </div>
                    </div>
                </div>
                <div className="notification-btn">
                    <Bell size={22} color="#00b4d8" />
                    <span className="notification-dot"></span>
                </div>
            </header>

            <main className="main-scroll-content">
                {/* Search Bar */}
                <div className="search-bar-container">
                    <Search size={18} color="#999" className="search-icon" />
                    <input type="text" placeholder="Search for vehicle services..." className="search-input" />
                </div>

                {/* Hero Banner */}
                <div className="hero-banner">
                    <img src="/images/mechanic-banner.png" alt="Mechanic" className="hero-bg-img" />
                    <div className="hero-overlay"></div>
                    <div className="hero-content">
                        <h2>Trusted experts<br />for every vehicle<br />need</h2>
                        <div className="hero-action">
                            <button className="book-now-btn" onClick={() => navigate('/nearby-services', { state: { serviceType: '' } })}>BOOK NOW</button>
                            <span className="starting-price">Starting from $29</span>
                        </div>
                    </div>
                </div>

                {/* Services Grid */}
                <div className="section-header">
                    <h3>Vehicle Services</h3>
                    <button className="view-all-btn">View All</button>
                </div>

                <div className="services-grid">
                    {services.map((service) => (
                        <div key={service.id} className="service-item" onClick={() => navigate('/nearby-services', { state: { serviceType: service.name } })}>
                            <div className="service-icon-box">
                                {service.icon}
                            </div>
                            <span className="service-name">{service.name}</span>
                        </div>
                    ))}
                </div>

                {/* Ongoing Service */}
                <div className="ongoing-service-container">
                    <div className="ongoing-header">
                        <span className="ongoing-badge">ONGOING SERVICE</span>
                        <span className="time-estimate">Estimated finish: 4:30 PM</span>
                    </div>
                    <div className="ongoing-card">
                        <div className="ongoing-icon">
                            <Car size={28} color="#00b4d8" />
                        </div>
                        <div className="ongoing-info">
                            <h4>Toyota Camry Service</h4>
                            <p>Full Body Polish & Wax</p>
                        </div>
                        <div className="ongoing-status">
                            <CheckCircle2 size={24} color="#7ced00" />
                        </div>
                    </div>
                </div>
            </main>


            {/* Location Selection Modal */}
            {isLocationModalOpen && (
                <div className="location-modal-overlay" onClick={() => setIsLocationModalOpen(false)}>
                    <div className="location-modal-content" onClick={e => e.stopPropagation()}>
                        <div className="modal-header">
                            <h3>Change Location</h3>
                            <button className="close-modal" onClick={() => setIsLocationModalOpen(false)}>×</button>
                        </div>
                        <div className="modal-body">
                            <div className="location-input-group">
                                <MapPin size={20} color="#00b4d8" />
                                <input 
                                    type="text" 
                                    value={tempLocation} 
                                    onChange={(e) => setTempLocation(e.target.value)}
                                    placeholder="Search location..."
                                    autoFocus
                                />
                            </div>
                            <div className="recent-locations">
                                <p>Recent Locations</p>
                                <div className="location-tag" onClick={() => { setTempLocation('Trichy, Tamil Nadu'); setLocation('Trichy, Tamil Nadu'); setIsLocationModalOpen(false); }}>
                                    <MapPin size={14} /> Trichy, Tamil Nadu
                                </div>
                                <div className="location-tag" onClick={() => { setTempLocation('Chennai, Tamil Nadu'); setLocation('Chennai, Tamil Nadu'); setIsLocationModalOpen(false); }}>
                                    <MapPin size={14} /> Chennai, Tamil Nadu
                                </div>
                            </div>
                        </div>
                        <div className="modal-footer">
                            <button className="cancel-btn" onClick={() => setIsLocationModalOpen(false)}>Cancel</button>
                            <button className="apply-btn" onClick={handleLocationUpdate}>Set Location</button>
                        </div>
                    </div>
                </div>
            )}

            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');

                .service-selection-page {
                    min-height: 100vh;
                    background-color: #ffffff;
                    display: flex;
                    flex-direction: column;
                    font-family: 'Inter', sans-serif;
                    position: relative;
                }

                .home-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    padding: 24px 24px 16px;
                    background-color: white;
                }

                .location-section {
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    cursor: pointer;
                }

                .location-icon-wrapper {
                    width: 40px;
                    height: 40px;
                    background-color: #f0faff;
                    border-radius: 12px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }

                .location-text {
                    display: flex;
                    flex-direction: column;
                }

                .location-label {
                    font-size: 0.65rem;
                    font-weight: 700;
                    color: #9ca3af;
                    letter-spacing: 0.8px;
                    margin-bottom: 2px;
                }

                .location-value {
                    display: flex;
                    align-items: center;
                    gap: 4px;
                    font-weight: 800;
                    color: #1f2937;
                    font-size: 1rem;
                }

                .notification-btn {
                    position: relative;
                    width: 48px;
                    height: 48px;
                    border-radius: 50%;
                    background-color: white;
                    border: 1px solid #f3f4f6;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    cursor: pointer;
                    box-shadow: 0 4px 12px rgba(0,0,0,0.03);
                }

                .notification-dot {
                    position: absolute;
                    top: 14px;
                    right: 14px;
                    width: 7px;
                    height: 7px;
                    background-color: #10b981;
                    border-radius: 50%;
                    border: 1.5px solid white;
                }

                .main-scroll-content {
                    flex: 1;
                    padding: 0 24px 100px;
                    overflow-y: auto;
                }

                /* Search Bar */
                .search-bar-container {
                    display: flex;
                    align-items: center;
                    background-color: #fff;
                    border: 1px solid #f3f4f6;
                    border-radius: 14px;
                    padding: 14px 18px;
                    margin: 16px 0 24px;
                    box-shadow: 0 2px 10px rgba(0,0,0,0.02);
                }

                .search-icon {
                    margin-right: 12px;
                }

                .search-input {
                    flex: 1;
                    border: none;
                    outline: none;
                    font-size: 0.95rem;
                    color: #374151;
                    font-weight: 500;
                }

                .search-input::placeholder {
                    color: #9ca3af;
                }

                /* Hero Banner */
                .hero-banner {
                    height: 200px;
                    border-radius: 20px;
                    position: relative;
                    overflow: hidden;
                    margin-bottom: 32px;
                    box-shadow: 0 10px 30px rgba(0,0,0,0.1);
                }

                .hero-bg-img {
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                    position: absolute;
                    top: 0;
                    left: 0;
                }

                .hero-overlay {
                    position: absolute;
                    inset: 0;
                    background: linear-gradient(90deg, rgba(17, 24, 39, 0.9) 0%, rgba(17, 24, 39, 0.3) 100%);
                    z-index: 1;
                }

                .hero-content {
                    position: relative;
                    z-index: 2;
                    padding: 24px;
                    height: 100%;
                    display: flex;
                    flex-direction: column;
                    justify-content: center;
                }

                .hero-content h2 {
                    font-size: 1.6rem;
                    font-weight: 800;
                    line-height: 1.25;
                    color: white;
                    margin-bottom: 20px;
                    letter-spacing: -0.5px;
                }

                .hero-action {
                    display: flex;
                    align-items: center;
                    gap: 16px;
                }

                .book-now-btn {
                    background-color: #00b4d8;
                    color: white;
                    border: none;
                    padding: 12px 24px;
                    border-radius: 10px;
                    font-weight: 800;
                    font-size: 0.85rem;
                    cursor: pointer;
                    transition: transform 0.2s cubic-bezier(0.175, 0.885, 0.32, 1.275);
                    box-shadow: 0 4px 15px rgba(0, 180, 216, 0.3);
                }

                .book-now-btn:hover {
                    transform: scale(1.05);
                }

                .starting-price {
                    font-size: 0.8rem;
                    color: #d1d5db;
                    font-style: italic;
                    opacity: 0.9;
                }

                /* Section Header */
                .section-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    margin-bottom: 20px;
                }

                .section-header h3 {
                    font-size: 1.25rem;
                    font-weight: 800;
                    color: #111827;
                    letter-spacing: -0.3px;
                }

                .view-all-btn {
                    background: none;
                    border: none;
                    color: #00b4d8;
                    font-weight: 700;
                    font-size: 0.9rem;
                    cursor: pointer;
                    opacity: 0.8;
                }

                /* Services Grid */
                .services-grid {
                    display: grid;
                    grid-template-columns: repeat(4, 1fr);
                    gap: 16px;
                    margin-bottom: 32px;
                }

                @media (max-width: 480px) {
                    .services-grid {
                        grid-template-columns: repeat(3, 1fr);
                        gap: 12px;
                    }
                }

                @media (max-width: 350px) {
                    .services-grid {
                        grid-template-columns: repeat(2, 1fr);
                    }
                }

                .service-item {
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    gap: 10px;
                    cursor: pointer;
                    transition: transform 0.2s ease;
                }

                .service-item:hover {
                    transform: translateY(-4px);
                }

                .service-icon-box {
                    width: 68px;
                    height: 68px;
                    background-color: white;
                    border-radius: 20px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    box-shadow: 0 6px 20px rgba(0,0,0,0.04);
                    border: 1px solid #f9fafb;
                }

                .service-name {
                    font-size: 0.75rem;
                    font-weight: 600;
                    color: #6b7280;
                    text-align: center;
                }

                /* Ongoing Service */
                .ongoing-service-container {
                    background-color: #f0fdfa;
                    border-radius: 20px;
                    padding: 20px;
                    border: 1px solid #ccfbf1;
                    box-shadow: 0 4px 20px rgba(16, 185, 129, 0.05);
                }

                .ongoing-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    margin-bottom: 16px;
                }

                .ongoing-badge {
                    background-color: #d1fae5;
                    color: #047857;
                    font-size: 0.65rem;
                    font-weight: 800;
                    padding: 6px 12px;
                    border-radius: 6px;
                    letter-spacing: 0.6px;
                }

                .time-estimate {
                    font-size: 0.75rem;
                    color: #6b7280;
                    font-weight: 600;
                }

                .ongoing-card {
                    display: flex;
                    align-items: center;
                    background-color: white;
                    padding: 16px;
                    border-radius: 16px;
                    box-shadow: 0 4px 15px rgba(0,0,0,0.02);
                }

                .ongoing-icon {
                    width: 54px;
                    height: 54px;
                    background-color: #f0faff;
                    border-radius: 12px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    margin-right: 16px;
                }

                .ongoing-info {
                    flex: 1;
                }

                .ongoing-info h4 {
                    font-size: 1rem;
                    font-weight: 800;
                    color: #111827;
                    margin-bottom: 4px;
                }

                .ongoing-info p {
                    font-size: 0.8rem;
                    color: #6b7280;
                    font-weight: 500;
                }

                .ongoing-status {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }

                /* Location Modal Styles */
                .location-modal-overlay {
                    position: fixed;
                    inset: 0;
                    background-color: transparent;
                    backdrop-filter: blur(8px);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    z-index: 1000;
                    padding: 20px;
                }

                .location-modal-content, .action-modal-content {
                    background: white;
                    width: 100%;
                    max-width: 400px;
                    border-radius: 24px;
                    overflow: hidden;
                    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.2);
                    animation: modalScale 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
                }

                @keyframes modalScale {
                    from { transform: scale(0.85); opacity: 0; }
                    to { transform: scale(1); opacity: 1; }
                }

                .modal-header {
                    padding: 20px 24px;
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    border-bottom: 1px solid #f3f4f6;
                }

                .modal-header h3 {
                    font-size: 1.1rem;
                    font-weight: 800;
                    color: #111827;
                }

                .close-modal {
                    background: none;
                    border: none;
                    font-size: 1.5rem;
                    color: #9ca3af;
                    cursor: pointer;
                }

                .modal-body {
                    padding: 24px;
                }

                .location-input-group {
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    background: #f9fafb;
                    padding: 14px 18px;
                    border-radius: 14px;
                    border: 1px solid #f3f4f6;
                    margin-bottom: 20px;
                }

                .location-input-group input {
                    background: transparent;
                    border: none;
                    outline: none;
                    width: 100%;
                    font-size: 0.95rem;
                    font-weight: 600;
                    color: #111827;
                }

                .recent-locations p {
                    font-size: 0.75rem;
                    font-weight: 700;
                    color: #9ca3af;
                    margin-bottom: 12px;
                    text-transform: uppercase;
                    letter-spacing: 0.5px;
                }

                .location-tag {
                    display: inline-flex;
                    align-items: center;
                    gap: 6px;
                    padding: 8px 16px;
                    background: #f0faff;
                    color: #00b4d8;
                    border-radius: 10px;
                    font-size: 0.85rem;
                    font-weight: 700;
                    cursor: pointer;
                    margin-right: 8px;
                    margin-bottom: 8px;
                    transition: all 0.2s ease;
                }

                .location-tag:hover {
                    background: #00b4d8;
                    color: white;
                }

                .modal-footer {
                    padding: 20px 24px;
                    display: flex;
                    gap: 12px;
                    background: #f9fafb;
                }

                .cancel-btn, .apply-btn {
                    flex: 1;
                    padding: 12px;
                    border-radius: 10px;
                    font-weight: 700;
                    font-size: 0.9rem;
                    cursor: pointer;
                    transition: all 0.2s ease;
                }

                .cancel-btn {
                    background: white;
                    border: 1px solid #e5e7eb;
                    color: #4b5563;
                }

                .apply-btn {
                    background: #00b4d8;
                    border: none;
                    color: white;
                    box-shadow: 0 4px 15px rgba(0, 180, 216, 0.2);
                }

                .apply-btn:hover {
                    background: #0096b5;
                    transform: translateY(-2px);
                }

                .action-modal-body {
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    text-align: center;
                    padding: 30px 24px;
                }

                .service-icon-large {
                    width: 80px;
                    height: 80px;
                    background-color: #f0faff;
                    border-radius: 20px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    margin-bottom: 16px;
                }

                .service-icon-large svg {
                    width: 40px;
                    height: 40px;
                }

                .action-modal-body p {
                    color: #4b5563;
                    font-size: 0.95rem;
                    margin: 0;
                }

                .action-footer {
                    display: flex;
                    flex-direction: column;
                    gap: 12px;
                    background: white;
                    padding: 20px 24px 30px;
                    border-top: none;
                }

                .book-btn {
                    background: #00b4d8;
                    color: white;
                    border: none;
                    padding: 14px;
                    border-radius: 12px;
                    font-weight: 800;
                    font-size: 1rem;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    gap: 10px;
                    cursor: pointer;
                    box-shadow: 0 4px 15px rgba(0, 180, 216, 0.2);
                    transition: transform 0.2s;
                }

                .cart-btn {
                    background: white;
                    color: #2d3748;
                    border: 1.5px solid #e2e8f0;
                    padding: 14px;
                    border-radius: 12px;
                    font-weight: 700;
                    font-size: 1rem;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    gap: 10px;
                    cursor: pointer;
                    transition: all 0.2s;
                }

                .book-btn:hover, .cart-btn:hover {
                    transform: translateY(-2px);
                }

                .cart-btn:hover {
                    background: #f8fafc;
                    border-color: #cbd5e0;
                }

                @media (min-width: 768px) {
                    .bottom-nav {
                        left: 0;
                        transform: none;
                        max-width: 100%;
                    }
                }
            `}</style>
        </div>
    );
};

export default ServiceSelection;
