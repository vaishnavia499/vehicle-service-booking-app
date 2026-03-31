import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, MoreVertical, Calendar, Clock, MapPin, ChevronRight, Plus, CheckCircle, FileText } from 'lucide-react';
import Navbar from '../components/Navbar';
import BottomNav from '../components/BottomNav';
import API from '../services/api';

const Bookings = () => {
    const [activeTab, setActiveTab] = useState('Requested');
    const [user, setUser] = useState(null);
    const [fetchedBookings, setFetchedBookings] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchBookings = async () => {
            try {
                const res = await API.get('/bookings');
                setFetchedBookings(res.data);
            } catch (err) {
                console.error("Error fetching bookings", err);
            }
        };

        const storedUser = localStorage.getItem('user');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
            fetchBookings();
        }
    }, []);

    const requestedBookings = fetchedBookings.filter(b => b.status === 'PENDING').map(b => ({
        id: b._id.slice(-6).toUpperCase(),
        title: b.serviceType.replace('-', ' '),
        date: new Date(b.date).toLocaleDateString(),
        time: "To be decided",
        status: b.status,
        icon: '🛢️'
    }));

    const acceptedBookings = fetchedBookings.filter(b => b.status === 'ACCEPTED' || b.status === 'CONFIRMED').map(b => ({
        id: b._id,
        title: b.serviceType.replace('-', ' '),
        provider: 'Assigned Shop',
        date: new Date(b.date).toLocaleDateString(),
        distance: 'TBD',
        status: b.status,
        note: b.problem
    }));

    const cancelledBookings = fetchedBookings.filter(b => b.status === 'CANCELLED').map(b => ({
        id: b._id,
        title: b.serviceType.replace('-', ' '),
        provider: 'Assigned Shop',
        date: new Date(b.date).toLocaleDateString(),
        status: b.status,
        reason: 'Unknown',
        icon: '🛠️'
    }));

    const getTabPosition = () => {
        if (activeTab === 'Requested') return '0';
        if (activeTab === 'Accepted') return '33.33%';
        return '66.66%';
    };

    return (
        <div className="bookings-page">
            <Navbar user={user} />
            
            <header className="bookings-header">
                <div className="header-left">
                    <button className="back-btn" onClick={() => navigate(-1)}><ArrowLeft size={24} /></button>
                </div>
                <h1>My Bookings</h1>
                <div className="header-right">
                    <button className="more-btn"><MoreVertical size={24} /></button>
                </div>
            </header>

            <div className="tabs-container">
                <div 
                    className={`tab ${activeTab === 'Requested' ? 'active' : ''}`}
                    onClick={() => setActiveTab('Requested')}
                >
                    Requested
                </div>
                <div 
                    className={`tab ${activeTab === 'Accepted' ? 'active' : ''}`}
                    onClick={() => setActiveTab('Accepted')}
                >
                    Accepted
                </div>
                <div 
                    className={`tab ${activeTab === 'Cancelled' ? 'active' : ''}`}
                    onClick={() => setActiveTab('Cancelled')}
                >
                    Cancelled
                </div>
                <div className="tab-underline" style={{ left: getTabPosition(), width: '33.33%' }}></div>
            </div>

            <main className="bookings-content">
                {activeTab === 'Requested' && (
                    <div className="requested-list">
                        {requestedBookings.map(booking => (
                            <div key={booking.id} className="booking-card requested">
                                <div className="card-top">
                                    <div className="service-icon-box">{booking.icon}</div>
                                    <div className="service-main-info">
                                        <div className="title-row">
                                            <h3>{booking.title}</h3>
                                            <div className="status-tag status-tag--pending">{booking.status}</div>
                                        </div>
                                    </div>
                                </div>
                                <div className="card-details">
                                    <p><Calendar size={16} /> {booking.date}</p>
                                    <p><Clock size={16} /> {booking.time}</p>
                                </div>
                                <div className="card-footer">
                                    <span>SERVICE ID: <strong>#{booking.id}</strong></span>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {activeTab === 'Accepted' && (
                    <div className="accepted-list">
                        {acceptedBookings.map(booking => (
                            <div key={booking.id} className="booking-card side-layout">
                                <div className="side-card-top">
                                    <div className="side-icon-box">
                                        {booking.title.includes('Brake') ? '🛠️' : booking.title.includes('Oil') ? '🛢️' : <CheckCircle size={24} color="#38b2ac" />}
                                    </div>
                                    <div className="side-main-info">
                                        <div className="title-row">
                                            <h3>{booking.title}</h3>
                                            <div className={`status-tag ${booking.status === 'CONFIRMED' ? 'status-tag--confirmed' : 'status-tag--accepted'}`}>
                                                {booking.status}
                                            </div>
                                        </div>
                                        <p className="provider-name">{booking.provider}</p>
                                        <div className="info-row">
                                            <Calendar size={14} /> {booking.date}
                                        </div>
                                        <div className="info-row">
                                            <MapPin size={14} /> {booking.distance}
                                        </div>
                                        <div className="info-row note">
                                            <FileText size={14} /> <em>{booking.note}</em>
                                        </div>
                                    </div>
                                </div>
                                <button className="view-details-btn-outlined">
                                    VIEW DETAILS <ChevronRight size={16} />
                                </button>
                            </div>
                        ))}
                    </div>
                )}

                {activeTab === 'Cancelled' && (
                    <div className="cancelled-list">
                        {cancelledBookings.map(booking => (
                            <div key={booking.id} className="booking-card cancelled">
                                <div className="card-top">
                                    <div className="service-icon-box cancelled-icon-box">
                                        {booking.icon || '🛠️'}
                                    </div>
                                    <div className="service-main-info">
                                        <div className="title-row">
                                            <h3>{booking.title}</h3>
                                            <div className="status-tag status-tag--cancelled">CANCELLED</div>
                                        </div>
                                    </div>
                                </div>
                                <div className="card-details">
                                    <p className="provider-name-small"><MapPin size={14} /> {booking.provider}</p>
                                    <p><Calendar size={14} /> {booking.date}</p>
                                </div>
                                <div className="card-footer reason-footer">
                                    <span>Reason: <strong>{booking.reason}</strong></span>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </main>

            <BottomNav />

            <style>{`
                .bookings-page {
                    background-color: #fcfcfc;
                    min-height: 100vh;
                    padding-bottom: 120px;
                }
                .bookings-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    padding: 20px;
                    background: white;
                }
                .header-left, .header-right {
                    width: 40px;
                }
                .bookings-header h1 {
                    font-size: 1.25rem;
                    font-weight: 800;
                    color: #1a202c;
                    flex: 1;
                    text-align: center;
                }
                .back-btn, .more-btn {
                    background: none;
                    border: none;
                    cursor: pointer;
                    color: #4a5568;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }
                .tabs-container {
                    display: flex;
                    position: relative;
                    background: white;
                    border-bottom: 1px solid #edf2f7;
                }
                .tab {
                    flex: 1;
                    padding: 15px;
                    text-align: center;
                    font-weight: 700;
                    color: #a0aec0;
                    cursor: pointer;
                    transition: color 0.3s;
                    font-size: 0.9rem;
                }
                .tab.active {
                    color: #38b2ac;
                }
                .tab-underline {
                    position: absolute;
                    bottom: 0;
                    height: 3px;
                    background: #38b2ac;
                    transition: left 0.3s ease;
                }
                .bookings-content {
                    padding: 20px;
                    width: 100%;
                    max-width: 1200px;
                    margin: 0 auto;
                }
                .booking-card {
                    background: white;
                    border-radius: 16px;
                    margin-bottom: 20px;
                    box-shadow: 0 4px 15px rgba(0,0,0,0.02);
                    overflow: hidden;
                    border: 1px solid #f7fafc;
                    padding: 20px;
                }
                .card-top, .side-card-top {
                    display: flex;
                    gap: 15px;
                    margin-bottom: 15px;
                }
                .service-icon-box, .side-icon-box {
                    width: 55px;
                    height: 55px;
                    background: #e6fffa;
                    border-radius: 12px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-size: 24px;
                    flex-shrink: 0;
                }
                .service-main-info, .side-main-info {
                    flex: 1;
                }
                .title-row {
                    display: flex;
                    justify-content: space-between;
                    align-items: flex-start;
                    margin-bottom: 4px;
                }
                .service-main-info h3, .side-main-info h3 {
                    font-size: 1.1rem;
                    font-weight: 800;
                    color: #2d3748;
                }
                .provider-name {
                    color: #38b2ac;
                    font-weight: 700;
                    font-size: 0.85rem;
                    margin-bottom: 8px;
                }
                .provider-name-small {
                    color: #38b2ac;
                    font-weight: 700;
                    font-size: 0.8rem;
                    margin-bottom: 4px !important;
                }
                .info-row {
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    color: #718096;
                    font-size: 0.85rem;
                    margin-bottom: 6px;
                    font-weight: 500;
                }
                .info-row.note {
                    color: #a0aec0;
                    font-size: 0.8rem;
                    margin-top: 5px;
                }
                .card-details p {
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    color: #718096;
                    font-size: 0.9rem;
                    margin-bottom: 8px;
                    font-weight: 500;
                }
                .card-footer {
                    margin-top: 15px;
                    padding-top: 15px;
                    border-top: 1px solid #edf2f7;
                    font-size: 0.75rem;
                    color: #a0aec0;
                }
                .reason-footer {
                    background: #fcfcfc;
                    margin: 15px -20px -20px;
                    padding: 15px 20px;
                }
                .card-footer strong {
                    color: #4a5568;
                }
                .view-details-btn-outlined {
                    width: 100%;
                    margin-top: 15px;
                    background: #38b2ac;
                    color: white;
                    border: none;
                    padding: 12px;
                    border-radius: 10px;
                    font-weight: 700;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    gap: 10px;
                    cursor: pointer;
                    transition: transform 0.2s;
                    box-shadow: 0 4px 12px rgba(56, 178, 172, 0.2);
                }
                .view-details-btn-outlined:active {
                    transform: scale(0.98);
                }
                .cancelled-icon-box {
                    background: #fff5f5;
                }
            `}</style>
        </div>
    );
};

export default Bookings;
