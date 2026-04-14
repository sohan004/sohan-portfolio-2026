import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaExternalLinkAlt, FaStar, FaCheckCircle, FaGithub } from 'react-icons/fa';
import { projects } from '../data';

const SPRING = { type: 'spring', stiffness: 360, damping: 30 };
const EASE   = [0.22, 1, 0.36, 1];
const VP     = { once: true, margin: '-50px' };

const filters = [
  { key: 'all',       label: 'All'       },
  { key: 'featured',  label: '⭐ Featured' },
  { key: 'backend',   label: 'Backend'   },
  { key: 'fullstack', label: 'Full Stack' },
  { key: 'frontend',  label: 'Frontend'  },
];

function ProjectCard({ project, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VP}
      transition={{ duration: 0.5, ease: EASE, delay: (index % 3) * 0.07 }}
      whileHover={{ y: -5, transition: SPRING }}
      className="rounded-2xl sm:rounded-3xl overflow-hidden h-full flex flex-col"
      style={{
        background: 'rgba(255,255,255,0.03)',
        border: '1px solid rgba(255,255,255,0.08)',
        transition: 'border-color 0.25s ease, box-shadow 0.25s ease',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = `${project.accent}42`;
        e.currentTarget.style.boxShadow   = `0 16px 48px ${project.accent}16`;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)';
        e.currentTarget.style.boxShadow   = 'none';
      }}
    >
      {/* Banner */}
      <div className="relative h-24 sm:h-32 overflow-hidden flex items-center justify-center shrink-0"
        style={{ background: `linear-gradient(135deg, ${project.accent}20 0%, ${project.accent}07 100%)` }}>
        <div className="absolute inset-0 opacity-35"
          style={{
            backgroundImage: `radial-gradient(circle at 25% 60%, ${project.accent}38 0%, transparent 55%),
                              radial-gradient(circle at 75% 40%, ${project.accent}1e 0%, transparent 55%)`,
          }} />
        <div className="relative z-10 text-center">
          <div className="text-2xl sm:text-3xl font-black tracking-tighter leading-none"
            style={{ color: project.accent, textShadow: `0 0 28px ${project.accent}50` }}>
            {project.title.split(' ').map((w) => w[0]).join('')}
          </div>
          <div className="text-[9px] sm:text-[10px] text-white/28 mt-1 font-mono tracking-widest uppercase">
            {project.subtitle}
          </div>
        </div>

        <div className="absolute top-2.5 left-2.5 flex gap-1.5">
          {project.featured && (
            <span className="flex items-center gap-1 text-[9px] sm:text-[10px] px-1.5 sm:px-2 py-0.5 rounded-full font-semibold"
              style={{ background: `${project.accent}22`, color: project.accent, border: `1px solid ${project.accent}38` }}>
              <FaStar size={6} /> Featured
            </span>
          )}
          <span className="text-[9px] sm:text-[10px] px-1.5 sm:px-2 py-0.5 rounded-full capitalize font-mono"
            style={{ background: 'rgba(255,255,255,0.07)', color: 'rgba(255,255,255,0.38)' }}>
            {project.category}
          </span>
        </div>

        {project.live && (
          <motion.a
            href={project.live} target="_blank" rel="noopener noreferrer"
            whileHover={{ scale: 1.15, transition: SPRING }} whileTap={{ scale: 0.9, transition: SPRING }}
            className="absolute top-2.5 right-2.5 w-6 h-6 sm:w-7 sm:h-7 rounded-xl flex items-center justify-center text-white/42 hover:text-white"
            style={{ background: 'rgba(0,0,0,0.32)', backdropFilter: 'blur(8px)', transition: 'color 0.15s ease' }}
            aria-label={`Visit ${project.title}`}
          >
            <FaExternalLinkAlt size={9} />
          </motion.a>
        )}
      </div>

      {/* Body */}
      <div className="p-4 sm:p-5 flex flex-col flex-1">
        <h3 className="text-sm sm:text-base font-bold text-white mb-0.5">{project.title}</h3>
        <p className="text-[10px] sm:text-[11px] text-white/32 mb-2 sm:mb-3 font-mono">{project.subtitle}</p>
        <p className="text-xs sm:text-sm text-white/50 leading-relaxed mb-3 sm:mb-4 flex-1">{project.description}</p>

        <div className="space-y-1 sm:space-y-1.5 mb-3 sm:mb-4">
          {project.impact.map((item) => (
            <div key={item} className="flex items-start gap-1.5 sm:gap-2 text-[10px] sm:text-[11px] text-white/42">
              <FaCheckCircle size={9} className="mt-0.5 shrink-0" style={{ color: project.accent }} />
              <span>{item}</span>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap gap-1 sm:gap-1.5 mt-auto">
          {project.tech.map((t) => (
            <span key={t} className="text-[9px] sm:text-[10px] px-1.5 sm:px-2 py-0.5 rounded-md font-mono"
              style={{ background: `${project.accent}0d`, color: project.accent, border: `1px solid ${project.accent}20` }}>
              {t}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const [active, setActive] = useState('all');
  const filtered =
    active === 'all'       ? projects
    : active === 'featured' ? projects.filter((p) => p.featured)
    : projects.filter((p) => p.category === active);

  return (
    <section id="projects" className="py-14 sm:py-20 md:py-24 relative overflow-hidden">
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-xl h-64 pointer-events-none opacity-[0.07]"
        style={{ background: 'radial-gradient(ellipse, #6c63ff 0%, transparent 70%)', filter: 'blur(60px)' }} />

      <div className="max-w-6xl mx-auto px-4 sm:px-6">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={VP}
          transition={{ duration: 0.55, ease: EASE }}
          className="text-center mb-8 sm:mb-12"
        >
          <span className="text-xs sm:text-sm font-mono text-purple-400 tracking-widest uppercase">Portfolio</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-2 sm:mt-3 mb-3 sm:mb-4">
            My <span className="gradient-text">Projects</span>
          </h2>
          <div className="w-14 sm:w-16 h-1 bg-linear-to-r from-purple-500 to-cyan-500 mx-auto rounded-full mb-3 sm:mb-5" />
          <p className="text-white/38 max-w-lg mx-auto text-xs sm:text-sm">
            Production systems, real-time apps, and e-commerce platforms — shipped and running.
          </p>
        </motion.div>

        {/* Filter */}
        <motion.div
          initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={VP}
          transition={{ duration: 0.45, ease: EASE, delay: 0.1 }}
          className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 mb-7 sm:mb-10"
        >
          {filters.map((f) => {
            const count =
              f.key === 'all'       ? projects.length
              : f.key === 'featured' ? projects.filter((p) => p.featured).length
              : projects.filter((p) => p.category === f.key).length;
            const isActive = active === f.key;
            return (
              <motion.button
                key={f.key}
                onClick={() => setActive(f.key)}
                whileHover={{ scale: 1.05, transition: SPRING }}
                whileTap={{ scale: 0.95, transition: SPRING }}
                className="px-3 py-1.5 sm:px-4 sm:py-2 rounded-full text-xs sm:text-sm font-medium"
                style={{
                  transition: 'background 0.2s ease, color 0.2s ease, box-shadow 0.2s ease',
                  ...(isActive
                    ? { background: 'linear-gradient(135deg,#6c63ff,#00d4ff)', color: '#fff', border: '1px solid transparent', boxShadow: '0 4px 16px rgba(108,99,255,0.28)' }
                    : { background: 'rgba(255,255,255,0.04)', color: 'rgba(255,255,255,0.42)', border: '1px solid rgba(255,255,255,0.08)' })
                }}
              >
                {f.label} <span className="ml-1 opacity-50 text-[9px] sm:text-[10px]">{count}</span>
              </motion.button>
            );
          })}
        </motion.div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5">
          {filtered.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={VP}
          transition={{ duration: 0.5, ease: EASE, delay: 0.2 }}
          className="mt-8 sm:mt-10 text-center"
        >
          <motion.a
            href="https://github.com/sohan004" target="_blank" rel="noopener noreferrer"
            whileHover={{ x: 4, transition: SPRING }}
            className="text-xs sm:text-sm text-white/25 hover:text-purple-400 inline-flex items-center gap-1.5"
            style={{ transition: 'color 0.2s ease' }}
          >
            <FaGithub size={12} />
            More work on GitHub →
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
