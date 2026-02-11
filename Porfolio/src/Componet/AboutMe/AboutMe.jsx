import React from "react";
import './AboutMe.css';
import { useLanguage } from '../Context/ChangeLenguaje';

const AboutMe = () => {
    const { texts } = useLanguage();
    if (!texts || !texts.aboutMe) {
        return null;
    }
    return (
        <div 
            className="Me">
            <div className="Content-me">
                <h1>{texts.aboutMe.titulo}</h1>
            </div>
            <div className="Main-layout">
                <div className="About-me">
                    <div>
                        <p>{texts.aboutMe.descripcion}</p>
                    </div>
                </div>
                <div className="img-container">
                        <div className="img"></div> 
                </div>
            </div>
        </div>
    );
};

export default AboutMe;