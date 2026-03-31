import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Mail, Phone, Lock, CheckCircle, ChevronLeft, Briefcase } from 'lucide-react';
import API from '../services/api';

const Signup = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        password: '',
        confirmPassword: '',
        role: 'user'
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSignup = async (e) => {
        e.preventDefault();
        if (formData.password !== formData.confirmPassword) {
            return setError('Passwords do not match');
        }
        setLoading(true);
        setError('');
        try {
            const res = await API.post('/auth/register', {
                name: formData.name,
                email: formData.email,
                phone: formData.phone,
                password: formData.password,
                role: formData.role
            });
            localStorage.setItem('token', res.data.token);
            localStorage.setItem('user', JSON.stringify(res.data.user));
            navigate('/service-selection');
        } catch (err) {
            setError(err.response?.data?.msg || 'Signup failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-page">
            <header className="auth-nav-header">
                <button onClick={() => navigate(-1)} className="back-nav-btn">
                    <ChevronLeft size={24} />
                </button>
                <h3 className="auth-brand-small">CompanyName</h3>
                <div style={{ width: 24 }}></div> {/* Spacer for centering */}
            </header>

            <div className="auth-header">
                <h2 className="auth-title">Create Account</h2>
                <p className="auth-subtitle">Join our community for expert vehicle care</p>
            </div>

            <form className="auth-form" onSubmit={handleSignup}>
                <div className="form-group">
                    <label>Full Name</label>
                    <div className="input-wrapper">
                        <input type="text" name="name" placeholder="Enter your full name" onChange={handleChange} required />
                        <span className="input-icon"><User size={18} /></span>
                    </div>
                </div>

                <div className="form-group">
                    <label>Email</label>
                    <div className="input-wrapper">
                        <input type="email" name="email" placeholder="name@example.com" onChange={handleChange} required />
                        <span className="input-icon"><Mail size={18} /></span>
                    </div>
                </div>

                <div className="form-group">
                    <label>Phone Number</label>
                    <div className="input-wrapper">
                        <input type="tel" name="phone" placeholder="+1 (555) 000-0000" onChange={handleChange} />
                        <span className="input-icon"><Phone size={18} /></span>
                    </div>
                </div>

                <div className="form-group">
                    <label>Join As</label>
                    <div className="input-wrapper">
                        <select
                            name="role"
                            value={formData.role}
                            onChange={handleChange}
                            required
                            className="auth-select"
                            style={{
                                width: '100%',
                                padding: '12px 15px 12px 45px',
                                borderRadius: '12px',
                                border: '1px solid #e0e0e0',
                                appearance: 'none',
                                background: 'white',
                                fontSize: '1rem',
                                color: '#333'
                            }}
                        >
                            <option value="user">User (Looking for services)</option>
                            <option value="provider">Service Provider (Offering services)</option>
                        </select>
                        <span className="input-icon"><Briefcase size={18} /></span>
                    </div>
                </div>

                <div className="form-group">
                    <label>Password</label>
                    <div className="input-wrapper">
                        <input type="password" name="password" placeholder="Create a password" onChange={handleChange} required />
                        <span className="input-icon"><Lock size={18} /></span>
                    </div>
                </div>

                <div className="form-group">
                    <label>Confirm Password</label>
                    <div className="input-wrapper">
                        <input type="password" name="confirmPassword" placeholder="Confirm your password" onChange={handleChange} required />
                        <span className="input-icon"><CheckCircle size={18} /></span>
                    </div>
                </div>

                {error && <p style={{ color: 'red', fontSize: '0.8rem', textAlign: 'center' }}>{error}</p>}

                <button className="auth-btn" type="submit" disabled={loading}>
                    {loading ? 'Creating account...' : 'Sign Up'}
                </button>
            </form>

            <div className="auth-footer" style={{ marginTop: '20px' }}>
                Already have an account? <Link to="/login" style={{ color: 'var(--accent)' }}>Login</Link>
            </div>
        </div>
    );
};

export default Signup;
