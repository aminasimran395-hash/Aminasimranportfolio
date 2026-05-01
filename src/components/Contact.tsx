import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Phone, Mail, MapPin, Send, Instagram, Linkedin, Twitter } from 'lucide-react';

interface ContactProps {
  lightMode: boolean;
}

export default function Contact({ lightMode }: ContactProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: '-100px' });
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 3000);
    setFormState({ name: '', email: '', message: '' });
  };

  const contactInfo = [
    { icon: Phone, label: '8073209285', href: 'tel:8073209285', color: '#a855f7' },
    { icon: Mail, label: 'aminasimran395@gmail.com', href: 'mailto:aminasimran395@gmail.com', color: '#ec4899' },
    { icon: MapPin, label: 'India', href: '#', color: '#3b82f6' },
  ];

  const socials = [
    { icon: Instagram, label: 'Instagram', color: '#ec4899', href: '#' },
    { icon: Linkedin, label: 'LinkedIn', color: '#3b82f6', href: '#' },
    { icon: Twitter, label: 'Twitter', color: '#06b6d4', href: '#' },
  ];

  return (
    <section id="contact" ref={sectionRef} className="relative py-24 px-6 overflow-hidden">
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full opacity-5 blur-3xl pointer-events-none"
        style={{ background: 'linear-gradient(135deg, #a855f7, #ec4899, #3b82f6)' }}
      />

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="section-title gradient-text">Get In Touch</h2>
          <p className="section-subtitle">Let's create something amazing together</p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <form onSubmit={handleSubmit} className="glass rounded-3xl p-8 neon-border">
              <h3 className={`text-xl font-bold mb-6 ${lightMode ? 'text-slate-800' : 'text-white'}`}
                style={{ fontFamily: 'Montserrat, sans-serif' }}>
                Send a Message
              </h3>

              <div className="space-y-5">
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Your Name"
                    value={formState.name}
                    onChange={e => setFormState({ ...formState, name: e.target.value })}
                    className="glass-input"
                    required
                  />
                </div>

                <div className="relative">
                  <input
                    type="email"
                    placeholder="Your Email"
                    value={formState.email}
                    onChange={e => setFormState({ ...formState, email: e.target.value })}
                    className="glass-input"
                    required
                  />
                </div>

                <div className="relative">
                  <textarea
                    placeholder="Your Message"
                    value={formState.message}
                    onChange={e => setFormState({ ...formState, message: e.target.value })}
                    className="glass-input min-h-[140px] resize-none"
                    required
                  />
                </div>

                <motion.button
                  type="submit"
                  className="glow-btn glow-btn-primary w-full flex items-center justify-center gap-2"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {sent ? (
                    <span>Message Sent!</span>
                  ) : (
                    <>
                      <Send size={16} />
                      <span>Send Message</span>
                    </>
                  )}
                </motion.button>
              </div>
            </form>
          </motion.div>

          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col gap-6"
          >
            {/* Contact details */}
            <div className="glass rounded-3xl p-8 neon-border">
              <h3 className={`text-xl font-bold mb-6 ${lightMode ? 'text-slate-800' : 'text-white'}`}
                style={{ fontFamily: 'Montserrat, sans-serif' }}>
                Contact Info
              </h3>

              <div className="space-y-5">
                {contactInfo.map((info, i) => (
                  <motion.a
                    key={info.label}
                    href={info.href}
                    className="flex items-center gap-4 p-3 rounded-xl hover:bg-white/5 transition-colors group"
                    initial={{ opacity: 0, x: 20 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.5 + i * 0.1 }}
                  >
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300 group-hover:scale-110"
                      style={{ background: `${info.color}15` }}
                    >
                      <info.icon size={20} style={{ color: info.color }} />
                    </div>
                    <div>
                      <p className={`text-sm ${lightMode ? 'text-slate-500' : 'text-white/40'}`}>{info.icon.displayName}</p>
                      <p className={`font-medium ${lightMode ? 'text-slate-700' : 'text-white/80'}`}>{info.label}</p>
                    </div>
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Social links */}
            <div className="glass rounded-3xl p-8 neon-border">
              <h3 className={`text-xl font-bold mb-6 ${lightMode ? 'text-slate-800' : 'text-white'}`}
                style={{ fontFamily: 'Montserrat, sans-serif' }}>
                Follow Me
              </h3>

              <div className="flex gap-4">
                {socials.map((social, i) => (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    className="w-14 h-14 rounded-2xl glass flex items-center justify-center transition-all duration-300 hover:scale-110"
                    style={{ boxShadow: '0 0 0px transparent' }}
                    onMouseEnter={e => {
                      (e.currentTarget as HTMLElement).style.boxShadow = `0 0 25px ${social.color}40`;
                    }}
                    onMouseLeave={e => {
                      (e.currentTarget as HTMLElement).style.boxShadow = '0 0 0px transparent';
                    }}
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={inView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 0.5, delay: 0.7 + i * 0.1 }}
                  >
                    <social.icon size={22} style={{ color: social.color }} />
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Map placeholder */}
            <div className="glass rounded-3xl overflow-hidden neon-border h-48">
              <div className="w-full h-full flex items-center justify-center"
                style={{ background: 'linear-gradient(135deg, #0f172a, #1e293b)' }}
              >
                <div className="text-center">
                  <MapPin size={32} className="text-purple-400 mx-auto mb-2" />
                  <p className="text-white/40 text-sm">India</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
