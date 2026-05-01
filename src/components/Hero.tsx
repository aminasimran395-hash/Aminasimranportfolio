import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Sparkles } from 'lucide-react';

const roles = ['Creative Designer', 'Digital Marketer', 'Web Developer'];

interface HeroProps {
  lightMode: boolean;
}

export default function Hero({ lightMode }: HeroProps) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[roleIndex];
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        if (text.length < currentRole.length) {
          setText(currentRole.slice(0, text.length + 1));
        } else {
          setTimeout(() => setIsDeleting(true), 1500);
        }
      } else {
        if (text.length > 0) {
          setText(text.slice(0, -1));
        } else {
          setIsDeleting(false);
          setRoleIndex((roleIndex + 1) % roles.length);
        }
      }
    }, isDeleting ? 50 : 100);
    return () => clearTimeout(timeout);
  }, [text, isDeleting, roleIndex]);

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated background blobs */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-20 left-10 w-72 h-72 rounded-full opacity-20 animate-blob blur-3xl"
          style={{ background: 'linear-gradient(135deg, #a855f7, #ec4899)' }}
        />
        <div
          className="absolute bottom-20 right-10 w-96 h-96 rounded-full opacity-15 animate-blob blur-3xl"
          style={{ background: 'linear-gradient(135deg, #06b6d4, #8b5cf6)', animationDelay: '2s' }}
        />
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full opacity-10 animate-blob blur-3xl"
          style={{ background: 'linear-gradient(135deg, #f97316, #eab308)', animationDelay: '4s' }}
        />
      </div>

      {/* Floating particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {Array.from({ length: 20 }, (_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 rounded-full bg-white/20"
            style={{
              left: `${(i * 5) % 100}%`,
              top: `${(i * 7) % 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.2, 0.6, 0.2],
            }}
            transition={{
              duration: 3 + (i % 4),
              repeat: Infinity,
              delay: (i % 3),
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        {/* Sparkle badge */}
        <motion.div
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <Sparkles size={16} className="text-yellow-400" />
          <span className="text-sm font-medium text-white/70">Welcome to my creative world</span>
        </motion.div>

        {/* Main heading */}
        <motion.h1
          className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6"
          style={{ fontFamily: 'Montserrat, sans-serif' }}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <span className={lightMode ? 'text-slate-800' : 'text-white'}>Hi, I'm </span>
          <span className="gradient-text">Simran</span>
        </motion.h1>

        {/* Typing effect */}
        <motion.div
          className="text-xl md:text-2xl lg:text-3xl font-medium mb-6"
          style={{ fontFamily: 'Outfit, sans-serif' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <span className={lightMode ? 'text-slate-600' : 'text-white/70'}>
            {text}
            <span className="animate-pulse text-purple-400">|</span>
          </span>
        </motion.div>

        {/* Tagline */}
        <motion.p
          className={`text-lg md:text-xl max-w-2xl mx-auto mb-10 ${
            lightMode ? 'text-slate-500' : 'text-white/50'
          }`}
          style={{ fontFamily: 'Outfit, sans-serif' }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
        >
          Crafting elegant digital experiences with creativity and purpose.
        </motion.p>

        {/* Buttons */}
        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
        >
          <a href="#portfolio" className="glow-btn glow-btn-primary">
            View Portfolio
          </a>
          <a href="#contact" className="glow-btn glow-btn-secondary">
            Contact Me
          </a>
        </motion.div>

        {/* Glassmorphism profile card */}
        <motion.div
          className="mt-16 inline-block glass rounded-2xl p-6 neon-border"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 1.1 }}
        >
          <div className="flex items-center gap-4">
            <div
              className="w-14 h-14 rounded-full flex items-center justify-center text-2xl font-bold text-white"
              style={{ background: 'linear-gradient(135deg, #a855f7, #ec4899)' }}
            >
              S
            </div>
            <div className="text-left">
              <p className={`font-semibold ${lightMode ? 'text-slate-800' : 'text-white'}`}>Simran</p>
              <p className={`text-sm ${lightMode ? 'text-slate-500' : 'text-white/50'}`}>ADM Student @ Zephyr Technologies</p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <ArrowDown size={24} className="text-white/30" />
      </motion.div>
    </section>
  );
}
