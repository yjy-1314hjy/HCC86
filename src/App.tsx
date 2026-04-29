import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Hero from './components/Hero';
import Resume from './components/Resume';
import VideoPortfolio from './components/VideoPortfolio';
import SkillsRadar from './components/SkillsRadar';
import Contact from './components/Contact';
import Navigation from './components/Navigation';
import VideoManager from './components/VideoManager';

function HomePage() {
  const [activeSection, setActiveSection] = useState('hero');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => setIsLoading(false), 800);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'resume', 'portfolio', 'skills', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <AnimatePresence>
      {isLoading ? (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 bg-surface z-50 flex items-center justify-center"
        >
          <motion.div
            animate={{ scale: [1, 1.2, 1], rotate: [0, 180, 360] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-12 h-12 border-4 border-accent border-t-transparent rounded-full"
          />
        </motion.div>
      ) : (
        <motion.div
          key="content"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <Navigation activeSection={activeSection} onNavigate={scrollToSection} />
          <main>
            <section id="hero">
              <Hero onNavigate={scrollToSection} />
            </section>
            <section id="resume">
              <Resume />
            </section>
            <section id="portfolio">
              <VideoPortfolio />
            </section>
            <section id="skills">
              <SkillsRadar />
            </section>
            <section id="contact">
              <Contact />
            </section>
          </main>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function AppContent() {
  const location = useLocation();
  
  return (
    <Routes location={location}>
      <Route path="/" element={<HomePage />} />
      <Route path="/admin" element={<VideoManager />} />
    </Routes>
  );
}

function App() {
  return (
    <HashRouter>
      <AppContent />
    </HashRouter>
  );
}

export default App;
