import React, { useState } from 'react';
import listaProyectos from '../Data/Proyect.js';
import './Proyect.css';
import ModalInfoProyect from '../ui/ModalInfoProyect.jsx';
import { useLanguage } from '../Context/ChangeLenguaje';


const Proyectos = () => {
    const [selectedProject, setSelectedProject] = useState(null);
    const { texts } = useLanguage();

    if (!texts || !texts.proyectos) return null;

    return (
        <section className="projects-section">
            <div className="projects-header">
                <h1>{texts.proyectos.titulo}</h1>
            </div>

            <div className="projects-grid">
                {listaProyectos.map((proyecto, index) => {
                    const key = `proyecto${index + 1}`;
                    const traduccion = texts.proyectos[key];


                    const proyectoCombinado = {
                        ...proyecto,
                        name: traduccion?.titulo || traduccion?.name || proyecto.name,
                        description: traduccion?.description || "Sin descripción",
                        repositorio: traduccion?.repositorio, // <--- AGREGA ESTO
                        pagina: traduccion?.pagina
                    };

                    return (
                        <div
                            key={proyecto.id}
                            className="project-card"
                            onClick={() => setSelectedProject(proyectoCombinado)} // Pasamos el combinado
                        >
                            <div className="project-image">
                                <img src={proyecto.img} alt={proyectoCombinado.name} />
                            </div>
                            <div className="project-info">
                                <h3>{proyectoCombinado.name}</h3>
                            </div>
                        </div>
                    );
                })}
            </div>

            <ModalInfoProyect
                proyecto={selectedProject}
                onClose={() => setSelectedProject(null)}
            />
        </section>
    );
};

export default Proyectos;