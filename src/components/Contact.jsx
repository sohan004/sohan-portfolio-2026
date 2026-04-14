import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaEnvelope, FaGithub, FaLinkedinIn, FaMapMarkerAlt, FaPaperPlane, FaPhone } from 'react-icons/fa';
import { info } from '../data';

const SPRING = { type: 'spring', stiffness: 360, damping: 30 };
const EASE   = [0.22, 1, 0.36, 1];
const VP     = { once: true, margin: '-50px' };
const BASE   = { background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' };
const FOCUS  = { borderColor: 'rgba(108,99,255,0.5)', boxShadow: '0 0 0 3px rgba(108,99,255,0.1)' };
const BLUR   = { borderColor: 'rgba(255,255,255,0.08)', boxShadow: 'none' };

function Field({ label, name, value, onChange, type = 'text', placeholder, required, multiline }) {
  const Tag = multiline ? 'textarea' : 'input';
  return (
    <div>
      <label className="block text-[10px] text-white/32 mb-1.5 sm:mb-2 uppercase tracking-widest font-mono">{label}</label>
      <Tag
        type={!multiline ? type : undefined}
        name={name} value={value} onChange={onChange}
        placeholder={placeholder} required={required}
        rows={multiline ? 4 : undefined}
        className="w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-xl text-sm text-white placeholder-white/18 outline-none resize-none"
        style={{ ...BASE, transition: 'border-color 0.2s ease, box-shadow 0.2s ease' }}
        onFocus={(e) => Object.assign(e.target.style, FOCUS)}
        onBlur={(e)  => Object.assign(e.target.style, BLUR)}
      />
    </div>
  );
}

export default function Contact() {
  const [form, setForm]     = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState('idle');

  const handleChange = (e) => setForm((p) => ({ ...p, [e.target.name]: e.target.value }));
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    setStatus('sending');
    await new Promise((r) => setTimeout(r, 1600));
    setStatus('sent');
    setForm({ name: '', email: '', subject: '', message: '' });
    setTimeout(() => setStatus('idle'), 4500);
  };

  const contactItems = [
    { icon: <FaEnvelope />,     label: 'Email',    value: info.email,                               href: `mailto:${info.email}`, color: '#6c63ff' },
    { icon: <FaPhone />,        label: 'Phone',    value: info.phone,                               href: `tel:${info.phone}`,    color: '#00d4ff' },
    { icon: <FaGithub />,       label: 'GitHub',   value: 'github.com/sohan004',                    href: info.github,            color: '#a78bfa' },
    { icon: <FaLinkedinIn />,   label: 'LinkedIn', value: 'linkedin.com/in/aryan-sohan-155683278',  href: info.linkedin,          color: '#0ea5e9' },
    { icon: <FaMapMarkerAlt />, label: 'Location', value: info.location,                            href: null,                   color: '#f59e0b' },
  ];

  return (
    <section id="contact" className="py-14 sm:py-20 md:py-24 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-64 h-64 sm:w-96 sm:h-96 rounded-full pointer-events-none opacity-[0.07]"
        style={{ background: 'radial-gradient(circle,#6c63ff,transparent 70%)', filter: 'blur(100px)' }} />

      <div className="max-w-6xl mx-auto px-4 sm:px-6">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={VP}
          transition={{ duration: 0.55, ease: EASE }}
          className="text-center mb-10 sm:mb-14"
        >
          <span className="text-xs sm:text-sm font-mono text-purple-400 tracking-widest uppercase">Contact</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-2 sm:mt-3 mb-3 sm:mb-4">
            Let's <span className="gradient-text">Talk</span>
          </h2>
          <div className="w-14 sm:w-16 h-1 bg-linear-to-r from-purple-500 to-cyan-500 mx-auto rounded-full mb-3 sm:mb-5" />
          <p className="text-white/40 max-w-md mx-auto text-xs sm:text-sm">
            Open to new opportunities, collaborations, or just a good technical discussion.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">

          {/* Links */}
          <motion.div
            initial={{ opacity: 0, x: -28 }} whileInView={{ opacity: 1, x: 0 }} viewport={VP}
            transition={{ duration: 0.6, ease: EASE }}
            className="space-y-2.5 sm:space-y-3"
          >
            <div className="rounded-2xl p-4 sm:p-5 mb-1 sm:mb-2"
              style={{ background: 'rgba(108,99,255,0.06)', border: '1px solid rgba(108,99,255,0.16)' }}>
              <p className="text-white/62 text-xs sm:text-sm leading-relaxed">
                Currently{' '}
                <span className="text-yellow-400 font-medium">open to opportunities</span> —
                full-time roles, freelance engagements, or interesting technical problems worth solving together.
              </p>
            </div>

            {contactItems.map((item, i) => (
              item.href ? (
                <motion.a
                  key={item.label} href={item.href}
                  target={item.href.startsWith('mailto') || item.href.startsWith('tel') ? '_self' : '_blank'}
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, x: -18 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={VP}
                  transition={{ duration: 0.4, ease: EASE, delay: i * 0.07 }}
                  whileHover={{ x: 5, transition: SPRING }}
                  className="flex items-center gap-3 sm:gap-4 p-3 sm:p-4 rounded-xl group"
                  style={{
                    background: 'rgba(255,255,255,0.03)',
                    border: '1px solid rgba(255,255,255,0.06)',
                    transition: 'border-color 0.2s ease',
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.borderColor = `${item.color}28`; }}
                  onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)'; }}
                >
                  <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center shrink-0 text-xs sm:text-sm"
                    style={{ background: `${item.color}18`, color: item.color, border: `1px solid ${item.color}28` }}>
                    {item.icon}
                  </div>
                  <div className="min-w-0">
                    <div className="text-[9px] sm:text-[10px] text-white/30 mb-0.5 uppercase tracking-wide font-mono">{item.label}</div>
                    <div className="text-xs sm:text-sm text-white/60 group-hover:text-white truncate" style={{ transition: 'color 0.15s ease' }}>{item.value}</div>
                  </div>
                </motion.a>
              ) : (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: -18 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={VP}
                  transition={{ duration: 0.4, ease: EASE, delay: i * 0.07 }}
                  className="flex items-center gap-3 sm:gap-4 p-3 sm:p-4 rounded-xl"
                  style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}
                >
                  <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center shrink-0 text-xs sm:text-sm"
                    style={{ background: `${item.color}18`, color: item.color, border: `1px solid ${item.color}28` }}>
                    {item.icon}
                  </div>
                  <div>
                    <div className="text-[9px] sm:text-[10px] text-white/30 mb-0.5 uppercase tracking-wide font-mono">{item.label}</div>
                    <div className="text-xs sm:text-sm text-white/60">{item.value}</div>
                  </div>
                </motion.div>
              )
            ))}
          </motion.div>

          {/* Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 28 }} whileInView={{ opacity: 1, x: 0 }} viewport={VP}
            transition={{ duration: 0.6, ease: EASE }}
            className="rounded-2xl p-5 sm:p-7 space-y-4 sm:space-y-5"
            style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)' }}
          >
            <h3 className="text-base sm:text-lg font-semibold text-white">Send a Message</h3>
            <div className="grid sm:grid-cols-2 gap-3 sm:gap-4">
              <Field label="Name"  name="name"  value={form.name}  onChange={handleChange} placeholder="Your name"       required />
              <Field label="Email" name="email" value={form.email} onChange={handleChange} placeholder="your@email.com" required type="email" />
            </div>
            <Field label="Subject" name="subject" value={form.subject} onChange={handleChange} placeholder="What's this about?" />
            <Field label="Message" name="message" value={form.message} onChange={handleChange}
              placeholder="Tell me about the opportunity..." required multiline />

            <motion.button
              type="submit" disabled={status !== 'idle'}
              whileHover={status === 'idle' ? { scale: 1.02, y: -1, transition: SPRING } : {}}
              whileTap={status === 'idle' ? { scale: 0.97, transition: SPRING } : {}}
              className="w-full py-3 sm:py-3.5 rounded-xl font-semibold text-sm text-white flex items-center justify-center gap-2"
              style={{
                transition: 'opacity 0.2s ease',
                ...(status === 'sent'
                  ? { background: 'linear-gradient(135deg,#10b981,#34d399)', cursor: 'default' }
                  : { background: 'linear-gradient(135deg,#6c63ff,#00d4ff)', boxShadow: '0 6px 24px rgba(108,99,255,0.28)',
                      opacity: status === 'sending' ? 0.72 : 1, cursor: status === 'sending' ? 'wait' : 'pointer' })
              }}
            >
              {status === 'sending' && <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />}
              {status === 'sending' && 'Sending...'}
              {status === 'sent'    && '✓ Message Sent!'}
              {status === 'idle'    && <><FaPaperPlane size={12} /> Send Message</>}
            </motion.button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
