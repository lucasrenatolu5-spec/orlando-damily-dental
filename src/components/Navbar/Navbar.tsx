import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { Button } from '../Button/Button';
import type { NavLink } from '../../types';
import styles from './Navbar.module.css';

const NAV_LINKS: NavLink[] = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact', href: '#contact' },
];

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const handleLinkClick = () => setIsOpen(false);

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <a href="#home" className={styles.logo}>
          Orlando Family Dental
        </a>

        <nav className={styles.desktopNav} aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} className={styles.navLink}>
              {link.label}
            </a>
          ))}
          <Button variant="gold" onClick={() => (window.location.href = '#contact')}>
            Book Now
          </Button>
        </nav>

        <button
          className={styles.menuToggle}
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isOpen}
          onClick={() => setIsOpen((prev) => !prev)}
        >
          {isOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.nav
            className={styles.mobileMenu}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            aria-label="Mobile"
          >
            {NAV_LINKS.map((link) => (
              <a key={link.href} href={link.href} className={styles.mobileLink} onClick={handleLinkClick}>
                {link.label}
              </a>
            ))}
            <Button
              variant="gold"
              fullWidth
              onClick={() => {
                handleLinkClick();
                window.location.href = '#contact';
              }}
            >
              Book Now
            </Button>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};
