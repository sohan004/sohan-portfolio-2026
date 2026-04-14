import { useState, useEffect } from 'react';
import { Link } from 'react-scroll';
import { motion, AnimatePresence } from 'framer-motion';
import { navLinks, info } from '../data';

const EASE_OUT = [0.22, 1, 0.36, 1];
const SPRING   = { type: 'spring', stiffness: 360, damping: 30 };

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-50"
        style={{
          padding: scrolled ? '10px 0' : '18px 0',
          backgroundColor: scrolled ? 'rgba(10,10,15,0.88)' : 'rgba(10,10,15,0)',
          backdropFilter: scrolled ? 'blur(18px)' : 'none',
          WebkitBackdropFilter: scrolled ? 'blur(18px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(255,255,255,0.06)' : '1px solid transparent',
          transition: 'padding 0.3s ease, background-color 0.3s ease, border-color 0.3s ease',
        }}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between">
          {/* Logo */}
          <Link to="hero" smooth duration={600} className="cursor-pointer select-none">
            <motion.div
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.96 }}
              transition={SPRING}
              className="text-xl font-extrabold tracking-tight"
            >
              <span className="gradient-text">{info.name}</span>
              <span className="text-white/20">.</span>
            </motion.div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <NavLink key={link.href} link={link} />
            ))}
            <motion.a
              href={`mailto:${info.email}`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.96 }}
              transition={SPRING}
              className="ml-3 px-5 py-2 text-sm font-semibold rounded-full text-white"
              style={{ background: 'linear-gradient(135deg,#6c63ff,#00d4ff)', boxShadow: '0 4px 18px rgba(108,99,255,0.3)' }}
            >
              Hire Me
            </motion.a>
          </nav>

          {/* Hamburger */}
          <motion.button
            onClick={() => setMenuOpen(!menuOpen)}
            whileTap={{ scale: 0.9 }}
            transition={SPRING}
            className="md:hidden w-9 h-9 flex items-center justify-center rounded-xl z-60"
            style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.08)' }}
            aria-label="Toggle menu"
          >
            <div className="w-5 flex flex-col gap-1.25">
              <motion.span
                animate={menuOpen ? { rotate: 45, y: 6.5 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.25, ease: EASE_OUT }}
                className="block h-[1.5px] bg-white rounded-full origin-center"
              />
              <motion.span
                animate={menuOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
                transition={{ duration: 0.2 }}
                className="block h-[1.5px] bg-white rounded-full"
              />
              <motion.span
                animate={menuOpen ? { rotate: -45, y: -6.5 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.25, ease: EASE_OUT }}
                className="block h-[1.5px] bg-white rounded-full origin-center"
              />
            </div>
          </motion.button>
        </div>
      </header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="fixed inset-0 z-40 bg-black/55"
              style={{ backdropFilter: 'blur(4px)' }}
              onClick={() => setMenuOpen(false)}
            />
            <motion.div
              key="drawer"
              initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 300, damping: 32, mass: 0.9 }}
              className="fixed top-0 right-0 bottom-0 z-50 w-72 flex flex-col px-8 py-10"
              style={{
                background: 'linear-gradient(160deg,#111120,#0a0a14)',
                borderLeft: '1px solid rgba(108,99,255,0.14)',
                boxShadow: '-16px 0 48px rgba(0,0,0,0.5)',
              }}
            >
              <motion.button
                onClick={() => setMenuOpen(false)}
                whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
                className="self-end w-9 h-9 rounded-xl flex items-center justify-center text-white/38 hover:text-white mb-10 text-sm"
                style={{ background: 'rgba(255,255,255,0.05)' }}
              >
                ✕
              </motion.button>

              <nav className="flex flex-col gap-1.5 flex-1">
                {navLinks.map((link, i) => (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 16 }}
                    transition={{ duration: 0.3, delay: i * 0.05, ease: EASE_OUT }}
                  >
                    <Link
                      to={link.href} smooth duration={600} offset={-80}
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center justify-between px-4 py-3.5 rounded-xl cursor-pointer hover:bg-white/5 transition-colors duration-150"
                    >
                      <span className="text-base font-semibold text-white/62 hover:text-white transition-colors duration-150">
                        {link.label}
                      </span>
                      <span className="text-white/18 text-sm">→</span>
                    </Link>
                  </motion.div>
                ))}
              </nav>

              <motion.a
                href={`mailto:${info.email}`}
                initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                transition={{ duration: 0.35, delay: navLinks.length * 0.05 + 0.08, ease: EASE_OUT }}
                whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                onClick={() => setMenuOpen(false)}
                className="block w-full text-center py-3.5 rounded-2xl font-semibold text-white text-sm"
                style={{ background: 'linear-gradient(135deg,#6c63ff,#00d4ff)', boxShadow: '0 6px 24px rgba(108,99,255,0.32)' }}
              >
                Hire Me
              </motion.a>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

function NavLink({ link }) {
  const [hovered, setHovered] = useState(false);
  const SPRING2 = { type: 'spring', stiffness: 420, damping: 28 };
  return (
    <Link to={link.href} smooth duration={600} offset={-80} spy className="cursor-pointer select-none">
      <motion.span
        onHoverStart={() => setHovered(true)}
        onHoverEnd={() => setHovered(false)}
        whileHover={{ y: -1.5 }}
        transition={SPRING2}
        className="relative inline-flex flex-col items-center px-4 py-2 text-sm font-medium text-white/52 hover:text-white/88 transition-colors duration-200"
      >
        {link.label}
        <motion.span
          className="absolute bottom-1 left-1/2 h-px rounded-full"
          animate={{ width: hovered ? '55%' : '0%', x: '-50%', opacity: hovered ? 1 : 0 }}
          transition={{ duration: 0.22, ease: EASE_OUT }}
          style={{ background: 'linear-gradient(90deg,#6c63ff,#00d4ff)' }}
        />
      </motion.span>
    </Link>
  );
}
