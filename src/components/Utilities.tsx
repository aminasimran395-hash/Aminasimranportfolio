import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUp } from 'lucide-react';

/* ─── Cursor Glow ─── */
export function CursorGlow() {
  const [pos, setPos] = useState({ x: -100, y: -100 });

  useEffect(() => {
    const move = (e: MouseEvent) => setPos({ x: e.clientX, y: e.clientY });
    window.addEventListener('mousemove', move);
    return () => window.removeEventListener('mousemove', move);
  }, []);

  return (
    <div
      className="fixed pointer-events-none z-[9998] w-64 h-64 rounded-full opacity-15 blur-3xl transition-transform duration-75"
      style={{
        background: 'radial-gradient(circle, rgba(168,85,247,0.4), rgba(236,72,153,0.2), transparent)',
        left: pos.x - 128,
        top: pos.y - 128,
      }}
    />
  );
}

/* ─── Scroll Progress ─── */
export function ScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? (scrollTop / docHeight) * 100 : 0);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="fixed top-0 left-0 right-0 z-[100] h-1">
      <div
        className="h-full transition-all duration-150"
        style={{
          width: `${progress}%`,
          background: 'linear-gradient(90deg, #a855f7, #ec4899, #3b82f6)',
        }}
      />
    </div>
  );
}

/* ─── Back to Top ─── */
export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          className="fixed bottom-8 right-8 z-50 w-12 h-12 rounded-full glass flex items-center justify-center"
          style={{ boxShadow: '0 0 20px rgba(168, 85, 247, 0.3)' }}
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.5 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          <ArrowUp size={20} className="text-purple-400" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}

/* ─── Floating Social Icons ─── */
export function FloatingSocials() {
  const socials = [
    { icon: 'IG', color: '#ec4899', href: '#' },
    { icon: 'LI', color: '#3b82f6', href: '#' },
    { icon: 'TW', color: '#06b6d4', href: '#' },
  ];

  return (
    <div className="fixed left-6 top-1/2 -translate-y-1/2 z-40 hidden lg:flex flex-col gap-4">
      {socials.map((s, i) => (
        <motion.a
          key={s.icon}
          href={s.href}
          className="w-10 h-10 rounded-full glass flex items-center justify-center text-xs font-bold transition-all duration-300 hover:scale-110"
          style={{ color: s.color }}
          onMouseEnter={e => {
            (e.currentTarget as HTMLElement).style.boxShadow = `0 0 20px ${s.color}40`;
          }}
          onMouseLeave={e => {
            (e.currentTarget as HTMLElement).style.boxShadow = 'none';
          }}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1.5 + i * 0.1 }}
        >
          {s.icon}
        </motion.a>
      ))}
      <div className="w-px h-16 mx-auto bg-gradient-to-b from-purple-500/50 to-transparent" />
    </div>
  );
}

/* ─── Footer ─── */
interface FooterProps {
  lightMode: boolean;
}

export function Footer({ lightMode }: FooterProps) {
  return (
    <footer className="relative py-12 px-6 border-t border-white/5">
      <div className="max-w-6xl mx-auto text-center">
        <h3 className="text-2xl font-bold gradient-text mb-4" style={{ fontFamily: 'Montserrat, sans-serif' }}>
          Simran
        </h3>
        <p className={`text-sm mb-6 ${lightMode ? 'text-slate-500' : 'text-white/40'}`}>
          Crafting elegant digital experiences with creativity and purpose.
        </p>
        <div className="flex justify-center gap-6 mb-8">
          {['Home', 'About', 'Skills', 'Services', 'Portfolio', 'Contact'].map(link => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className={`text-sm transition-colors duration-300 ${
                lightMode ? 'text-slate-500 hover:text-slate-800' : 'text-white/40 hover:text-white/80'
              }`}
            >
              {link}
            </a>
          ))}
        </div>
        <div className="h-px w-32 mx-auto mb-6" style={{ background: 'linear-gradient(90deg, transparent, #a855f7, transparent)' }} />
        <p className={`text-xs ${lightMode ? 'text-slate-400' : 'text-white/30'}`}>
          &copy; {new Date().getFullYear()} Simran. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
