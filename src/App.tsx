import { useState, useCallback } from 'react';
import LoadingScreen from './components/LoadingScreen';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import Contact from './components/Contact';
import { CursorGlow, ScrollProgress, BackToTop, FloatingSocials, Footer } from './components/Utilities';

function App() {
  const [loading, setLoading] = useState(true);
  const [lightMode, setLightMode] = useState(false);

  const handleLoadComplete = useCallback(() => {
    setLoading(false);
  }, []);

  const toggleTheme = useCallback(() => {
    setLightMode(prev => {
      document.body.classList.toggle('light-mode', !prev);
      return !prev;
    });
  }, []);

  return (
    <div className={lightMode ? 'bg-slate-50' : 'bg-[#0a0a0f]'}>
      {loading && <LoadingScreen onComplete={handleLoadComplete} />}

      {!loading && (
        <>
          <CursorGlow />
          <ScrollProgress />
          <Navbar lightMode={lightMode} toggleTheme={toggleTheme} />
          <FloatingSocials />

          <main>
            <Hero lightMode={lightMode} />
            <About lightMode={lightMode} />
            <Skills lightMode={lightMode} />
            <Services lightMode={lightMode} />
            <Portfolio lightMode={lightMode} />
            <Contact lightMode={lightMode} />
          </main>

          <Footer lightMode={lightMode} />
          <BackToTop />
        </>
      )}
    </div>
  );
}

export default App;
