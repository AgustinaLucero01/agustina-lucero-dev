import React, { useState } from 'react';
import { FiAlignJustify } from "react-icons/fi";
import { useLanguage } from '../Context/ChangeLenguaje';
import './Header.css';

const Header = () => {

    const [isOpen, setOpen] = useState(false);

    const toggleMenu = () => setOpen(!isOpen);
    const { texts, toggleLanguage, language } = useLanguage();

    if (!texts || !texts.header) {
        return null;
    }

    return (
        <div className="header">
            <div className='header-content'>
                <div className='header-name'>
                    <h3>Agustina Milagros Lucero</h3>
                </div>

                <div className='option'>

                    <FiAlignJustify onClick={toggleMenu} style={{ cursor: 'pointer' }} />
                </div>

                <nav className={`sidebar ${isOpen ? 'open' : ''}`}>
                    <div className="sidebar-header">
                        <span onClick={() => toggleLanguage('es')} style={{cursor:'pointer', fontWeight: language === 'es' ? 'bold' : 'normal' }}>Es</span>
                        |
                        <span onClick={() => toggleLanguage('en')} style={{cursor:'pointer', fontWeight: language === 'en' ? 'bold' : 'normal' }}>En</span>
                        <button className="close-btn" onClick={toggleMenu}>X</button>
                    </div>

                    <ul className="nav-links">
                       
                        <li><a href="#inicio" onClick={toggleMenu}>{texts.header.inicio}</a></li>

                        <li><a href="#sobre-mi" onClick={toggleMenu}>{texts.header.sobremi}</a></li>

                        <li><a href="#proyectos" onClick={toggleMenu}>{texts.header.proyectos}</a></li>

                        <li><a href="#lenguajes" onClick={toggleMenu}>{texts.header.lenguajes}</a></li>
                    </ul>
                </nav>

                {isOpen && <div className="sidebar-overlay" onClick={toggleMenu}></div>}
            </div>
        </div>
    );
};

export default Header;