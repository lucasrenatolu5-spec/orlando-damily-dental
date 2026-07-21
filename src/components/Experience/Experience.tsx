import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { fadeLeft, fadeRight, staggerContainer, staggerItem, viewportOnce } from '../../utils/motion';
import interiorImage from '../../assets/images/clinic-interior.jpg';
import styles from './Experience.module.css';

const FEATURES = [
  'Advanced Digital Diagnostics',
  'Luxury Amenity Lounge',
  'Zero-Anxiety Procedural Care',
];

export const Experience = () => {
  return (
    <section className={styles.section}>
      <div className={`container ${styles.grid}`}>
        <motion.div
          className={styles.imageWrapper}
          variants={fadeLeft}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          <div className={styles.glow} aria-hidden="true" />
          <img src={interiorImage} alt="Orlando Family Dental clinic waiting area" className={styles.image} />
          <div className={styles.floatingNote}>
            <p>Boutique environment designed for your comfort.</p>
          </div>
        </motion.div>

        <motion.div variants={fadeRight} initial="hidden" whileInView="visible" viewport={viewportOnce}>
          <h2 className={styles.title}>A New Standard of Comfort.</h2>
          <p className={styles.description}>
            We believe dental visits should be something you look forward to. From our state-of-the-art
            facilities to our personalized patient care plans, we&apos;ve reimagined the dental experience
            to be stress-free, luxurious, and highly effective.
          </p>

          <motion.ul
            className={styles.featureList}
            variants={staggerContainer(0.1)}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
          >
            {FEATURES.map((feature) => (
              <motion.li key={feature} className={styles.featureItem} variants={staggerItem}>
                <CheckCircle2 size={22} color="var(--color-tertiary-container)" />
                <span>{feature}</span>
              </motion.li>
            ))}
          </motion.ul>

          <button className={styles.link} onClick={() => (window.location.href = '#services')}>
            Learn more about our philosophy →
          </button>
        </motion.div>
      </div>
    </section>
  );
};
