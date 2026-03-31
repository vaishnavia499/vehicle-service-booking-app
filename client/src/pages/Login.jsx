import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Lock, Briefcase } from 'lucide-react';
import API from '../services/api';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState('user');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            const res = await API.post('/auth/login', { email, password, role });
            localStorage.setItem('token', res.data.token);
            localStorage.setItem('user', JSON.stringify(res.data.user));
            navigate('/service-selection');
        } catch (err) {
            setError(err.response?.data?.msg || 'Login failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-page">
            <div className="auth-header">
                <h1 className="auth-brand">CompanyName</h1>
                <h2 className="auth-title">Welcome Back</h2>
            </div>

            <form className="auth-form" onSubmit={handleLogin}>
                <div className="form-group">
                    <label>Email</label>
                    <div className="input-wrapper">
                        <input
                            type="email"
                            placeholder="Enter your email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                        <span className="input-icon"><User size={18} /></span>
                    </div>
                </div>

                <div className="form-group">
                    <label>Login As</label>
                    <div className="input-wrapper">
                        <select
                            value={role}
                            onChange={(e) => setRole(e.target.value)}
                            required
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
                            <option value="user">User</option>
                            <option value="provider">Service Provider</option>
                        </select>
                        <span className="input-icon"><Briefcase size={18} /></span>
                    </div>
                </div>

                <div className="form-group">
                    <label>Password</label>
                    <div className="input-wrapper">
                        <input
                            type="password"
                            placeholder="Enter your password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                        <span className="input-icon"><Lock size={18} /></span>
                    </div>
                </div>

                {error && <p style={{ color: 'red', fontSize: '0.8rem', textAlign: 'center' }}>{error}</p>}

                <button className="auth-btn" type="submit" disabled={loading}>
                    {loading ? 'Logging in...' : 'Login'}
                </button>

                <Link to="#" className="forgot-password">Forgot Password?</Link>
            </form>

            <div className="auth-footer">
                Don't have an account? <Link to="/signup">Sign up</Link>
            </div>
        </div>
    );
};

export default Login;
