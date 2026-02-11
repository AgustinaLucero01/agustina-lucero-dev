import React from 'react';
import './Presentation.css';
import { useLanguage } from '../../Context/ChangeLenguaje';

const Presentation = () => {
  const { texts } = useLanguage();

  if (!texts || !texts.home) {
    return null;
  }
  return (
    <div className="container">

      <div className="Presentation-content">
        <h1>{texts.home.preesentacion}</h1>
        <div className='Development-content'>
          <h2>{texts.home.puesto}</h2>
        </div>
      </div>

    </div>
  );
};

export default Presentation;
