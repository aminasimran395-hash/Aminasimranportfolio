import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Palette, Megaphone, Code, Heart, Eye, Lightbulb } from 'lucide-react';

interface AboutProps {
  lightMode: boolean;
}

function AnimatedCounter({ target, label }: { target: number; label: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    const duration = 2000;
    const steps = 60;
    const increment = target / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);
    return () => clearInterval(timer);
  }, [inView, target]);

  return (
    <div ref={ref} className="text-center">
      <div className="text-3xl md:text-4xl font-bold gradient-text" style={{ fontFamily: 'Montserrat, sans-serif' }}>
        {count}+
      </div>
      <div className="text-sm text-white/50 mt-1">{label}</div>
    </div>
  );
}

const traits = [
  { icon: Heart, label: 'Passionate', color: '#ec4899' },
  { icon: Lightbulb, label: 'Creative', color: '#eab308' },
  { icon: Eye, label: 'Detail-oriented', color: '#06b6d4' },
  { icon: Palette, label: 'Aesthetic-focused', color: '#a855f7' },
];

const studies = [
  { icon: Palette, label: 'Graphic Designing', color: '#a855f7' },
  { icon: Megaphone, label: 'Digital Marketing', color: '#ec4899' },
  { icon: Code, label: 'Web Development', color: '#3b82f6' },
];

export default function About({ lightMode }: AboutProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: '-100px' });

  return (
    <section id="about" ref={sectionRef} className="relative py-24 px-6 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-10 blur-3xl pointer-events-none"
        style={{ background: 'linear-gradient(135deg, #a855f7, #ec4899)' }}
      />
      <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full opacity-10 blur-3xl pointer-events-none"
        style={{ background: 'linear-gradient(135deg, #06b6d4, #8b5cf6)' }}
      />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="section-title gradient-text">About Me</h2>
          <p className="section-subtitle">Get to know the creative mind behind the work</p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left - Visual card */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="glass rounded-3xl p-8 neon-border">
              <div className="w-full aspect-square max-w-sm mx-auto rounded-2xl overflow-hidden relative"
                style={{ background: 'linear-gradient(135deg, #a855f7, #ec4899, #3b82f6)' }}
              >
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-8xl font-bold text-white/20" style={{ fontFamily: 'Montserrat, sans-serif' }}>S</span>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/60 to-transparent">
                  <p className="text-white font-semibold text-lg">Simran</p>
                  <p className="text-white/70 text-sm">ADM Student</p>
                </div>
              </div>
            </div>

            {/* Floating icons */}
            <motion.div
              className="absolute -top-4 -right-4 w-12 h-12 rounded-full glass flex items-center justify-center animate-float"
              style={{ boxShadow: '0 0 20px rgba(168, 85, 247, 0.3)' }}
            >
              <Palette size={20} className="text-purple-400" />
            </motion.div>
            <motion.div
              className="absolute -bottom-4 -left-4 w-12 h-12 rounded-full glass flex items-center justify-center animate-float-slow"
              style={{ boxShadow: '0 0 20px rgba(6, 182, 212, 0.3)', animationDelay: '1s' }}
            >
              <Code size={20} className="text-cyan-400" />
            </motion.div>
          </motion.div>

          {/* Right - Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <h3 className={`text-2xl font-bold mb-4 ${lightMode ? 'text-slate-800' : 'text-white'}`}
              style={{ fontFamily: 'Montserrat, sans-serif' }}>
              A Modern Digital Creator
            </h3>
            <p className={`mb-6 leading-relaxed ${lightMode ? 'text-slate-600' : 'text-white/60'}`}>
              I'm Simran, an aspiring creative professional currently pursuing an ADM (Advanced Digital Media)
              course at Zephyr Technologies and Solutions. I believe in the power of design to transform ideas
              into impactful visual stories. Every pixel, every color, every layout choice matters.
            </p>
            <p className={`mb-8 leading-relaxed ${lightMode ? 'text-slate-600' : 'text-white/60'}`}>
              With a keen eye for aesthetics and a passion for digital innovation, I strive to create
              experiences that are not just beautiful but meaningful. My journey in the digital world has
              just begun, and I'm excited to keep learning, growing, and creating.
            </p>

            {/* Traits */}
            <div className="grid grid-cols-2 gap-3 mb-8">
              {traits.map((trait, i) => (
                <motion.div
                  key={trait.label}
                  className="flex items-center gap-3 p-3 rounded-xl glass"
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.5 + i * 0.1 }}
                >
                  <trait.icon size={18} style={{ color: trait.color }} />
                  <span className={`text-sm font-medium ${lightMode ? 'text-slate-700' : 'text-white/80'}`}>
                    {trait.label}
                  </span>
                </motion.div>
              ))}
            </div>

            {/* Currently studying */}
            <div>
              <h4 className={`text-sm font-semibold uppercase tracking-wider mb-3 ${lightMode ? 'text-slate-500' : 'text-white/40'}`}>
                Currently Studying
              </h4>
              <div className="flex flex-wrap gap-3">
                {studies.map((study, i) => (
                  <motion.div
                    key={study.label}
                    className="flex items-center gap-2 px-4 py-2 rounded-full glass"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={inView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 0.5, delay: 0.7 + i * 0.1 }}
                  >
                    <study.icon size={14} style={{ color: study.color }} />
                    <span className={`text-sm ${lightMode ? 'text-slate-600' : 'text-white/70'}`}>{study.label}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Stats */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <div className="glass rounded-2xl p-6 text-center neon-border">
            <AnimatedCounter target={15} label="Projects Completed" />
          </div>
          <div className="glass rounded-2xl p-6 text-center neon-border">
            <AnimatedCounter target={3} label="Skills Mastered" />
          </div>
          <div className="glass rounded-2xl p-6 text-center neon-border">
            <AnimatedCounter target={10} label="Happy Clients" />
          </div>
          <div className="glass rounded-2xl p-6 text-center neon-border">
            <AnimatedCounter target={50} label="Designs Created" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
