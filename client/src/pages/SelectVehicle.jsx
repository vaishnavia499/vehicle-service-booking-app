import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Check } from 'lucide-react';

const SelectVehicle = () => {
    const navigate = useNavigate();
    const [selectedType, setSelectedType] = useState('local');

    const serviceOptions = [
        {
            id: 'local',
            title: 'Local',
            description: 'Independent local service centers',
            image: 'https://images.unsplash.com/photo-1632733711679-529326f6db12?auto=format&fit=crop&q=80&w=800' // Mechanic's garage
        },
        {
            id: 'showroom',
            title: 'Showroom',
            description: 'Authorized brand service centers',
            image: 'https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&q=80&w=800' // Clean showroom floor
        }
    ];

    return (
        <div className="select-vehicle-page">
            <header className="page-header">
                <button onClick={() => navigate(-1)} className="back-btn">
                    <ChevronLeft size={24} />
                </button>
                <h3>Select Service Type</h3>
                <div style={{ width: 24 }}></div>
            </header>

            <div className="page-title-section">
                <h2>Where to Service?</h2>
                <p>Choose the type of service center you prefer.</p>
            </div>

            <div className="vehicle-cards-container">
                {serviceOptions.map((option) => (
                    <div 
                        key={option.id}
                        className={`vehicle-card ${selectedType === option.id ? 'selected' : ''}`}
                        onClick={() => setSelectedType(option.id)}
                        style={{ backgroundImage: `url(${option.image})` }}
                    >
                        <div className="card-overlay"></div>
                        
                        {selectedType === option.id && (
                            <div className="check-icon">
                                <Check size={16} strokeWidth={3} />
                            </div>
                        )}
                        
                        <div className="card-content">
                            <h3>{option.title}</h3>
                            <p>{option.description}</p>
                        </div>
                    </div>
                ))}
            </div>

            <div className="bottom-action-bar">
                <button 
                    className="continue-btn"
                    onClick={() => navigate('/service-selection')} // Navigate to service selection page
                >
                    Continue
                </button>
            </div>

            <style>{`
                .select-vehicle-page {
                    min-height: 100vh;
                    background-color: #f8f9fa;
                    display: flex;
                    flex-direction: column;
                    padding-bottom: 90px;
                }

                .page-header {
                    display: flex;
                    align-items: center;
                    padding: 20px;
                    background: transparent;
                }

                .back-btn {
                    background: none;
                    border: none;
                    cursor: pointer;
                    display: flex;
                    align-items: center;
                }

                .page-header h3 {
                    flex: 1;
                    text-align: center;
                    font-weight: 700;
                    font-size: 1.1rem;
                }

                .page-title-section {
                    padding: 20px;
                    text-align: center;
                }

                .page-title-section h2 {
                    font-size: 1.8rem;
                    font-weight: 800;
                    margin-bottom: 10px;
                    color: #111;
                }

                .page-title-section p {
                    font-size: 0.95rem;
                    color: #666;
                    line-height: 1.4;
                    max-width: 300px;
                    margin: 0 auto;
                }

                .vehicle-cards-container {
                    padding: 20px;
                    display: flex;
                    flex-direction: column;
                    gap: 20px;
                    flex: 1;
                    max-width: 500px;
                    margin: 0 auto;
                    width: 100%;
                }

                .vehicle-card {
                    position: relative;
                    height: 200px;
                    border-radius: 16px;
                    overflow: hidden;
                    background-size: cover;
                    background-position: center;
                    cursor: pointer;
                    transition: all 0.2s ease;
                    border: 3px solid transparent;
                }

                .vehicle-card.selected {
                    border-color: #7ced00;
                    box-shadow: 0 4px 20px rgba(124, 237, 0, 0.2);
                }

                .card-overlay {
                    position: absolute;
                    inset: 0;
                    background: linear-gradient(to top, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0) 60%);
                    z-index: 1;
                }

                .check-icon {
                    position: absolute;
                    top: 15px;
                    right: 15px;
                    background-color: #7ced00;
                    color: black;
                    width: 24px;
                    height: 24px;
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    z-index: 2;
                }

                .card-content {
                    position: absolute;
                    bottom: 0;
                    left: 0;
                    right: 0;
                    padding: 20px;
                    color: white;
                    z-index: 2;
                }

                .card-content h3 {
                    font-size: 1.5rem;
                    font-weight: 800;
                    margin-bottom: 4px;
                    text-shadow: 0 2px 4px rgba(0,0,0,0.5);
                }

                .card-content p {
                    font-size: 0.85rem;
                    opacity: 0.9;
                }

                .bottom-action-bar {
                    position: fixed;
                    bottom: 0;
                    left: 0;
                    right: 0;
                    background: white;
                    padding: 20px;
                    border-top: 1px solid #eee;
                    z-index: 100;
                }

                .continue-btn {
                    width: 100%;
                    max-width: 500px;
                    margin: 0 auto;
                    display: block;
                    background-color: #7ced00;
                    color: black;
                    border: none;
                    padding: 16px;
                    border-radius: 12px;
                    font-size: 1.1rem;
                    font-weight: 800;
                    cursor: pointer;
                    box-shadow: 0 4px 15px rgba(124, 237, 0, 0.3);
                }

                @media (min-width: 768px) {
                    .bottom-action-bar {
                        display: flex;
                        justify-content: center;
                        background: transparent;
                        border-top: none;
                        bottom: 20px;
                    }
                }
            `}</style>
        </div>
    );
};

export default SelectVehicle;
