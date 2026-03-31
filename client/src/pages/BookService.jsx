import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { ArrowLeft, User, Car, Wrench, ChevronDown, MapPin, Truck, Search, Loader2, AlertCircle } from 'lucide-react';
import API from '../services/api';

const BookService = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const [user, setUser] = useState(null);
    const [formData, setFormData] = useState({
        userName: '',
        vehicleBrand: '',
        serviceType: location.state?.serviceType || '',
        problem: '',
        pickupPreference: 'drop-off'
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [validationError, setValidationError] = useState('');

    useEffect(() => {
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
            const parsedUser = JSON.parse(storedUser);
            setUser(parsedUser);
            setFormData(prev => ({ ...prev, userName: parsedUser.name }));
        }
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handlePreference = (pref) => {
        setFormData(prev => ({ ...prev, pickupPreference: pref }));
    };

    const validateForm = () => {
        if (!formData.userName.trim()) return "Please enter your name";
        if (!formData.vehicleBrand) return "Please select a vehicle brand";
        if (!formData.serviceType) return "Please select a service type";
        if (!formData.problem.trim()) return "Please describe the problem";
        return null;
    };

    const handleSubmit = async () => {
        const errorMsg = validateForm();
        if (errorMsg) {
            setValidationError(errorMsg);
            return;
        }

        setValidationError('');
        setIsSubmitting(true);
        try {
            await API.post('/bookings', formData);
            // Small delay to ensure the user sees the "request is sending" popup
            setTimeout(() => {
                setIsSubmitting(false);
                navigate('/bookings');
            }, 2000);
        } catch (error) {
            setIsSubmitting(false);
            console.error("Booking error:", error);
            const msg = error.response?.data?.msg || error.response?.data?.message || "Failed to create booking";
            alert(msg);
        }
    };

    return (
        <div className="book-service-page">
            <header className="page-header">
                <button onClick={() => navigate(-1)} className="back-btn">
                    <ArrowLeft size={24} />
                </button>
                <div className="header-titles">
                    <h3>Book a Service</h3>
                    {location.state?.providerName && <p className="selected-provider">at {location.state.providerName}</p>}
                </div>
                <div style={{ width: 24 }}></div>
            </header>

            <main className="form-container">
                {validationError && (
                    <div className="validation-error-banner">
                        <AlertCircle size={18} />
                        <span>{validationError}</span>
                    </div>
                )}
                <div className="form-group">
                    <label>User Name</label>
                    <div className="input-wrapper">
                        <User size={20} className="input-icon" />
                        <input 
                            type="text" 
                            name="userName"
                            placeholder="Enter your full name" 
                            value={formData.userName}
                            onChange={handleChange}
                        />
                    </div>
                </div>

                <div className="form-group">
                    <label>Vehicle Brand</label>
                    <div className="select-wrapper">
                        <Car size={20} className="input-icon" />
                        <select name="vehicleBrand" value={formData.vehicleBrand} onChange={handleChange}>
                            <option value="" disabled>Select vehicle brand</option>
                            <option value="toyota">Toyota</option>
                            <option value="nissan">Nissan</option>
                            <option value="bmw">BMW</option>
                            <option value="mercedes">Mercedes</option>
                        </select>
                        <ChevronDown size={18} className="select-arrow" />
                    </div>
                </div>

                <div className="form-group">
                    <label>Service Type</label>
                    <div className="select-wrapper">
                        <Wrench size={20} className="input-icon" />
                        <select name="serviceType" value={formData.serviceType} onChange={handleChange}>
                            <option value="" disabled>Select service type</option>
                            <option value="oil-change">Oil Change</option>
                            <option value="engine-repair">Engine Repair</option>
                            <option value="brake-check">Brake Check</option>
                            <option value="tire-rotation">Tire Rotation</option>
                            <option value="ac-service">AC Service</option>
                        </select>
                        <ChevronDown size={18} className="select-arrow" />
                    </div>
                </div>

                <div className="form-group">
                    <label>Describe the Problem</label>
                    <textarea 
                        name="problem"
                        placeholder="Provide details about the issues you are facing (e.g., unusual noise, engine light on)"
                        value={formData.problem}
                        onChange={handleChange}
                    ></textarea>
                </div>

                <div className="preference-section">
                    <label className="section-label">Pickup & Drop Preference</label>
                    
                    <div 
                        className={`pref-card ${formData.pickupPreference === 'drop-off' ? 'active' : ''}`}
                        onClick={() => handlePreference('drop-off')}
                    >
                        <div className="pref-icon-box">
                            <MapPin size={22} color="#00b4d8" />
                        </div>
                        <div className="pref-info">
                            <h4>I will drop off/pick up</h4>
                            <p>Self-service at the garage</p>
                        </div>
                        <div className="radio-circle">
                            {formData.pickupPreference === 'drop-off' && <div className="radio-inner"></div>}
                        </div>
                    </div>

                    <div 
                        className={`pref-card ${formData.pickupPreference === 'pickup' ? 'active' : ''}`}
                        onClick={() => handlePreference('pickup')}
                    >
                        <div className="pref-icon-box">
                            <Truck size={22} color="#00b4d8" />
                        </div>
                        <div className="pref-info">
                            <h4>Need pickup and drop service</h4>
                            <p>We'll handle the logistics</p>
                        </div>
                        <div className="radio-circle">
                            {formData.pickupPreference === 'pickup' && <div className="radio-inner"></div>}
                        </div>
                    </div>
                </div>

                <button className="submit-btn" onClick={handleSubmit} disabled={isSubmitting}>
                    {isSubmitting ? <Loader2 size={22} className="spinning" /> : <Search size={22} />} 
                    {isSubmitting ? 'Sending Request...' : 'Find Nearby Service'}
                </button>
            </main>

            {isSubmitting && (
                <div className="submitting-overlay">
                    <div className="submitting-modal">
                        <div className="loader-ring">
                            <Loader2 size={48} color="#00b4d8" className="spinning-fast" />
                        </div>
                        <h3>Request is sending...</h3>
                        <p>Finding the best service centers near you</p>
                    </div>
                </div>
            )}

            <style>{`
                .book-service-page {
                    min-height: 100vh;
                    background-color: white;
                    color: #1a202c;
                    font-family: 'Inter', sans-serif;
                    padding-bottom: 40px;
                }

                .page-header {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    padding: 20px 24px;
                    border-bottom: 1px solid #f7fafc;
                }

                .page-header h3 {
                    font-size: 1.15rem;
                    font-weight: 800;
                    margin: 0;
                }

                .header-titles {
                    text-align: center;
                }

                .selected-provider {
                    font-size: 0.75rem;
                    color: #00b4d8;
                    font-weight: 700;
                    margin-top: 2px;
                }

                .back-btn {
                    background: none;
                    border: none;
                    cursor: pointer;
                    color: #2d3748;
                    padding: 0;
                }

                .form-container {
                    padding: 24px;
                    max-width: 500px;
                    margin: 0 auto;
                }

                .validation-error-banner {
                    background-color: #fff5f5;
                    border: 1px solid #feb2b2;
                    color: #c53030;
                    padding: 12px 16px;
                    border-radius: 12px;
                    margin-bottom: 20px;
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    font-size: 0.9rem;
                    font-weight: 600;
                    animation: slideDown 0.3s ease-out;
                }

                @keyframes slideDown {
                    from { transform: translateY(-10px); opacity: 0; }
                    to { transform: translateY(0); opacity: 1; }
                }

                .form-group {
                    margin-bottom: 24px;
                }

                .form-group label {
                    display: block;
                    font-size: 0.85rem;
                    font-weight: 700;
                    color: #2d3748;
                    margin-bottom: 10px;
                }

                .input-wrapper, .select-wrapper {
                    position: relative;
                    display: flex;
                    align-items: center;
                }

                .input-icon {
                    position: absolute;
                    left: 16px;
                    color: #a0aec0;
                }

                .form-group input, .form-group select, .form-group textarea {
                    width: 100%;
                    padding: 14px 16px 14px 50px;
                    border: 1px solid #edf2f7;
                    border-radius: 12px;
                    font-size: 0.95rem;
                    font-family: inherit;
                    color: #1a202c;
                    transition: border-color 0.2s;
                }

                .form-group textarea {
                    padding: 16px;
                    height: 120px;
                    resize: none;
                }

                .form-group input::placeholder, .form-group textarea::placeholder {
                    color: #cbd5e0;
                    font-weight: 400;
                }

                .form-group input:focus, .form-group select:focus, .form-group textarea:focus {
                    outline: none;
                    border-color: #00b4d8;
                }

                .select-wrapper select {
                    appearance: none;
                    background-color: white;
                    cursor: pointer;
                }

                .select-arrow {
                    position: absolute;
                    right: 16px;
                    color: #718096;
                    pointer-events: none;
                }

                .preference-section {
                    margin: 32px 0;
                }

                .section-label {
                    display: block;
                    font-size: 0.85rem;
                    font-weight: 700;
                    color: #2d3748;
                    margin-bottom: 16px;
                }

                .pref-card {
                    display: flex;
                    align-items: center;
                    padding: 16px;
                    background: white;
                    border: 1.5px solid #edf2f7;
                    border-radius: 14px;
                    margin-bottom: 16px;
                    cursor: pointer;
                    transition: all 0.2s ease;
                }

                .pref-card.active {
                    border-color: #00b4d8;
                    background-color: #f0faff;
                }

                .pref-icon-box {
                    width: 48px;
                    height: 48px;
                    background: #f7fafc;
                    border-radius: 12px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    margin-right: 16px;
                }

                .pref-card.active .pref-icon-box {
                    background: white;
                }

                .pref-info {
                    flex: 1;
                }

                .pref-info h4 {
                    font-size: 0.95rem;
                    font-weight: 700;
                    margin: 0 0 4px 0;
                    color: #2d3748;
                }

                .pref-info p {
                    font-size: 0.75rem;
                    color: #718096;
                    margin: 0;
                    font-weight: 500;
                }

                .radio-circle {
                    width: 22px;
                    height: 22px;
                    border: 2px solid #cbd5e0;
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }

                .pref-card.active .radio-circle {
                    border-color: #00b4d8;
                }

                .radio-inner {
                    width: 12px;
                    height: 12px;
                    background-color: #00b4d8;
                    border-radius: 50%;
                }

                .submit-btn {
                    width: 100%;
                    background-color: #00b4d8;
                    color: white;
                    border: none;
                    padding: 16px;
                    border-radius: 12px;
                    font-size: 1.05rem;
                    font-weight: 800;
                    cursor: pointer;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    gap: 12px;
                    box-shadow: 0 8px 25px rgba(0, 180, 216, 0.25);
                    transition: transform 0.2s;
                }

                .submit-btn:hover {
                    transform: translateY(-2px);
                }

                .submit-btn:disabled {
                    background-color: #90cdf4;
                    cursor: not-allowed;
                    transform: none;
                }

                .spinning {
                    animation: spin 2s linear infinite;
                }

                .spinning-fast {
                    animation: spin 1s linear infinite;
                }

                @keyframes spin {
                    0% { transform: rotate(0deg); }
                    100% { transform: rotate(360deg); }
                }

                .submitting-overlay {
                    position: fixed;
                    inset: 0;
                    background-color: rgba(255, 255, 255, 0.85);
                    backdrop-filter: blur(8px);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    z-index: 2000;
                    animation: fadeIn 0.3s ease-out;
                }

                .submitting-modal {
                    background: white;
                    padding: 40px;
                    border-radius: 24px;
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    text-align: center;
                    box-shadow: 0 20px 60px rgba(0, 180, 216, 0.15);
                    border: 1px solid #e6fffa;
                    animation: scaleUp 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
                }

                .loader-ring {
                    width: 80px;
                    height: 80px;
                    background: #f0faff;
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    margin-bottom: 24px;
                    box-shadow: 0 0 0 10px rgba(0, 180, 216, 0.05);
                }

                .submitting-modal h3 {
                    font-size: 1.2rem;
                    font-weight: 800;
                    color: #1a202c;
                    margin: 0 0 8px 0;
                }

                .submitting-modal p {
                    font-size: 0.9rem;
                    color: #718096;
                    margin: 0;
                    font-weight: 500;
                }

                @keyframes fadeIn {
                    from { opacity: 0; }
                    to { opacity: 1; }
                }

                @keyframes scaleUp {
                    from { transform: scale(0.9); opacity: 0; }
                    to { transform: scale(1); opacity: 1; }
                }

                @media (max-width: 480px) {
                    .form-container {
                        padding: 20px;
                    }
                }
            `}</style>
        </div>
    );
};

export default BookService;
