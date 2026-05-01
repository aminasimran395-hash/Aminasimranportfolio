import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { X, ExternalLink } from 'lucide-react';

interface PortfolioProps {
  lightMode: boolean;
}

const categories = ['All', 'Canva Designs', 'Social Media', 'Posters', 'UI Concepts', 'Branding'];

const portfolioItems = [
  {
    title: 'Brand Identity Suite',
    category: 'Branding',
    description: 'Complete brand identity design including logo, color palette, and typography system.',
    gradient: 'linear-gradient(135deg, #a855f7, #ec4899)',
    icon: 'B',
  },
  {
    title: 'Social Media Campaign',
    category: 'Social Media',
    description: 'Engaging social media post series for a lifestyle brand launch.',
    gradient: 'linear-gradient(135deg, #ec4899, #f97316)',
    icon: 'S',
  },
  {
    title: 'Event Poster Design',
    category: 'Posters',
    description: 'Vibrant event poster with modern typography and dynamic composition.',
    gradient: 'linear-gradient(135deg, #3b82f6, #06b6d4)',
    icon: 'E',
  },
  {
    title: 'Canva Presentation',
    category: 'Canva Designs',
    description: 'Professional presentation template designed in Canva for corporate clients.',
    gradient: 'linear-gradient(135deg, #06b6d4, #8b5cf6)',
    icon: 'C',
  },
  {
    title: 'Dashboard UI Concept',
    category: 'UI Concepts',
    description: 'Clean and modern dashboard interface design with data visualization.',
    gradient: 'linear-gradient(135deg, #f97316, #eab308)',
    icon: 'D',
  },
  {
    title: 'Instagram Story Pack',
    category: 'Social Media',
    description: 'Animated Instagram story templates for fashion and lifestyle brands.',
    gradient: 'linear-gradient(135deg, #8b5cf6, #a855f7)',
    icon: 'I',
  },
  {
    title: 'Festival Poster',
    category: 'Posters',
    description: 'Colorful festival celebration poster with cultural motifs.',
    gradient: 'linear-gradient(135deg, #eab308, #f97316)',
    icon: 'F',
  },
  {
    title: 'Brand Style Guide',
    category: 'Branding',
    description: 'Comprehensive brand style guide with usage guidelines and assets.',
    gradient: 'linear-gradient(135deg, #ec4899, #8b5cf6)',
    icon: 'G',
  },
  {
    title: 'Mobile App UI',
    category: 'UI Concepts',
    description: 'Mobile application interface design with smooth user flow.',
    gradient: 'linear-gradient(135deg, #a855f7, #3b82f6)',
    icon: 'M',
  },
];

export default function Portfolio({ lightMode }: PortfolioProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: '-100px' });
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedItem, setSelectedItem] = useState<typeof portfolioItems[0] | null>(null);

  const filtered = activeFilter === 'All'
    ? portfolioItems
    : portfolioItems.filter(item => item.category === activeFilter);

  return (
    <section id="portfolio" ref={sectionRef} className="relative py-24 px-6 overflow-hidden">
      <div className="absolute top-1/3 right-0 w-80 h-80 rounded-full opacity-10 blur-3xl pointer-events-none"
        style={{ background: 'linear-gradient(135deg, #ec4899, #f97316)' }}
      />

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="section-title gradient-text">My Portfolio</h2>
          <p className="section-subtitle">A showcase of my creative work and designs</p>
        </motion.div>

        {/* Category filters */}
        <motion.div
          className="flex flex-wrap justify-center gap-3 mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeFilter === cat
                  ? 'text-white'
                  : lightMode
                  ? 'text-slate-600 bg-white/60 hover:bg-white/80'
                  : 'text-white/60 glass hover:text-white'
              }`}
              style={activeFilter === cat ? { background: 'linear-gradient(135deg, #a855f7, #ec4899)' } : {}}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Gallery grid */}
        <motion.div
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
          layout
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((item, i) => (
              <motion.div
                key={item.title}
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="group cursor-pointer"
                onClick={() => setSelectedItem(item)}
              >
                <div className="glass rounded-2xl overflow-hidden neon-border">
                  {/* Image placeholder with gradient */}
                  <div
                    className="aspect-[4/3] relative overflow-hidden"
                    style={{ background: item.gradient }}
                  >
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-6xl font-bold text-white/20" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                        {item.icon}
                      </span>
                    </div>

                    {/* Hover overlay */}
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-500 flex items-center justify-center">
                      <motion.div
                        className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex gap-3"
                      >
                        <div className="w-10 h-10 rounded-full glass flex items-center justify-center">
                          <ExternalLink size={16} className="text-white" />
                        </div>
                      </motion.div>
                    </div>
                  </div>

                  <div className="p-5">
                    <span className="text-xs font-medium px-3 py-1 rounded-full"
                      style={{ background: `${item.gradient.includes('#a855f7') ? '#a855f720' : item.gradient.includes('#ec4899') ? '#ec489920' : '#3b82f620'}`, color: item.gradient.match(/#[0-9a-f]{6}/)?.[0] || '#a855f7' }}>
                      {item.category}
                    </span>
                    <h3 className={`font-semibold mt-3 ${lightMode ? 'text-slate-800' : 'text-white'}`}>
                      {item.title}
                    </h3>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={() => setSelectedItem(null)} />
            <motion.div
              className="relative glass-strong rounded-3xl p-8 max-w-lg w-full neon-border"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            >
              <button
                onClick={() => setSelectedItem(null)}
                className="absolute top-4 right-4 w-8 h-8 rounded-full glass flex items-center justify-center hover:bg-white/10 transition-colors"
              >
                <X size={16} className="text-white/70" />
              </button>

              <div
                className="aspect-video rounded-2xl mb-6 flex items-center justify-center"
                style={{ background: selectedItem.gradient }}
              >
                <span className="text-8xl font-bold text-white/20" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                  {selectedItem.icon}
                </span>
              </div>

              <span className="text-xs font-medium px-3 py-1 rounded-full"
                style={{ background: 'rgba(168, 85, 247, 0.15)', color: '#a855f7' }}>
                {selectedItem.category}
              </span>
              <h3 className="text-xl font-bold mt-3 text-white">{selectedItem.title}</h3>
              <p className="text-white/50 mt-2 text-sm">{selectedItem.description}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
