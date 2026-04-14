import { motion } from 'framer-motion';
import { info, stats, education } from '../data';

const SPRING = { type: 'spring', stiffness: 360, damping: 30 };
const EASE   = [0.22, 1, 0.36, 1];
const VP     = { once: true, margin: '-50px' };

export default function About() {
  return (
    <section id="about" className="py-14 sm:py-20 md:py-24 relative overflow-hidden">
      <div className="absolute top-1/2 -left-40 w-80 h-80 sm:w-125 sm:h-125 rounded-full pointer-events-none opacity-[0.06]"
        style={{ background: 'radial-gradient(circle, #6c63ff 0%, transparent 65%)', filter: 'blur(90px)' }} />

      <div className="max-w-6xl mx-auto px-4 sm:px-6">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={VP}
          transition={{ duration: 0.55, ease: EASE }}
          className="text-center mb-10 sm:mb-14"
        >
          <span className="text-xs sm:text-sm font-mono text-purple-400 tracking-widest uppercase">About Me</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-2 sm:mt-3 mb-3 sm:mb-4">
            Who I <span className="gradient-text">Am</span>
          </h2>
          <div className="w-14 sm:w-16 h-1 bg-linear-to-r from-purple-500 to-cyan-500 mx-auto rounded-full" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-14 items-start mb-10 sm:mb-16">

          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -28 }} whileInView={{ opacity: 1, x: 0 }} viewport={VP}
            transition={{ duration: 0.6, ease: EASE }}
            className="space-y-4 sm:space-y-5"
          >
            <div className="rounded-2xl p-4 sm:p-6"
              style={{ background: 'rgba(108,99,255,0.07)', border: '1px solid rgba(108,99,255,0.18)' }}>
              <p className="text-sm sm:text-base text-white/72 leading-relaxed">{info.bio}</p>
            </div>

            <p className="text-sm sm:text-base text-white/52 leading-relaxed">{info.bio2}</p>

            <p className="text-sm sm:text-base text-white/52 leading-relaxed">
              I've worn multiple hats — from{' '}
              <strong className="text-white/78">Lead Frontend Engineer</strong> at Raintor
              (16+ dashboard panels, microfrontend architecture) to designing the entire backend
              infrastructure at <strong className="text-white/78">StarConnect</strong> from scratch.
              I thrive in greenfield environments where architectural decisions actually matter.
            </p>

            <div className="flex flex-wrap gap-1.5 sm:gap-2 pt-1">
              {['System Design', 'Event-Driven Arch', 'TDD', 'Microservices', 'Redis', 'RabbitMQ'].map((tag, i) => (
                <motion.span
                  key={tag}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={VP}
                  transition={{ duration: 0.35, ease: EASE, delay: i * 0.06 }}
                  whileHover={{ scale: 1.08, y: -1, transition: SPRING }}
                  whileTap={{ scale: 0.96, transition: SPRING }}
                  className="px-2.5 sm:px-3 py-1 sm:py-1.5 text-xs rounded-full font-mono cursor-default"
                  style={{ background: 'rgba(108,99,255,0.12)', color: '#a78bfa', border: '1px solid rgba(108,99,255,0.25)' }}
                >
                  {tag}
                </motion.span>
              ))}
            </div>
          </motion.div>

          {/* Right */}
          <motion.div
            initial={{ opacity: 0, x: 28 }} whileInView={{ opacity: 1, x: 0 }} viewport={VP}
            transition={{ duration: 0.6, ease: EASE }}
          >
            <h3 className="text-xs font-semibold text-white/38 mb-4 sm:mb-5 uppercase tracking-widest font-mono">
              Education
            </h3>
            <div className="space-y-3">
              {education.map((edu, i) => (
                <motion.div
                  key={edu.degree}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VP}
                  transition={{ duration: 0.45, ease: EASE, delay: i * 0.1 }}
                  whileHover={{ x: 4, transition: SPRING }}
                  className="flex items-start gap-3 sm:gap-4 p-4 sm:p-5 rounded-2xl"
                  style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)' }}
                >
                  <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl flex items-center justify-center text-lg sm:text-xl shrink-0 mt-0.5"
                    style={{ background: `${edu.color}18`, border: `1px solid ${edu.color}30` }}>
                    {edu.icon}
                  </div>
                  <div>
                    <div className="font-semibold text-white text-sm">{edu.degree}</div>
                    <div className="text-xs sm:text-sm mt-0.5" style={{ color: edu.color }}>{edu.institution}</div>
                    <div className="flex items-center gap-2 sm:gap-3 mt-1.5">
                      <span className="text-[10px] sm:text-[11px] px-2 py-0.5 rounded-full font-mono"
                        style={{ color: edu.color, background: `${edu.color}15` }}>
                        {edu.period}
                      </span>
                      {edu.gpa && <span className="text-xs text-white/38">{edu.gpa}</span>}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={VP}
              transition={{ duration: 0.45, ease: EASE, delay: 0.2 }}
              className="mt-3 p-4 sm:p-5 rounded-2xl"
              style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)' }}
            >
              <h3 className="text-xs text-white/38 mb-3 uppercase tracking-widest font-mono">Languages</h3>
              <div className="flex gap-4 sm:gap-5">
                {[
                  { lang: 'English', level: 'Professional', color: '#6c63ff' },
                  { lang: 'Bangla',  level: 'Native',       color: '#10b981' },
                ].map((l) => (
                  <div key={l.lang} className="flex items-center gap-1.5 sm:gap-2">
                    <span className="w-2 h-2 rounded-full" style={{ background: l.color }} />
                    <span className="text-xs sm:text-sm text-white/68">{l.lang}</span>
                    <span className="text-xs text-white/32 hidden sm:inline">({l.level})</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VP}
              transition={{ duration: 0.5, ease: EASE, delay: i * 0.08 }}
              whileHover={{ y: -4, scale: 1.03, transition: SPRING }}
              whileTap={{ scale: 0.97, transition: SPRING }}
              className="rounded-2xl p-4 sm:p-6 text-center cursor-default"
              style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)' }}
            >
              <div className="text-2xl sm:text-3xl mb-1.5 sm:mb-2">{stat.icon}</div>
              <div className="text-2xl sm:text-3xl font-extrabold mb-0.5 sm:mb-1 gradient-text">{stat.value}</div>
              <div className="text-[10px] sm:text-xs text-white/38">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
