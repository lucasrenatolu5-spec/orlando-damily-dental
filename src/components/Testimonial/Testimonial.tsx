import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';
import { blurReveal, viewportOnce } from '../../utils/motion';
import testimonialImage from '../../assets/images/doctor-patient.jpg';
import styles from './Testimonial.module.css';

export const Testimonial = () => {
  return (
    <section id="reviews" className={styles.section}>
      <div className={styles.imageLayer}>
        <img src={testimonialImage} alt="Dr. Castano treating a patient at Orlando Family Dental" className={styles.image} />
        <div className={styles.overlay} />
      </div>

      <motion.div
        className={`container ${styles.content}`}
        variants={blurReveal}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
      >
        <Quote size={56} className={styles.quoteIcon} fill="currentColor" strokeWidth={0} />
        <blockquote className={styles.quote}>
          &quot;I never thought I&apos;d look forward to the dentist. Dr. Castano and his team are
          world-class professionals who make every visit feel like a VIP experience.&quot;
        </blockquote>
        <div className={styles.attribution}>
          <span className={styles.divider} aria-hidden="true" />
          <cite className={styles.cite}>— Sarah J., Patient since 2021</cite>
        </div>
      </motion.div>
    </section>
  );
};
