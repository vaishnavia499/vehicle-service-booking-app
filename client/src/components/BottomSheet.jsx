import React, { useEffect, useState } from 'react';
import { X, User, Settings, LogOut, Shield, Bell, CreditCard } from 'lucide-react';

const BottomSheet = ({ isOpen, onClose, title, children }) => {
    const [isClosing, setIsClosing] = useState(false);

    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
    }, [isOpen]);

    const handleClose = () => {
        setIsClosing(true);
        setTimeout(() => {
            setIsClosing(false);
            onClose();
        }, 300);
    };

    if (!isOpen && !isClosing) return null;

    return (
        <div className={`bottom-sheet-overlay ${isClosing ? 'closing' : ''}`} onClick={handleClose}>
            <div 
                className={`bottom-sheet-container ${isClosing ? 'closing' : ''}`} 
                onClick={(e) => e.stopPropagation()}
            >
                <div className="bottom-sheet-header">
                    <div className="drag-handle"></div>
                    {title && <h3 className="sheet-title">{title}</h3>}
                    <button className="close-btn" onClick={handleClose}>
                        <X size={20} />
                    </button>
                </div>

                <div className="bottom-sheet-content">
                    {children}
                </div>
            </div>

            <style>{`
                .bottom-sheet-overlay {
                    position: fixed;
                    inset: 0;
                    background: rgba(0, 0, 0, 0.4);
                    backdrop-filter: blur(4px);
                    z-index: 2000;
                    display: flex;
                    align-items: flex-end;
                    justify-content: center;
                    animation: fadeIn 0.3s ease-out;
                }

                .bottom-sheet-overlay.closing {
                    animation: fadeOut 0.3s ease-in forwards;
                }

                .bottom-sheet-container {
                    background: white;
                    width: 100%;
                    max-width: 500px;
                    border-radius: 24px 24px 0 0;
                    padding: 20px;
                    padding-bottom: 40px;
                    animation: slideUp 0.3s cubic-bezier(0.4, 0, 0.2, 1);
                    box-shadow: 0 -10px 40px rgba(0, 0, 0, 0.1);
                }

                .bottom-sheet-container.closing {
                    animation: slideDown 0.3s cubic-bezier(0.4, 0, 0.2, 1) forwards;
                }

                .bottom-sheet-header {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    position: relative;
                    margin-bottom: 25px;
                    min-height: 24px;
                }

                .sheet-title {
                    font-size: 1.1rem;
                    font-weight: 800;
                    margin: 0;
                    color: #111;
                    position: absolute;
                    left: 50%;
                    transform: translateX(-50%);
                }

                .drag-handle {
                    width: 40px;
                    height: 5px;
                    background: #e0e0e0;
                    border-radius: 10px;
                }

                .close-btn {
                    position: absolute;
                    right: 0;
                    top: -5px;
                    background: #f5f5f5;
                    border: none;
                    width: 32px;
                    height: 32px;
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    cursor: pointer;
                    color: #666;
                }

                .profile-summary {
                    display: flex;
                    align-items: center;
                    gap: 16px;
                    margin-bottom: 30px;
                    padding: 0 10px;
                }

                .profile-avatar {
                    width: 64px;
                    height: 64px;
                    background: #f0f0f0;
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    color: #333;
                    border: 2px solid #7ced00;
                }

                .profile-info h3 {
                    font-size: 1.25rem;
                    font-weight: 800;
                    margin: 0;
                    color: #111;
                }

                .profile-info p {
                    font-size: 0.9rem;
                    color: #666;
                    margin: 4px 0 0;
                }

                .menu-sections {
                    display: flex;
                    flex-direction: column;
                    gap: 8px;
                }

                .menu-item {
                    display: flex;
                    align-items: center;
                    gap: 15px;
                    padding: 14px 16px;
                    border-radius: 12px;
                    cursor: pointer;
                    transition: background 0.2s;
                    color: #444;
                }

                .menu-item:hover {
                    background: #f8f9fa;
                }

                .menu-icon {
                    color: #666;
                    display: flex;
                    align-items: center;
                }

                .menu-item span {
                    font-size: 1rem;
                    font-weight: 600;
                }

                .menu-divider {
                    height: 1px;
                    background: #eee;
                    margin: 10px 0;
                }

                .menu-item.logout {
                    color: #ff4444;
                }

                .menu-item.logout:hover {
                    background: #fff5f5;
                }

                .menu-item.logout .menu-icon {
                    color: #ff4444;
                }

                @keyframes fadeIn {
                    from { opacity: 0; }
                    to { opacity: 1; }
                }

                @keyframes fadeOut {
                    from { opacity: 1; }
                    to { opacity: 0; }
                }

                @keyframes slideUp {
                    from { transform: translateY(100%); }
                    to { transform: translateY(0); }
                }

                @keyframes slideDown {
                    from { transform: translateY(0); }
                    to { transform: translateY(100%); }
                }
            `}</style>
        </div>
    );
};

export default BottomSheet;
