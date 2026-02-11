import React from 'react';
import Presentation from './Presentation/Presentation';

import './Home.css';

const Home = () => {
    return (
        <div className="home">
            <div className="fondo"></div>
            <div className="content">
                <Presentation />
            </div>
        </div>
    );
};

export default Home;
