import { useState } from 'react';
import type { FormEvent } from 'react';
import { Globe, Share2, ArrowRight } from 'lucide-react';
import styles from './Footer.module.css';

const PATIENT_CARE_LINKS = ['Emergency Info', 'Financing', 'Patient Forms'];
const SERVICE_LINKS = ['Cleanings', 'Whitening', 'Orthodontics'];

export const Footer = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.topRow}>
          <div className={styles.brand}>
            <h2 className={styles.brandName}>Orlando Family Dental</h2>
            <p className={styles.tagline}>Redefining clinical excellence in Florida.</p>
          </div>
          <div className={styles.socials}>
            <a href="#" className={styles.socialIcon} aria-label="Website">
              <Globe size={20} />
            </a>
            <a href="#" className={styles.socialIcon} aria-label="Share">
              <Share2 size={20} />
            </a>
          </div>
        </div>

        <div className={styles.columns}>
          <div>
            <h5 className={styles.columnTitle}>Patient Care</h5>
            <ul className={styles.linkList}>
              {PATIENT_CARE_LINKS.map((link) => (
                <li key={link}>
                  <a href="#" className={styles.link}>
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h5 className={styles.columnTitle}>Services</h5>
            <ul className={styles.linkList}>
              {SERVICE_LINKS.map((link) => (
                <li key={link}>
                  <a href="#services" className={styles.link}>
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.newsletterColumn}>
            <h5 className={styles.columnTitle}>Newsletter</h5>
            {subscribed ? (
              <p className={styles.subscribedText}>You&apos;re subscribed — thank you!</p>
            ) : (
              <form className={styles.newsletterForm} onSubmit={handleSubscribe}>
                <label htmlFor="footer-email" className="visually-hidden">
                  Email address
                </label>
                <input
                  id="footer-email"
                  type="email"
                  placeholder="Email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  required
                  className={styles.newsletterInput}
                />
                <button type="submit" className={styles.newsletterButton} aria-label="Subscribe">
                  <ArrowRight size={20} />
                </button>
              </form>
            )}
          </div>
        </div>

        <div className={styles.bottomRow}>
          <p>© 2026 Orlando Family Dental. All rights reserved.</p>
          <div className={styles.legalLinks}>
            <a href="#" className={styles.legalLink}>
              Privacy Policy
            </a>
            <a href="#" className={styles.legalLink}>
              Accessibility
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
