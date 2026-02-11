import React from "react";
import './Tecnologi.css';
import tecnologie from '../Data/Tecnologies.js';
import { useLanguage } from '../Context/ChangeLenguaje';

const Tecnologi = () => {
  const { texts } = useLanguage();
  if (!texts || !texts.tecnologi) {
    return null;
  }
  return (
    <div className="Tecnologi">
      <div className="tech-section ">
        <div className="tech-title">
            <h1>{texts.tecnologi.titulo}</h1>
        </div>
        
        <div className="tech-grid ">
            {tecnologie.map((tech, index) => (
          <div key={index} className="tech-card">
            <img src={tech.logo} alt={tech.name} />
            <span className="tech-name">{tech.name}</span>
          </div>
        ))}
        </div>
      </div>
    </div>
  );
};

export default Tecnologi;