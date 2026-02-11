import React from 'react';
import './Footer.css';
import { CiLinkedin } from "react-icons/ci";
import { FaGithub } from "react-icons/fa";
import { SiGmail } from "react-icons/si";

const Footer = () => {
    return (
        <footer>
            <div className="footer-content">
                <div className='Info'>
                    <div className='Name'>
                        <h3>Agustina Milagros Lucero</h3>
                    </div>
                    <div className='Social-media'>
                        <div className='social-media-icons'>
                            <a href="https://github.com/AgustinaLucero01" target="_blank" rel="noreferrer">
                                <FaGithub className="fab fa-github"></FaGithub> https://github.com/AgustinaLucero01
                            </a>
                        </div>

                        <div className='social-media-icons'>
                            <a href="www.linkedin.com/in/agustina-lucero-9298592b9" target="_blank" rel="noreferrer">
                                <CiLinkedin className="fab fa-linkedin"></CiLinkedin>www.linkedin.com/in/agustina-lucero-9298592b9
                            </a>
                        </div>

                        <div className='social-media-icons'>
                            <a href="mailto:agusslucero142005@gmail.com"><SiGmail className="fab fa-gmail"></SiGmail> agusslucero142005@gmail.com</a>
                        </div>

                    </div>


                </div>

                <div className='cop'>
                    <p>© 2022 Agustina Milagros Lucero</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;