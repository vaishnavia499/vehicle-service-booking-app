import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { ArrowLeft, Search, Star, MapPin, ChevronRight, Loader2 } from 'lucide-react';

const NearbyServices = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedService, setSelectedService] = useState(location.state?.serviceType || 'Service');

    const providersByService = {
        'Oil Change': [
            { id: 4, name: "Premium Oil Service", description: "Synthetic oil and filter change with 20-point inspection.", provider: "OIL PROS", address: "101 Lube Way, Northside", rating: 4.6, reviews: "120+", price: 45, iconColor: "#00b4d8" }
        ],
        'Engine Repair': [
            { id: 1, name: "Engine Checkup", description: "Comprehensive diagnostics and performance tuning.", provider: "SPEEDY AUTO CARE", address: "123 Main St, Springfield", rating: 4.8, reviews: "150+", price: 49, iconColor: "#00b4d8" }
        ],
        'Brake Check': [
            { id: 2, name: "Brake Service", description: "Inspection of pads, rotors, and fluid safety check.", provider: "BRAKE MASTERS", address: "456 Elm St, Westside", rating: 4.9, reviews: "200+", price: 59, iconColor: "#7ced00" }
        ],
        'AC Service': [
            { id: 3, name: "AC Cleaning", description: "Filter replacement and refrigerant level optimization.", provider: "COOLRIDE HVAC", address: "789 Oak Ave, Riverside", rating: 4.7, reviews: "85+", price: 39, iconColor: "#00b4d8" }
        ]
    };

    // Flatten all if no specific service selected, otherwise filter
    const allProviders = Object.values(providersByService).flat();
    const serviceSpecificProviders = selectedService ? (providersByService[selectedService] || []) : allProviders;

    const filteredProviders = (serviceSpecificProviders.length > 0 ? serviceSpecificProviders : allProviders).filter(p => 
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.provider.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const handleSelectProvider = (provider) => {
        navigate('/book-service', { 
            state: { 
                serviceType: provider.name,
                providerName: provider.provider
            } 
        });
    };

    return (
        <div className="nearby-services-page">
            <header className="page-header">
                <button onClick={() => navigate(-1)} className="back-btn">
                    <ArrowLeft size={24} />
                </button>
                <div style={{ width: 24 }}></div>
            </header>

            <main className="content-container">
                <div className="title-section">
                    <h2>Book a Service</h2>
                    <p>Select from our expert maintenance services to keep your vehicle in peak condition.</p>
                </div>

                <div className="search-section">
                    <div className="search-wrapper">
                        <Search size={20} className="search-icon" color="#94a3b8" />
                        <input 
                            type="text" 
                            placeholder="Search for a service..." 
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>
                </div>

                <div className="services-list">
                    {filteredProviders.length > 0 ? (
                        filteredProviders.map((provider) => (
                            <div key={provider.id} className="service-card">
                                <div className="card-top">
                                    <div className="service-icon-label" style={{ color: provider.iconColor }}>
                                        {provider.name?.split(' ')[0].toUpperCase()}
                                    </div>
                                    <div className="provider-info">
                                        <h5 className="provider-name">{provider.provider}</h5>
                                        <p className="provider-address">{provider.address}</p>
                                    </div>
                                </div>

                                <div className="card-middle">
                                    <h3 className="service-title">{provider.name}</h3>
                                    <p className="service-desc">{provider.description}</p>
                                </div>

                                <div className="card-bottom">
                                    <div className="rating-price">
                                        <div className="rating-box">
                                            <Star size={16} fill="#fbbf24" color="#fbbf24" />
                                            <span className="rating-value">{provider.rating}</span>
                                            <span className="review-count">({provider.reviews} reviews)</span>
                                        </div>
                                        <div className="price-tag">
                                            Starts from <strong>${provider.price}</strong>
                                        </div>
                                    </div>
                                    <button className="details-btn" onClick={() => handleSelectProvider(provider)}>
                                        More Details <ChevronRight size={16} />
                                    </button>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="no-services">
                            <p>No service providers found for "{selectedService}".</p>
                            <button className="back-btn-simple" onClick={() => navigate(-1)}>Go Back</button>
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
};

export default NearbyServices;
