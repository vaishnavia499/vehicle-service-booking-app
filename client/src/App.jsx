import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import SplashScreen from './pages/SplashScreen';
import Home from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Profile from './pages/Profile';
import Notifications from './pages/Notifications';
import SelectVehicle from './pages/SelectVehicle';
import ServiceSelection from './pages/ServiceSelection';
import Bookings from './pages/Bookings';
import Cart from './pages/Cart';
import History from './pages/History';
import BookService from './pages/BookService';
import NearbyServices from './pages/NearbyServices';
import BottomNav from './components/BottomNav';
import ProtectedRoute from './components/ProtectedRoute';
import { useUI } from './context/UIContext';
import './App.css';

const AppContent = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { openSheet } = useUI();
    
    const publicPaths = ['/', '/login', '/signup'];
    const showBottomNav = !publicPaths.includes(location.pathname) || location.pathname === '/home';

    const handleNavClick = (item) => {
        const currentPath = location.pathname.replace(/\/$/, '') || '/';
        
        if ((currentPath === '/home' || currentPath === '/') && item.id !== 'history' && item.id !== 'home') {
            openSheet(item.id);
        } else {
            navigate(item.path);
        }
    };

    return (
        <div className="app-container">
            <Routes>
                {/* Public Routes */}
                <Route path="/" element={<SplashScreen />} />
                <Route path="/home" element={<Home />} />
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<Signup />} />

                {/* Private Routes */}
                <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
                <Route path="/notifications" element={<ProtectedRoute><Notifications /></ProtectedRoute>} />
                <Route path="/select-vehicle" element={<ProtectedRoute><SelectVehicle /></ProtectedRoute>} />
                <Route path="/service-selection" element={<ProtectedRoute><ServiceSelection /></ProtectedRoute>} />
                <Route path="/bookings" element={<ProtectedRoute><Bookings /></ProtectedRoute>} />
                <Route path="/cart" element={<ProtectedRoute><Cart /></ProtectedRoute>} />
                <Route path="/history" element={<ProtectedRoute><History /></ProtectedRoute>} />
                <Route path="/book-service" element={<ProtectedRoute><BookService /></ProtectedRoute>} />
                <Route path="/nearby-services" element={<ProtectedRoute><NearbyServices /></ProtectedRoute>} />
            </Routes>
            {showBottomNav && <BottomNav onItemClick={handleNavClick} />}
        </div>
    );
};

function App() {
    return (
        <Router>
            <AppContent />
        </Router>
    );
}

export default App;
