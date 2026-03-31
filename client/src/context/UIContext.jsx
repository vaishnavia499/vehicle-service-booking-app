import React, { createContext, useContext, useState } from 'react';

const UIContext = createContext();

export const UIProvider = ({ children }) => {
    const [activeSheet, setActiveSheet] = useState(null);

    const openSheet = (sheetId) => setActiveSheet(sheetId);
    const closeSheet = () => setActiveSheet(null);

    return (
        <UIContext.Provider value={{ activeSheet, openSheet, closeSheet }}>
            {children}
        </UIContext.Provider>
    );
};

export const useUI = () => useContext(UIContext);
