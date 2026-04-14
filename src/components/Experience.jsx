import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaExternalLinkAlt, FaChevronDown } from 'react-icons/fa';
import { experience } from '../data';

const SPRING = { type: 'spring', stiffness: 360, damping: 30 };
const EASE   = [0.22, 1, 0.36, 1];
const VP     = { once: true, margin: '-50px' };

function RoleCard({ role, color, isFirst }) {
  const [open, setOpen] = useState(isFirst);

  return (
    <div className="rounded-2xl overflow-hidden"
      style={{
        background: 'rgba(255,255,255,0.025)',
        border: `1px solid ${open ? color + '28' : 'rgba(255,255,255,0.07)'}`,
        transition: 'border-color 0.25s ease',
      }}>
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between gap-3 p-4 sm:p-5 text-left"
        style={{ transition: 'background 0.15s ease' }}
      >
        <div>
          <div className="font-semibold text-white text-xs sm:text-sm">{role.title}</div>
          <span className="text-[10px] sm:text-[11px] font-mono mt-1 px-2 py-0.5 rounded-full inline-block"
            style={{ color, background: `${color}14` }}>
            {role.period}
          </span>
        </div>
        <span className="text-white/28 shrink-0"
          style={{ transform: open ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.25s ease', display: 'inline-block' }}>
          <FaChevronDown size={11} />
        </span>
      </button>

      {open && (
        <div className="px-4 sm:px-5 pb-4 sm:pb-5 space-y-2">
          {role.highlights.map((h, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.28, ease: EASE, delay: i * 0.05 }}
              className="flex gap-2.5 sm:gap-3 text-xs sm:text-sm text-white/52 leading-relaxed"
            >
              <span className="mt-2 shrink-0 w-1 h-1 sm:w-1.5 sm:h-1.5 rounded-full" style={{ background: color }} />
              <span>{h}</span>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function Experience() {
  return (
    <section id="experience" className="py-14 sm:py-20 md:py-24 relative overflow-hidden">
      <div className="absolute top-1/2 right-0 w-64 h-64 sm:w-96 sm:h-96 rounded-full pointer-events-none opacity-[0.06] -translate-y-1/2"
        style={{ background: 'radial-gradient(circle, #6c63ff 0%, transparent 70%)', filter: 'blur(80px)' }} />

      <div className="max-w-6xl mx-auto px-4 sm:px-6">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={VP}
          transition={{ duration: 0.55, ease: EASE }}
          className="text-center mb-10 sm:mb-14"
        >
          <span className="text-xs sm:text-sm font-mono text-purple-400 tracking-widest uppercase">Work History</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-2 sm:mt-3 mb-3 sm:mb-4">
            My <span className="gradient-text">Experience</span>
          </h2>
          <div className="w-14 sm:w-16 h-1 bg-linear-to-r from-purple-500 to-cyan-500 mx-auto rounded-full" />
        </motion.div>

        <div className="space-y-5 sm:space-y-8">
          {experience.map((job, i) => (
            <motion.div
              key={job.company}
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VP}
              transition={{ duration: 0.55, ease: EASE, delay: i * 0.1 }}
              whileHover={{ y: -3, transition: SPRING }}
              className="rounded-2xl sm:rounded-3xl p-5 sm:p-7 md:p-8"
              style={{ background: 'rgba(255,255,255,0.02)', border: `1px solid ${job.color}1e` }}
            >
              {/* Company header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 mb-5 sm:mb-7">
                <div className="flex items-center gap-3 sm:gap-4">
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 3, transition: SPRING }}
                    className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl flex items-center justify-center text-lg sm:text-xl font-bold shrink-0"
                    style={{ background: `${job.color}18`, border: `1px solid ${job.color}32`, color: job.color }}
                  >
                    {job.company[0]}
                  </motion.div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-base sm:text-xl font-bold text-white">{job.company}</h3>
                      <motion.a
                        href={job.url} target="_blank" rel="noopener noreferrer"
                        whileHover={{ scale: 1.2, y: -1, transition: SPRING }}
                        whileTap={{ scale: 0.9, transition: SPRING }}
                        className="text-white/20 hover:text-white/55"
                        style={{ transition: 'color 0.15s ease' }}
                      >
                        <FaExternalLinkAlt size={10} />
                      </motion.a>
                    </div>
                    <div className="text-xs sm:text-sm text-white/36 mt-0.5">{job.location}</div>
                  </div>
                </div>
                <span className="text-[10px] sm:text-xs px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full font-mono self-start sm:self-auto shrink-0"
                  style={{ background: `${job.color}12`, color: job.color, border: `1px solid ${job.color}26` }}>
                  {job.type}
                </span>
              </div>

              <div className="space-y-2.5 sm:space-y-3">
                {job.roles.map((role, ri) => (
                  <RoleCard key={role.title} role={role} color={job.color} isFirst={ri === 0} />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
