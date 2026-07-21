import { motion } from 'framer-motion';
import { HeartPulse, Sparkles, FlaskConical } from 'lucide-react';
import { Card } from '../Card/Card';
import { SectionTitle } from '../SectionTitle/SectionTitle';
import { staggerContainer, staggerItem, viewportOnce } from '../../utils/motion';
import type { Service } from '../../types';
import toolsImage from '../../assets/images/dental-tools.jpg';
import styles from './Services.module.css';

const SERVICES: Service[] = [
  {
    id: 'general',
    icon: HeartPulse,
    title: 'General Dentistry',
    description: 'Comprehensive hygiene, cleanings, and preventative care for a lifetime of health.',
  },
  {
    id: 'cosmetic',
    icon: Sparkles,
    title: 'Cosmetic',
    description: 'Veneers, whitening, and smile design to unlock your most confident self yet.',
  },
  {
    id: 'implants',
    image: toolsImage,
    title: 'Implants',
    description: 'Permanent restoration of function and aesthetics with titanium precision.',
  },
  {
    id: 'zygomatic',
    icon: FlaskConical,
    title: 'Zygomatic',
    description: 'Specialized complex solutions for advanced dental needs and bone loss cases.',
  },
];

export const Services = () => {
  return (
    <section id="services" className={styles.section}>
      <div className="container">
        <SectionTitle
          title="Precision Dental Services"
          description="Providing a comprehensive range of clinical and cosmetic solutions powered by the latest medical technology."
        />

        <motion.div
          className={styles.grid}
          variants={staggerContainer(0.12)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          {SERVICES.map((service) => (
            <motion.div key={service.id} variants={staggerItem}>
              <Card
                icon={service.icon}
                image={service.image}
                title={service.title}
                description={service.description}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
