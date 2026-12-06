import React from 'react';
import { MotionConfig } from 'framer-motion';
import Hero from './components/Hero';
import Companies from './components/Companies';
import About from './components/About';
import Leadership from './components/Leadership';
import Experience from './components/Experience';
import Awards from './components/Awards';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Recommendations from './components/Recommendations';
import References from './components/References';
import Booking from './components/Booking';
import Contact from './components/Contact';
import Navigation from './components/Navigation';
import Hotjar from './components/Hotjar';

function App() {
  return (
    <MotionConfig reducedMotion="user">
    <div className="min-h-screen bg-gray-50 overflow-x-hidden w-full">
      <Hotjar />
      <Navigation />
      
      <main>
        <Hero />
        <Companies />
        <Recommendations />
        <References />
        <About />
        <Experience />
        <Leadership />
        <Projects />
        <Awards />
        <Skills />
        <Booking />
        <Contact />
      </main>
    </div>
    </MotionConfig>
  );
}

export default App;