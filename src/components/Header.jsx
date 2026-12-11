import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, MessageCircle, X } from 'lucide-react';
import { navLinks } from '../data/site';
import { whatsappUrl } from '../utils/whatsapp';
import useScrolled from '../hooks/useScrolled';
import { Logo } from './ui/Brand';

export default function Header() {
  const scrolled = useScrolled();
  const isHomePage =
    window.location.pathname.replace(/\/+$/, '') === '';

  const solidHeader = scrolled || !isHomePage;
  const [open, setOpen] = useState(false);
  const menuToggleRef = useRef(null);

  useEffect(() => {
    document.body.classList.toggle('menu-open', open);
    const onKey = (event) => {
      if (event.key === 'Escape' && open) {
        setOpen(false);
        menuToggleRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.classList.remove('menu-open');
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <motion.header
      className={`site-header${solidHeader ? ' is-scrolled' : ''}${open ? ' is-open' : ''}`}
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="site-header-bar">
        <Logo light={!solidHeader && !open} onClick={close} />

        <nav className="header-nav" aria-label="Main navigation">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href}>{link.label}</a>
          ))}
        </nav>

        <div className="header-actions">
          <a className="header-whatsapp" href={whatsappUrl()} target="_blank" rel="noopener noreferrer">
            <MessageCircle size={17} aria-hidden="true" /> WhatsApp
          </a>
          <a className="header-cta" href="/appointment">
            Book an X-Ray <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>

        <button
          type="button"
          className="menu-toggle"
          aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={open}
          aria-controls="mobile-menu"
          ref={menuToggleRef}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            className="mobile-menu"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28 }}
          >
            {navLinks.map((link, index) => (
              <motion.a
                key={link.href}
                href={link.href}
                onClick={close}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.05 + index * 0.04 }}
              >
                <span>0{index + 1}</span>{link.label}
              </motion.a>
            ))}
            <div className="mobile-menu-actions">
              <a className="btn btn-primary" href="/appointment" onClick={close}>
                <span>Book an X-Ray</span>
                <ArrowUpRight size={17} aria-hidden="true" />
              </a>
              <a className="btn btn-outline" href={whatsappUrl()} target="_blank" rel="noopener noreferrer"><MessageCircle size={17} aria-hidden="true" /><span>WhatsApp us</span></a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
