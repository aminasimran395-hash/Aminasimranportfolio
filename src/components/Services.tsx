import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Smartphone, Globe, Palette, Megaphone, Scissors, Briefcase } from 'lucide-react';

interface ServicesProps {
  lightMode: boolean;
}

const services = [
  {
    icon: Smartphone,
    title: 'Social Media Post Design',
    description: 'Eye-catching social media graphics that boost engagement and brand visibility across all platforms.',
    gradient: 'linear-gradient(135deg, #a855f7, #ec4899)',
    color: '#a855f7',
  },
  {
    icon: Globe,
    title: 'Website Design',
    description: 'Modern, responsive websites that deliver exceptional user experiences and drive conversions.',
    gradient: 'linear-gradient(135deg, #3b82f6, #06b6d4)',
    color: '#3b82f6',
  },
  {
    icon: Palette,
    title: 'Branding & Visual Content',
    description: 'Cohesive brand identities with logos, color palettes, and visual systems that tell your story.',
    gradient: 'linear-gradient(135deg, #ec4899, #f97316)',
    color: '#ec4899',
  },
  {
    icon: Megaphone,
    title: 'Digital Marketing Support',
    description: 'Strategic digital marketing assistance to amplify your online presence and reach your audience.',
    gradient: 'linear-gradient(135deg, #f97316, #eab308)',
    color: '#f97316',
  },
  {
    icon: Scissors,
    title: 'Creative Editing',
    description: 'Professional photo and content editing that transforms raw materials into polished masterpieces.',
    gradient: 'linear-gradient(135deg, #06b6d4, #8b5cf6)',
    color: '#06b6d4',
  },
  {
    icon: Briefcase,
    title: 'Portfolio Design',
    description: 'Stunning portfolio websites and presentations that showcase your work in the best light.',
    gradient: 'linear-gradient(135deg, #8b5cf6, #a855f7)',
    color: '#8b5cf6',
  },
];

export default function Services({ lightMode }: ServicesProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: '-100px' });

  return (
    <section id="services" ref={sectionRef} className="relative py-24 px-6 overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full opacity-5 blur-3xl pointer-events-none"
        style={{ background: 'linear-gradient(135deg, #a855f7, #ec4899, #3b82f6)' }}
      />

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="section-title gradient-text-2">My Services</h2>
          <p className="section-subtitle">What I can do for you</p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              className="group glass rounded-2xl p-8 relative overflow-hidden cursor-pointer"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ scale: 1.02, y: -5 }}
            >
              {/* Gradient overlay on hover */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ background: `${service.color}08` }}
              />

              {/* Icon */}
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5 transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg"
                style={{ background: `${service.color}15`, boxShadow: `0 0 0px ${service.color}00`, transition: 'all 0.3s ease' }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLElement).style.boxShadow = `0 0 25px ${service.color}40`;
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLElement).style.boxShadow = `0 0 0px ${service.color}00`;
                }}
              >
                <service.icon size={26} style={{ color: service.color }} />
              </div>

              <h3 className={`text-lg font-bold mb-3 relative z-10 ${lightMode ? 'text-slate-800' : 'text-white'}`}>
                {service.title}
              </h3>
              <p className={`text-sm leading-relaxed relative z-10 ${lightMode ? 'text-slate-500' : 'text-white/50'}`}>
                {service.description}
              </p>

              {/* Bottom gradient line */}
              <div className="absolute bottom-0 left-0 right-0 h-1 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ background: service.gradient }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
