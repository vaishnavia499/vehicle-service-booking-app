import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const SplashScreen = () => {
    const navigate = useNavigate();

    useEffect(() => {
        const timer = setTimeout(() => {
            navigate('/home');
        }, 3000);

        return () => clearTimeout(timer);
    }, [navigate]);

    return (
        <div className="splash-screen">
            <div className="splash-container">
                <h1 className="splash-name animate-reveal">CompanyName</h1>
                <div className="splash-line animate-grow"></div>
                <p className="splash-tagline animate-fade">PREMIUM VEHICLE CARE</p>
            </div>
        </div>
    );
};

export default SplashScreen;
