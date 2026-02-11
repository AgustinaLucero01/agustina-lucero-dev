import { useState } from 'react'
import Home from './Componet/Home/Home'
import AboutMe from './Componet/AboutMe/AboutMe'
import Header from './Componet/Header/Header'
import Tecnologi from './Componet/Tecnologi.jsx/Tecnologi'
import Reveal from './Componet/Reveal/Reveal'
import Proyectos from './Componet/Proyect/Proyect'
import Footer from './Componet/Footer/Footer'
import { LanguageProvider } from './Componet/Context/ChangeLenguaje';

function App() {
  return (
    <>
      <LanguageProvider>
        <Header />
        <main>

          <section id="inicio">
            <Reveal>
              <Home />
            </Reveal>
          </section>

          <section id="sobre-mi">
            <Reveal>
              <AboutMe />
            </Reveal>
          </section>

          <section id="lenguajes">
            <Reveal>
              <Tecnologi />
            </Reveal>
          </section>

          <section id="proyectos">
            <Reveal>
              <Proyectos />
            </Reveal>
          </section>


          <Reveal>
            <Footer />
          </Reveal>
        </main>
      </LanguageProvider>
    </>
  )
}

export default App