import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';

interface LoadingScreenProps {
  onComplete: () => void;
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setFadeOut(true);
          setTimeout(onComplete, 800);
          return 100;
        }
        return prev + 2;
      });
    }, 30);
    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!fadeOut && (
        <motion.div
          className="fixed inset-0 z-[9999] flex items-center justify-center overflow-hidden"
          style={{ background: '#0a0a0f' }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Animated gradient background */}
          <div className="absolute inset-0">
            <div
              className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full opacity-20 animate-blob"
              style={{ background: 'linear-gradient(135deg, #a855f7, #ec4899)' }}
            />
            <div
              className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full opacity-20 animate-blob"
              style={{ background: 'linear-gradient(135deg, #06b6d4, #8b5cf6)', animationDelay: '2s' }}
            />
            <div
              className="absolute top-1/2 left-1/2 w-64 h-64 rounded-full opacity-15 animate-blob"
              style={{ background: 'linear-gradient(135deg, #f97316, #eab308)', animationDelay: '4s' }}
            />
          </div>

          <div className="relative z-10 flex flex-col items-center gap-8">
            {/* Logo */}
            <motion.h1
              className="text-6xl md:text-8xl font-bold gradient-text"
              style={{ fontFamily: 'Montserrat, sans-serif' }}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: 'easeOut' }}
            >
              Simran
            </motion.h1>

            {/* Circular loader */}
            <div className="relative w-20 h-20">
              <svg className="w-20 h-20 animate-spin-slow" viewBox="0 0 80 80">
                <circle
                  cx="40"
                  cy="40"
                  r="36"
                  fill="none"
                  stroke="rgba(168, 85, 247, 0.15)"
                  strokeWidth="3"
                />
                <circle
                  cx="40"
                  cy="40"
                  r="36"
                  fill="none"
                  stroke="url(#loaderGradient)"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeDasharray={`${progress * 2.26} 226`}
                  transform="rotate(-90 40 40)"
                />
                <defs>
                  <linearGradient id="loaderGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#a855f7" />
                    <stop offset="50%" stopColor="#ec4899" />
                    <stop offset="100%" stopColor="#3b82f6" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-sm font-semibold text-white/70">{progress}%</span>
              </div>
            </div>

            {/* Loading text */}
            <motion.p
              className="text-lg text-white/50 tracking-widest"
              style={{ fontFamily: 'Outfit, sans-serif' }}
              initial={{ opacity: 0 }}
              animate={{ opacity: [0.3, 0.7, 0.3] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              Loading Creativity...
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
