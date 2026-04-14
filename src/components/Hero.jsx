import { useState, useEffect } from 'react';
import { Link } from 'react-scroll';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedinIn, FaEnvelope, FaArrowDown, FaMapMarkerAlt } from 'react-icons/fa';
import { info } from '../data';

const SPRING = { type: 'spring', stiffness: 360, damping: 30 };
const EASE   = [0.22, 1, 0.36, 1];

const fadeUp = (delay = 0) => ({
  initial:    { opacity: 0, y: 22 },
  animate:    { opacity: 1, y: 0  },
  transition: { duration: 0.6, ease: EASE, delay },
});

const fadeRight = (delay = 0) => ({
  initial:    { opacity: 0, x: 36 },
  animate:    { opacity: 1, x: 0  },
  transition: { duration: 0.7, ease: EASE, delay },
});

function TypewriterText({ words }) {
  const [idx, setIdx] = useState(0);
  const [text, setText] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[idx];
    let t;
    if (!deleting && text.length < word.length)
      t = setTimeout(() => setText(word.slice(0, text.length + 1)), 72);
    else if (!deleting && text.length === word.length)
      t = setTimeout(() => setDeleting(true), 2200);
    else if (deleting && text.length > 0)
      t = setTimeout(() => setText(text.slice(0, -1)), 36);
    else { setDeleting(false); setIdx((p) => (p + 1) % words.length); }
    return () => clearTimeout(t);
  }, [text, deleting, idx, words]);

  return <>{text}<span className="text-purple-400">|</span></>;
}

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">

      {/* Background blobs */}
      <div className="absolute top-1/4 -left-20 w-80 h-80 sm:w-125 sm:h-125 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(108,99,255,0.32) 0%, transparent 65%)', filter: 'blur(70px)' }} />
      <div className="absolute bottom-1/4 -right-20 w-72 h-72 sm:w-112.5 sm:h-112.5 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(0,212,255,0.2) 0%, transparent 65%)', filter: 'blur(70px)' }} />
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{ backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.9) 1px, transparent 1px)', backgroundSize: '40px 40px' }} />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 flex flex-col lg:flex-row items-center gap-8 sm:gap-12 lg:gap-16 pt-24 sm:pt-28 pb-14 sm:pb-16">

        {/* LEFT */}
        <div className="flex-1 text-center lg:text-left w-full">

          {/* Status badge */}
          <motion.div {...fadeUp(0.05)}
            className="inline-flex items-center gap-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full glass text-xs sm:text-sm text-white/55 mb-5 sm:mb-7 border border-white/10">
            <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-yellow-400 inline-block" />
            {info.availableText}
            <span className="text-white/20">·</span>
            <FaMapMarkerAlt size={10} className="text-white/35" />
            <span className="text-white/35 text-xs">{info.location}</span>
          </motion.div>

          {/* Name */}
          <motion.h1 {...fadeUp(0.15)}
            className="text-4xl sm:text-5xl lg:text-7xl font-extrabold leading-[1.08] mb-3 sm:mb-4 tracking-tight">
            I'm <span className="gradient-text">{info.name}</span>
          </motion.h1>

          {/* Role */}
          <motion.div {...fadeUp(0.25)}
            className="text-lg sm:text-2xl lg:text-3xl font-semibold text-white/60 mb-4 sm:mb-6 h-8 sm:h-10">
            <TypewriterText words={['Software Engineer', 'Backend Architect', 'Microservices Expert', 'Systems Builder']} />
          </motion.div>

          {/* Bio */}
          <motion.p {...fadeUp(0.32)}
            className="text-sm sm:text-base text-white/42 max-w-lg mx-auto lg:mx-0 mb-7 sm:mb-10 leading-relaxed">
            Building distributed systems that handle real load —
            microservices, event-driven architecture, and high-performance
            backends that hold up in production.
          </motion.p>

          {/* CTA */}
          <motion.div {...fadeUp(0.4)}
            className="flex flex-row items-center justify-center lg:justify-start gap-3 mb-8 sm:mb-12 flex-wrap">
            <Link to="projects" smooth duration={600} offset={-80}>
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }} whileTap={{ scale: 0.96 }} transition={SPRING}
                className="px-6 sm:px-8 py-3 sm:py-3.5 rounded-full font-semibold text-sm text-white"
                style={{ background: 'linear-gradient(135deg,#6c63ff,#00d4ff)', boxShadow: '0 6px 28px rgba(108,99,255,0.35)' }}
              >
                View Projects
              </motion.button>
            </Link>
            <Link to="experience" smooth duration={600} offset={-80}>
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }} whileTap={{ scale: 0.96 }} transition={SPRING}
                className="px-6 sm:px-8 py-3 sm:py-3.5 rounded-full font-semibold text-sm text-white/75 hover:text-white glass border border-white/10"
                style={{ transition: 'color 0.2s ease, border-color 0.2s ease' }}
                onMouseEnter={(e) => e.currentTarget.style.borderColor = 'rgba(108,99,255,0.4)'}
                onMouseLeave={(e) => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'}
              >
                My Experience
              </motion.button>
            </Link>
          </motion.div>

          {/* Socials */}
          <motion.div {...fadeUp(0.48)} className="flex items-center justify-center lg:justify-start gap-2.5 sm:gap-3 flex-wrap">
            {[
              { icon: <FaGithub size={16} />,     href: info.github,            label: 'GitHub'   },
              { icon: <FaLinkedinIn size={16} />,  href: info.linkedin,          label: 'LinkedIn' },
              { icon: <FaEnvelope size={16} />,    href: `mailto:${info.email}`, label: 'Email'    },
            ].map((s) => (
              <motion.a
                key={s.label} href={s.href}
                target={s.href.startsWith('mailto') ? '_self' : '_blank'} rel="noopener noreferrer"
                whileHover={{ scale: 1.15, y: -2 }} whileTap={{ scale: 0.92 }} transition={SPRING}
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-full glass flex items-center justify-center text-white/45 hover:text-white border border-white/8"
                style={{ transition: 'color 0.2s ease, border-color 0.2s ease' }}
                onMouseEnter={(e) => e.currentTarget.style.borderColor = 'rgba(108,99,255,0.45)'}
                onMouseLeave={(e) => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'}
                aria-label={s.label}
              >
                {s.icon}
              </motion.a>
            ))}
            <div className="w-8 h-px bg-linear-to-r from-white/15 to-transparent ml-1" />
            <span className="text-xs text-white/22 font-mono">{info.phone}</span>
          </motion.div>
        </div>

        {/* RIGHT — card */}
        <motion.div {...fadeRight(0.3)} className="shrink-0 w-full max-w-xs sm:w-80 sm:max-w-none">
          <div className="relative">
            {/* Rotating rings — clipped by parent overflow-hidden on section */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
              className="absolute pointer-events-none hidden sm:block"
              style={{ inset: '-10px', borderRadius: '32px', border: '1.5px dashed rgba(108,99,255,0.25)' }}
            />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
              className="absolute pointer-events-none hidden sm:block"
              style={{ inset: '-18px', borderRadius: '38px', border: '1px dashed rgba(0,212,255,0.12)' }}
            />

            <motion.div
              whileHover={{ y: -5 }} transition={SPRING}
              className="relative rounded-2xl sm:rounded-3xl p-5 sm:p-7 overflow-hidden"
              style={{ background: 'linear-gradient(145deg,#131320,#0e0e1a)', border: '1px solid rgba(108,99,255,0.22)' }}
            >
              {/* Avatar row */}
              <div className="flex items-center gap-3 sm:gap-4 mb-4 sm:mb-6">
                <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-xl sm:rounded-2xl flex items-center justify-center text-2xl sm:text-3xl shrink-0"
                  style={{ background: 'linear-gradient(135deg,rgba(108,99,255,0.25),rgba(0,212,255,0.15))', border: '1px solid rgba(108,99,255,0.3)' }}>
                  👨‍💻
                </div>
                <div>
                  <div className="font-bold text-white text-base sm:text-lg leading-tight">{info.name}</div>
                  <div className="text-xs sm:text-sm text-purple-400 font-medium">{info.title}</div>
                  <div className="text-xs text-white/32 mt-0.5">{info.location}</div>
                </div>
              </div>

              {/* Metrics grid */}
              <div className="grid grid-cols-2 gap-2 sm:gap-3 mb-4 sm:mb-5">
                {[
                  { label: 'p95 Latency',   before: '4s',   after: '140ms', color: '#10b981' },
                  { label: 'DB Queries',    before: '200+', after: '1',     color: '#6c63ff' },
                  { label: 'Dup. Payments', before: '23',   after: '0',     color: '#00d4ff' },
                  { label: 'Test Coverage', before: '—',    after: '~80%',  color: '#a855f7' },
                ].map((m) => (
                  <div key={m.label} className="rounded-xl px-2.5 py-2 sm:px-3 sm:py-2.5"
                    style={{ background: `${m.color}0f`, border: `1px solid ${m.color}22` }}>
                    <div className="text-[9px] sm:text-[10px] text-white/32 mb-1 font-mono">{m.label}</div>
                    <div className="flex items-center gap-1">
                      <span className="text-[10px] sm:text-xs text-white/28 line-through font-mono">{m.before}</span>
                      <span className="text-[10px] sm:text-xs" style={{ color: m.color }}>→</span>
                      <span className="text-xs sm:text-sm font-bold" style={{ color: m.color }}>{m.after}</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Tech pills */}
              <div className="flex flex-wrap gap-1 sm:gap-1.5">
                {['NestJS', 'RabbitMQ', 'Redis', 'Elasticsearch', 'WebRTC', 'Docker'].map((t) => (
                  <span key={t} className="text-[9px] sm:text-[10px] px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-md font-mono"
                    style={{ background: 'rgba(108,99,255,0.12)', color: '#a78bfa', border: '1px solid rgba(108,99,255,0.22)' }}>
                    {t}
                  </span>
                ))}
              </div>

              <div className="absolute inset-0 rounded-2xl sm:rounded-3xl pointer-events-none"
                style={{ background: 'radial-gradient(ellipse at 50% 0%, rgba(108,99,255,0.08) 0%, transparent 60%)' }} />
            </motion.div>
          </div>

          {/* Badges */}
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5, delay: 0.55 }}
            className="flex justify-between mt-3 px-1"
          >
            <div className="glass rounded-xl px-2.5 py-1.5 sm:px-3 sm:py-2 border border-white/10 text-[10px] sm:text-xs text-white/55 font-mono flex items-center gap-1.5">
              <span className="text-green-400">●</span> 10+ Microservices
            </div>
            <div className="glass rounded-xl px-2.5 py-1.5 sm:px-3 sm:py-2 border border-white/10 text-[10px] sm:text-xs text-white/55 font-mono flex items-center gap-1.5">
              <span className="text-cyan-400">●</span> 4+ yrs prod
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, delay: 0.8 }}
        className="absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2"
      >
        <Link to="about" smooth duration={600} offset={-80} className="cursor-pointer">
          <motion.div
            whileHover={{ y: 3 }} whileTap={{ scale: 0.9 }} transition={SPRING}
            className="w-7 h-7 sm:w-8 sm:h-8 rounded-full glass border border-white/10 flex items-center justify-center text-white/30 hover:text-white/60"
            style={{ transition: 'color 0.2s ease' }}
          >
            <FaArrowDown size={10} />
          </motion.div>
        </Link>
      </motion.div>
    </section>
  );
}
