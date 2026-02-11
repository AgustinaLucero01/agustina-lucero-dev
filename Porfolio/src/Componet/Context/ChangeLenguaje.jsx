import React, { createContext, useState, useContext } from 'react';
import { diccionario } from '../Data/Diccionario';

const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
    const [language, setLanguage] = useState('es'); // Idioma por defecto

    const texts = diccionario[language];

    const toggleLanguage = (lang) => {
        setLanguage(lang);
    };

    return (
        <LanguageContext.Provider value={{ texts, toggleLanguage, language }}>
            {children}
        </LanguageContext.Provider>
    );
};


export const useLanguage = () => useContext(LanguageContext);