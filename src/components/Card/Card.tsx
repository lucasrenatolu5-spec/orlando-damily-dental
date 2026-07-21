import type { LucideIcon } from 'lucide-react';
import styles from './Card.module.css';

interface CardProps {
  icon?: LucideIcon;
  image?: string;
  title: string;
  description: string;
  linkLabel?: string;
  onLinkClick?: () => void;
}

export const Card = ({ icon: Icon, image, title, description, linkLabel = 'Learn More', onLinkClick }: CardProps) => {
  return (
    <div className={styles.card}>
      {image ? (
        <div className={styles.imageWrapper}>
          <img src={image} alt="" className={styles.image} />
          <div className={styles.imageOverlay} />
        </div>
      ) : null}

      <div className={styles.body}>
        {Icon && (
          <div className={styles.iconWrapper}>
            <Icon size={28} />
          </div>
        )}
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.description}>{description}</p>
        <button className={styles.link} onClick={onLinkClick}>
          {linkLabel}
        </button>
      </div>
    </div>
  );
};
