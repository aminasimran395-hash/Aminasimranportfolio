import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Image, Paintbrush, Globe, Megaphone, MessageCircle, Sparkles, PenTool } from 'lucide-react';

interface SkillsProps {
  lightMode: boolean;
}

const skills = [
  { name: 'Canva Designing', icon: Paintbrush, level: 90, color: '#a855f7', gradient: 'linear-gradient(90deg, #a855f7, #c084fc)' },
  { name: 'Photo Editing', icon: Image, level: 85, color: '#ec4899', gradient: 'linear-gradient(90deg, #ec4899, #f472b6)' },
  { name: 'Graphic Design', icon: PenTool, level: 80, color: '#3b82f6', gradient: 'linear-gradient(90deg, #3b82f6, #60a5fa)' },
  { name: 'Web Development', icon: Globe, level: 70, color: '#06b6d4', gradient: 'linear-gradient(90deg, #06b6d4, #22d3ee)' },
  { name: 'Digital Marketing', icon: Megaphone, level: 75, color: '#f97316', gradient: 'linear-gradient(90deg, #f97316, #fb923c)' },
  { name: 'Communication Skills', icon: MessageCircle, level: 85, color: '#eab308', gradient: 'linear-gradient(90deg, #eab308, #facc15)' },
  { name: 'Creativity & Visual Aesthetics', icon: Sparkles, level: 95, color: '#8b5cf6', gradient: 'linear-gradient(90deg, #8b5cf6, #a78bfa)' },
];

function SkillCard({ skill, index, inView, lightMode }: { skill: typeof skills[0]; index: number; inView: boolean; lightMode: boolean }) {
  return (
    <motion.div
      className="group glass rounded-2xl p-6 neon-border cursor-pointer"
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ scale: 1.03, y: -5 }}
      style={{
        transition: 'box-shadow 0.3s ease',
      }}
      onMouseEnter={e => {
        (e.currentTarget as HTMLElement).style.boxShadow = `0 0 30px ${skill.color}33`;
      }}
      onMouseLeave={e => {
        (e.currentTarget as HTMLElement).style.boxShadow = 'none';
      }}
    >
      <div className="flex items-center gap-4 mb-4">
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
          style={{ background: `${skill.color}20` }}
        >
          <skill.icon size={22} style={{ color: skill.color }} />
        </div>
        <div className="flex-1">
          <h3 className={`font-semibold text-sm ${lightMode ? 'text-slate-800' : 'text-white'}`}>
            {skill.name}
          </h3>
          <span className="text-xs" style={{ color: skill.color }}>{skill.level}%</span>
        </div>
      </div>

      <div className={`h-2 rounded-full overflow-hidden ${lightMode ? 'bg-slate-200' : 'bg-white/10'}`}>
        <motion.div
          className="h-full rounded-full"
          style={{ background: skill.gradient }}
          initial={{ width: 0 }}
          animate={inView ? { width: `${skill.level}%` } : { width: 0 }}
          transition={{ duration: 1.5, delay: 0.3 + index * 0.1, ease: 'easeOut' }}
        />
      </div>
    </motion.div>
  );
}

export default function Skills({ lightMode }: SkillsProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: '-100px' });

  return (
    <section id="skills" ref={sectionRef} className="relative py-24 px-6 overflow-hidden">
      <div className="absolute top-1/4 left-0 w-72 h-72 rounded-full opacity-10 blur-3xl pointer-events-none"
        style={{ background: 'linear-gradient(135deg, #06b6d4, #8b5cf6)' }}
      />
      <div className="absolute bottom-1/4 right-0 w-80 h-80 rounded-full opacity-10 blur-3xl pointer-events-none"
        style={{ background: 'linear-gradient(135deg, #f97316, #eab308)' }}
      />

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="section-title gradient-text-3">My Skills</h2>
          <p className="section-subtitle">Tools and talents I bring to every project</p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((skill, i) => (
            <SkillCard key={skill.name} skill={skill} index={i} inView={inView} lightMode={lightMode} />
          ))}
        </div>
      </div>
    </section>
  );
}
