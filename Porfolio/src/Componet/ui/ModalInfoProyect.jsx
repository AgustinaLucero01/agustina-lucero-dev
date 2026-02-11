import React from 'react';
import './ModalInfoProyect.css';
import { FaGithub } from "react-icons/fa";
import { useLanguage } from '../Context/ChangeLenguaje';

const ModalInfoProyect = ({ proyecto, onClose }) => {
    if (!proyecto) return null;
    const { texts, language } = useLanguage();
   
    
    if (!texts || !texts.proyectos) {
        return null;
    }
     const infoTraducida = proyecto[language];

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <button className="close-btn" onClick={onClose}>X</button>
                
                <h2 className="modal-title">{proyecto.name}</h2>
                
                <p className="modal-description">
                   {proyecto?.description}
                </p>
                
                <div className="modal-tags">
                    {proyecto.lenguajes.map((tech, index) => (
                        <span key={index} className="tag">{tech}</span>
                    ))}
                </div>

                <div className="modal-actions">
                    <a href={proyecto.git} target="_blank" rel="noreferrer" className="action-btn repo">
                       <FaGithub className='git'/> {proyecto.repositorio || "Repositorio"}
                    </a>
                    <a href={proyecto.link} target="_blank" rel="noreferrer" className="action-btn demo">
                       {proyecto.pagina || "Pagina"}
                    </a>
                </div>
            </div>
        </div> 
    );
};

export default ModalInfoProyect;