import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Clock, Calendar, CheckCircle, ChevronRight } from 'lucide-react';
import Navbar from '../components/Navbar';
import BottomNav from '../components/BottomNav';
import API from '../services/api';

const History = () => {
    const navigate = useNavigate();
    const [user, setUser] = useState(null);
    const [historyItems, setHistoryItems] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchHistory = async () => {
        try {
            const res = await API.get('/bookings');
            // Filter only completed or cancelled bookings for history
            const pastBookings = res.data.filter(b => b.status === 'COMPLETED' || b.status === 'CANCELLED');
            
            // Map strictly to the History UI format
            const mappedHistory = pastBookings.map(b => ({
                id: b._id,
                title: b.serviceType,
                provider: 'Assigned Shop', // Fallback since DB has no provider saving
                date: new Date(b.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
                cost: 0.00, // Fallback since real cost is not in DB scheme yet
                status: b.status,
                icon: b.status === 'COMPLETED' ? '✅' : '❌'
            }));

            setHistoryItems(mappedHistory);
        } catch (error) {
            console.error('Error fetching history:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
            fetchHistory();
        } else {
            setLoading(false);
        }
    }, []);

    return (
        <div className="history-page">
            <Navbar user={user} />
            
            <header className="history-header">
                <button className="back-btn" onClick={() => navigate(-1)}><ArrowLeft size={24} /></button>
                <h1>Service History</h1>
                <div style={{ width: 24 }}></div>
            </header>

            <main className="history-content">
                <div className="history-list">
                    {loading ? (
                        <p style={{ textAlign: 'center', marginTop: '40px', color: '#718096' }}>Loading history...</p>
                    ) : historyItems.length > 0 ? (
                        historyItems.map(item => (
                            <div key={item.id} className="history-card">
                                <div className="history-item-top">
                                    <div className="history-icon-box">{item.icon}</div>
                                    <div className="history-main-info">
                                        <div className="history-title-row">
                                            <h3>{item.title}</h3>
                                            <div className={`status-tag status-tag--${item.status.toLowerCase()}`}>
                                                <CheckCircle size={14} /> {item.status}
                                            </div>
                                        </div>
                                        <p className="history-provider">{item.provider}</p>
                                        <div className="history-details">
                                            <span><Calendar size={14} /> {item.date}</span>
                                            <span className="history-cost">${item.cost.toFixed(2)}</span>
                                        </div>
                                    </div>
                                </div>
                                <button className="rebook-btn" onClick={() => navigate('/book-service')}>
                                    REBOOK SERVICE <ChevronRight size={16} />
                                </button>
                            </div>
                        ))
                    ) : (
                        <div className="empty-history" style={{ textAlign: 'center', marginTop: '60px', color: '#a0aec0' }}>
                            <Clock size={48} style={{ margin: '0 auto 16px', color: '#cbd5e0' }} />
                            <h2>No service history found</h2>
                            <p>Completed or cancelled services will appear here.</p>
                        </div>
                    )}
                </div>
            </main>

            <BottomNav />

            <style>{`
                .history-page {
                    background-color: #fcfcfc;
                    min-height: 100vh;
                    padding-bottom: 110px;
                }
                .history-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    padding: 20px;
                    background: white;
                    border-bottom: 1px solid #edf2f7;
                }
                .history-header h1 {
                    font-size: 1.25rem;
                    font-weight: 800;
                    color: #1a202c;
                }
                .back-btn {
                    background: none;
                    border: none;
                    cursor: pointer;
                    color: #4a5568;
                }
                .history-content {
                    padding: 20px;
                    max-width: 800px;
                    margin: 0 auto;
                }
                .history-card {
                    background: white;
                    border-radius: 16px;
                    padding: 15px;
                    margin-bottom: 15px;
                    box-shadow: 0 4px 15px rgba(0,0,0,0.02);
                    border: 1px solid #f7fafc;
                }
                .history-item-top {
                    display: flex;
                    gap: 15px;
                    margin-bottom: 15px;
                }
                .history-icon-box {
                    width: 50px;
                    height: 50px;
                    background: #f0fff4;
                    border-radius: 12px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-size: 24px;
                }
                .history-main-info {
                    flex: 1;
                }
                .history-title-row {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    margin-bottom: 4px;
                }
                .history-title-row h3 {
                    font-size: 1rem;
                    font-weight: 800;
                    color: #2d3748;
                }
                .history-provider {
                    font-size: 0.85rem;
                    color: #38b2ac;
                    font-weight: 700;
                    margin-bottom: 8px;
                }
                .history-details {
                    display: flex;
                    justify-content: space-between;
                    color: #718096;
                    font-size: 0.85rem;
                    font-weight: 500;
                }
                .history-details span {
                    display: flex;
                    align-items: center;
                    gap: 6px;
                }
                .history-cost {
                    color: #2d3748;
                    font-weight: 800;
                    font-size: 0.95rem;
                }
                .rebook-btn {
                    width: 100%;
                    background: #f7fafc;
                    color: #38b2ac;
                    border: 1px solid #e6fffa;
                    padding: 10px;
                    border-radius: 10px;
                    font-weight: 700;
                    font-size: 0.8rem;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    gap: 8px;
                    cursor: pointer;
                    transition: all 0.2s;
                }
                .rebook-btn:hover {
                    background: #e6fffa;
                }
            `}</style>
        </div>
    );
};

export default History;
