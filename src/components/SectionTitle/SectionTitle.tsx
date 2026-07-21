import { motion } from 'framer-motion';
import { fadeUp, viewportOnce } from '../../utils/motion';
import styles from './SectionTitle.module.css';

interface SectionTitleProps {
  title: string;
  description?: string;
  align?: 'left' | 'center';
}

export const SectionTitle = ({ title, description, align = 'center' }: SectionTitleProps) => {
  return (
    <motion.div
      className={`${styles.wrapper} ${align === 'center' ? styles.center : ''}`}
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
    >
      <h2 className={styles.title}>{title}</h2>
      {description && <p className={styles.description}>{description}</p>}
    </motion.div>
  );
};
