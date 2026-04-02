import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './styles/global.css';
import useScrollReveal from './hooks/useScrollReveal';
import LoadingScreen from './components/Skeleton/LoadingScreen';
import ParticleCanvas from './components/ParticleCanvas';
import Cursor from './components/Cursor';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import About from './components/About/About';
import Experience from './components/Experience/Experience';
import TechStack from './components/TechStack/TechStack';
import Projects from './components/Projects/Projects';
import Certifications from './components/Certifications/Certifications';
import Contact from './components/Contact/Contact';

const App = () => {
  const [loading, setLoading] = useState(true);
  useScrollReveal();

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <AnimatePresence>
        {loading && (
          <motion.div
            key="loading"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
            style={{ position: 'fixed', inset: 0, zIndex: 5000 }}
          >
            <LoadingScreen />
          </motion.div>
        )}
      </AnimatePresence>

      {!loading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          <div className="top-bar" />
          <Cursor />
          <ParticleCanvas />
          <Navbar />
          <main style={{ position: 'relative', zIndex: 1 }}>
            <Hero />
            <About />
            <Experience />
            <TechStack />
            <Projects />
            <Certifications />
            <Contact />
          </main>
        </motion.div>
      )}
    </>
  );
};

export default App;
