import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Trash2, Plus, Minus, ChevronRight, ShoppingBag } from 'lucide-react';
import Navbar from '../components/Navbar';
import BottomNav from '../components/BottomNav';
import API from '../services/api';

const Cart = () => {
    const navigate = useNavigate();
    const [user, setUser] = useState(null);
    const [cartItems, setCartItems] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchCart = async () => {
        try {
            const res = await API.get('/cart');
            setCartItems(res.data);
        } catch (err) {
            console.error('Error fetching cart', err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
            fetchCart();
        } else {
            setLoading(false);
        }
    }, []);

    const updateQuantity = async (id, delta) => {
        const item = cartItems.find(i => i._id === id);
        if (!item) return;
        
        const newQuantity = Math.max(1, item.quantity + delta);
        if (newQuantity === item.quantity) return;

        try {
            const res = await API.put(`/cart/${id}`, { quantity: newQuantity });
            setCartItems(prev => prev.map(item => 
                item._id === id ? { ...item, quantity: res.data.quantity } : item
            ));
        } catch (err) {
            console.error('Error updating quantity', err);
        }
    };

    const removeItem = async (id) => {
        try {
            await API.delete(`/cart/${id}`);
            setCartItems(prev => prev.filter(item => item._id !== id));
        } catch (err) {
            console.error('Error removing item', err);
        }
    };

    const subtotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
    const tax = subtotal * 0.08;
    const total = subtotal + tax;

    return (
        <div className="cart-page">
            <Navbar user={user} />
            
            <header className="cart-header">
                <button className="back-btn" onClick={() => navigate(-1)}><ArrowLeft size={24} /></button>
                <h1>My Cart</h1>
                <div style={{ width: 24 }}></div>
            </header>

            <main className="cart-content">
                {cartItems.length > 0 ? (
                    <>
                        <div className="cart-items-list">
                            {cartItems.map(item => (
                                <div key={item._id} className="cart-item-card">
                                    <div className="item-icon-box">{item.icon}</div>
                                    <div className="item-info">
                                        <h3>{item.title}</h3>
                                        <p className="provider-text">{item.provider}</p>
                                        <div className="item-bottom">
                                            <span className="price-text">${item.price.toFixed(2)}</span>
                                            <div className="quantity-controls">
                                                <button onClick={() => updateQuantity(item._id, -1)}><Minus size={16} /></button>
                                                <span>{item.quantity}</span>
                                                <button onClick={() => updateQuantity(item._id, 1)}><Plus size={16} /></button>
                                            </div>
                                        </div>
                                    </div>
                                    <button className="delete-btn" onClick={() => removeItem(item._id)}>
                                        <Trash2 size={20} color="#e53e3e" />
                                    </button>
                                </div>
                            ))}
                        </div>

                        <div className="checkout-summary">
                            <div className="summary-row">
                                <span>Subtotal</span>
                                <span>${subtotal.toFixed(2)}</span>
                            </div>
                            <div className="summary-row">
                                <span>Tax (8%)</span>
                                <span>${tax.toFixed(2)}</span>
                            </div>
                            <div className="summary-row total">
                                <span>Total</span>
                                <span>${total.toFixed(2)}</span>
                            </div>
                            <button className="checkout-btn" onClick={() => navigate('/bookings')}>
                                PROCEED TO BOOK <ChevronRight size={20} />
                            </button>
                        </div>
                    </>
                ) : (
                    <div className="empty-cart">
                        <ShoppingBag size={64} color="#CBD5E0" />
                        <h2>Your cart is empty</h2>
                        <button className="start-shopping-btn" onClick={() => navigate('/service-selection')}>
                            Explore Services
                        </button>
                    </div>
                )}
            </main>

            <BottomNav />

            <style>{`
                .cart-page {
                    background-color: #fcfcfc;
                    min-height: 100vh;
                    padding-bottom: 110px;
                }
                .cart-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    padding: 20px;
                    background: white;
                    border-bottom: 1px solid #edf2f7;
                }
                .cart-header h1 {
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
                .cart-content {
                    padding: 20px;
                    max-width: 800px;
                    margin: 0 auto;
                }
                .cart-item-card {
                    background: white;
                    border-radius: 16px;
                    padding: 15px;
                    display: flex;
                    gap: 15px;
                    margin-bottom: 15px;
                    box-shadow: 0 4px 15px rgba(0,0,0,0.02);
                    border: 1px solid #f7fafc;
                    position: relative;
                }
                .item-icon-box {
                    width: 60px;
                    height: 60px;
                    background: #e6fffa;
                    border-radius: 12px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-size: 28px;
                }
                .item-info {
                    flex: 1;
                }
                .item-info h3 {
                    font-size: 1.05rem;
                    font-weight: 800;
                    color: #2d3748;
                    margin-bottom: 4px;
                }
                .provider-text {
                    font-size: 0.85rem;
                    color: #38b2ac;
                    font-weight: 700;
                    margin-bottom: 10px;
                }
                .item-bottom {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                }
                .price-text {
                    font-weight: 800;
                    color: #2d3748;
                    font-size: 1.1rem;
                }
                .quantity-controls {
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    background: #f7fafc;
                    padding: 5px 10px;
                    border-radius: 10px;
                }
                .quantity-controls button {
                    background: white;
                    border: 1px solid #edf2f7;
                    width: 24px;
                    height: 24px;
                    border-radius: 6px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    cursor: pointer;
                    color: #4a5568;
                }
                .quantity-controls span {
                    font-weight: 800;
                    font-size: 0.9rem;
                    width: 20px;
                    text-align: center;
                }
                .delete-btn {
                    background: none;
                    border: none;
                    cursor: pointer;
                    padding: 5px;
                }
                .checkout-summary {
                    background: white;
                    border-radius: 20px;
                    padding: 20px;
                    margin-top: 30px;
                    box-shadow: 0 4px 20px rgba(0,0,0,0.03);
                    border: 1px solid #edf2f7;
                }
                .summary-row {
                    display: flex;
                    justify-content: space-between;
                    margin-bottom: 12px;
                    color: #718096;
                    font-weight: 500;
                }
                .summary-row.total {
                    margin-top: 15px;
                    padding-top: 15px;
                    border-top: 1px solid #edf2f7;
                    color: #1a202c;
                    font-weight: 800;
                    font-size: 1.2rem;
                }
                .checkout-btn {
                    width: 100%;
                    margin-top: 20px;
                    background: #38b2ac;
                    color: white;
                    border: none;
                    padding: 15px;
                    border-radius: 12px;
                    font-weight: 800;
                    font-size: 1rem;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    gap: 10px;
                    cursor: pointer;
                    box-shadow: 0 4px 15px rgba(56, 178, 172, 0.3);
                }
                .empty-cart {
                    text-align: center;
                    padding: 60px 20px;
                }
                .empty-cart h2 {
                    margin-top: 20px;
                    color: #a0aec0;
                }
                .start-shopping-btn {
                    margin-top: 20px;
                    background: #38b2ac;
                    color: white;
                    border: none;
                    padding: 12px 25px;
                    border-radius: 10px;
                    font-weight: 700;
                    cursor: pointer;
                }
            `}</style>
        </div>
    );
};

export default Cart;
