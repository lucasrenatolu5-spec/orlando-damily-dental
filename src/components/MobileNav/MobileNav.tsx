import { useState } from 'react';
import { Home, Stethoscope, Star, MessageCircle } from 'lucide-react';
import styles from './MobileNav.module.css';

const ITEMS = [
  { label: 'Home', href: '#home', icon: Home },
  { label: 'Services', href: '#services', icon: Stethoscope },
  { label: 'Reviews', href: '#reviews', icon: Star },
  { label: 'Contact', href: '#contact', icon: MessageCircle },
];

export const MobileNav = () => {
  const [active, setActive] = useState('#home');

  return (
    <nav className={styles.nav} aria-label="Mobile section navigation">
      {ITEMS.map(({ label, href, icon: Icon }) => {
        const isActive = active === href;
        return (
          <a
            key={href}
            href={href}
            className={`${styles.item} ${isActive ? styles.active : ''}`}
            onClick={() => setActive(href)}
          >
            <Icon size={22} strokeWidth={isActive ? 2.4 : 2} />
            <span className={styles.label}>{label}</span>
          </a>
        );
      })}
    </nav>
  );
};
