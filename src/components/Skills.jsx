import { motion } from 'framer-motion';
import { skills, techCloud } from '../data';

const SPRING = { type: 'spring', stiffness: 360, damping: 30 };
const EASE   = [0.22, 1, 0.36, 1];
const VP     = { once: true, margin: '-50px' };

function getLevel(pct) {
  if (pct >= 90) return { label: 'Expert',     shade: 'ff' };
  if (pct >= 80) return { label: 'Advanced',   shade: 'cc' };
  if (pct >= 70) return { label: 'Proficient', shade: '99' };
  return              { label: 'Familiar',    shade: '66' };
}

/* Dots indicator — 5 dots, filled proportionally */
function Dots({ level, color }) {
  const filled = level >= 90 ? 5 : level >= 80 ? 4 : level >= 70 ? 3 : 2;
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <span
          key={i}
          className="w-1.5 h-1.5 rounded-full"
          style={{ background: i < filled ? color : `${color}28` }}
        />
      ))}
    </div>
  );
}

function SkillCard({ cat, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VP}
      transition={{ duration: 0.5, ease: EASE, delay: index * 0.07 }}
      whileHover={{ y: -4, transition: SPRING }}
      className="rounded-2xl overflow-hidden h-full"
      style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)' }}
    >
      {/* Card header */}
      <div className="flex items-center gap-3 px-4 sm:px-5 pt-4 sm:pt-5 pb-3 sm:pb-4"
        style={{ borderBottom: `1px solid ${cat.color}18` }}>
        <div
          className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl flex items-center justify-center text-base sm:text-lg shrink-0"
          style={{ background: `${cat.color}18`, border: `1px solid ${cat.color}30` }}
        >
          {cat.icon}
        </div>
        <h3 className="font-semibold text-white text-xs sm:text-sm">{cat.category}</h3>
      </div>

      {/* Skill rows */}
      <div className="px-4 sm:px-5 py-3 sm:py-4 space-y-2 sm:space-y-2.5">
        {cat.items.map((skill, i) => {
          const { label } = getLevel(skill.level);
          return (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={VP}
              transition={{ duration: 0.3, ease: EASE, delay: index * 0.07 + i * 0.05 }}
              className="flex items-center justify-between gap-2"
            >
              <div className="flex items-center gap-2 min-w-0">
                <span
                  className="w-1 h-1 sm:w-1.5 sm:h-1.5 rounded-full shrink-0"
                  style={{ background: cat.color }}
                />
                <span className="text-xs sm:text-sm text-white/65 truncate">{skill.name}</span>
              </div>
              <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                <Dots level={skill.level} color={cat.color} />
                <span
                  className="hidden sm:inline text-[9px] font-mono px-1.5 py-0.5 rounded-md"
                  style={{ background: `${cat.color}14`, color: cat.color, border: `1px solid ${cat.color}25` }}
                >
                  {label}
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="py-14 sm:py-20 md:py-24 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-64 h-64 sm:w-96 sm:h-96 rounded-full pointer-events-none opacity-[0.07]"
        style={{ background: 'radial-gradient(circle, #00d4ff 0%, transparent 70%)', filter: 'blur(80px)' }} />

      <div className="max-w-6xl mx-auto px-4 sm:px-6">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={VP}
          transition={{ duration: 0.55, ease: EASE }}
          className="text-center mb-10 sm:mb-14"
        >
          <span className="text-xs sm:text-sm font-mono text-cyan-400 tracking-widest uppercase">Tech Stack</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-2 sm:mt-3 mb-3 sm:mb-4">
            My <span className="gradient-text">Skills</span>
          </h2>
          <div className="w-14 sm:w-16 h-1 bg-linear-to-r from-cyan-500 to-purple-500 mx-auto rounded-full mb-3 sm:mb-5" />
          <p className="text-white/38 max-w-lg mx-auto text-xs sm:text-sm">
            Technologies I work with in production — from backend systems to cloud infrastructure.
          </p>
        </motion.div>

        {/* Legend */}
        <motion.div
          initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={VP}
          transition={{ duration: 0.4, ease: EASE }}
          className="flex items-center justify-center gap-4 sm:gap-6 mb-7 sm:mb-10 flex-wrap"
        >
          {[
            { dots: 5, label: 'Expert',     color: '#6c63ff' },
            { dots: 4, label: 'Advanced',   color: '#6c63ff' },
            { dots: 3, label: 'Proficient', color: '#6c63ff' },
            { dots: 2, label: 'Familiar',   color: '#6c63ff' },
          ].map((l) => (
            <div key={l.label} className="flex items-center gap-1.5 sm:gap-2">
              <div className="flex items-center gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <span key={i} className="w-1 h-1 sm:w-1.5 sm:h-1.5 rounded-full"
                    style={{ background: i < l.dots ? 'rgba(108,99,255,0.7)' : 'rgba(108,99,255,0.2)' }} />
                ))}
              </div>
              <span className="text-[10px] sm:text-xs text-white/38 font-mono">{l.label}</span>
            </div>
          ))}
        </motion.div>

        {/* Skill cards grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 mb-8 sm:mb-12">
          {skills.map((cat, i) => (
            <SkillCard key={cat.category} cat={cat} index={i} />
          ))}
        </div>

        {/* Tech cloud */}
        <motion.div
          initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={VP}
          transition={{ duration: 0.55, ease: EASE }}
          className="rounded-2xl p-5 sm:p-8"
          style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)' }}
        >
          <p className="text-center text-[10px] sm:text-xs text-white/32 mb-4 sm:mb-6 font-mono tracking-widest uppercase">
            Full technology radar
          </p>
          <div className="flex flex-wrap justify-center gap-1.5 sm:gap-2">
            {techCloud.map((tech, i) => (
              <motion.span
                key={tech.name}
                initial={{ opacity: 0, scale: 0.75 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={VP}
                transition={{ duration: 0.28, ease: EASE, delay: i * 0.025 }}
                whileHover={{ scale: 1.12, y: -3, transition: SPRING }}
                whileTap={{ scale: 0.95, transition: SPRING }}
                className="flex items-center gap-1 sm:gap-1.5 px-2 sm:px-3 py-1 sm:py-1.5 rounded-full text-[10px] sm:text-xs font-medium select-none cursor-default"
                style={{
                  background: `${tech.color}14`,
                  color: ['#231F20','#010101','#333333'].includes(tech.color) ? 'rgba(255,255,255,0.7)' : tech.color,
                  border: `1px solid ${tech.color}28`,
                }}
              >
                <span className="text-xs sm:text-sm leading-none">{tech.emoji}</span>
                {tech.name}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
