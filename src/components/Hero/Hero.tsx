import { motion } from 'framer-motion';
import { Star, BadgeCheck } from 'lucide-react';
import { Button } from '../Button/Button';
import { fadeUp, staggerContainer, staggerItem, viewportOnce } from '../../utils/motion';
import heroImage from '../../assets/images/clinic-exterior.jpg';
import styles from './Hero.module.css';

export const Hero = () => {
  return (
    <section id="home" className={styles.hero}>
      <div className={styles.imageLayer}>
        <div className={styles.gradient} />
        <img src={heroImage} alt="Orlando Family Dental clinic facade" className={styles.image} />
      </div>

      <div className={`container ${styles.content}`}>
        <motion.div
          className={styles.copy}
          variants={staggerContainer(0.14)}
          initial="hidden"
          animate="visible"
        >
          <motion.div className={styles.badge} variants={staggerItem}>
            <BadgeCheck size={16} strokeWidth={2.4} />
            <span>Top Rated in Orlando</span>
          </motion.div>

          <motion.h1 className={styles.headline} variants={staggerItem}>
            Exceptional Dentistry.
            <br />
            <span className={styles.accent}>Personally Delivered.</span>
          </motion.h1>

          <motion.p className={styles.subtitle} variants={staggerItem}>
            Experience premium dental care in the heart of Orlando. Where advanced technology meets a
            compassionate, gentle touch for your whole family.
          </motion.p>

          <motion.div className={styles.actions} variants={staggerItem}>
            <Button variant="primary" onClick={() => (window.location.href = '#contact')}>
              Schedule Visit
            </Button>
            <Button variant="secondary" onClick={() => (window.location.href = '#services')}>
              View Services
            </Button>
          </motion.div>

          <motion.div className={styles.trustCard} variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewportOnce}>
            <div className={styles.avatars}>
              <span className={styles.avatar} />
              <span className={styles.avatar} />
              <span className={styles.avatar} />
            </div>
            <div>
              <div className={styles.rating}>
                <Star size={18} fill="currentColor" strokeWidth={0} />
                <span>4.9</span>
              </div>
              <p className={styles.reviewCount}>500+ Patient Reviews</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
