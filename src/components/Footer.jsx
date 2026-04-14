import { motion } from 'framer-motion';
import { Link } from 'react-scroll';
import { FaGithub, FaLinkedinIn, FaEnvelope, FaHeart } from 'react-icons/fa';
import { navLinks, info } from '../data';

const SPRING = { type: 'spring', stiffness: 360, damping: 30 };
const EASE   = [0.22, 1, 0.36, 1];
const VP     = { once: true, margin: '-30px' };

export default function Footer() {
  return (
    <footer className="relative py-8 sm:py-12 overflow-hidden">
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 h-px w-4/5 sm:w-3/5"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(108,99,255,0.28), rgba(0,212,255,0.28), transparent)' }}
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={VP}
        transition={{ duration: 0.55, ease: EASE }}
        className="max-w-6xl mx-auto px-4 sm:px-6"
      >
        <div className="flex flex-col sm:flex-row items-center justify-between gap-5 sm:gap-8">

          {/* Brand */}
          <Link to="hero" smooth duration={600} className="cursor-pointer select-none">
            <motion.div
              whileHover={{ scale: 1.06, transition: SPRING }}
              whileTap={{ scale: 0.96, transition: SPRING }}
              className="text-center sm:text-left"
            >
              <div className="text-xl sm:text-2xl font-extrabold mb-0.5 sm:mb-1">
                <span className="gradient-text">{info.name}</span>
                <span className="text-white/18">.</span>
              </div>
              <p className="text-[10px] sm:text-xs text-white/28 font-mono">{info.title} · {info.location}</p>
            </motion.div>
          </Link>

          {/* Nav */}
          <nav className="flex flex-wrap items-center justify-center gap-3 sm:gap-5">
            {navLinks.map((link) => (
              <Link
                key={link.href} to={link.href} smooth duration={600} offset={-80}
                className="cursor-pointer text-xs sm:text-sm text-white/32 hover:text-white/72"
                style={{ transition: 'color 0.2s ease' }}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Socials */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            {[
              { icon: <FaGithub size={14} />,    href: info.github,            label: 'GitHub'   },
              { icon: <FaLinkedinIn size={14} />, href: info.linkedin,          label: 'LinkedIn' },
              { icon: <FaEnvelope size={14} />,   href: `mailto:${info.email}`, label: 'Email'    },
            ].map((s) => (
              <motion.a
                key={s.label} href={s.href}
                target={s.href.startsWith('mailto') ? '_self' : '_blank'} rel="noopener noreferrer"
                whileHover={{ scale: 1.15, y: -2, transition: SPRING }}
                whileTap={{ scale: 0.92, transition: SPRING }}
                className="w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center text-white/32 hover:text-white"
                style={{
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.07)',
                  transition: 'color 0.2s ease',
                }}
                aria-label={s.label}
              >
                {s.icon}
              </motion.a>
            ))}
          </div>
        </div>

        <div className="mt-6 sm:mt-8 pt-5 sm:pt-6 text-center" style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}>
          <p className="text-[10px] sm:text-xs text-white/20 flex items-center justify-center gap-1.5 flex-wrap font-mono">
            Designed & built with <FaHeart size={9} className="text-pink-500" />
            by <span className="text-white/42">{info.name}</span>
            <span className="text-white/10">·</span>
            <span>{new Date().getFullYear()}</span>
          </p>
        </div>
      </motion.div>
    </footer>
  );
}
