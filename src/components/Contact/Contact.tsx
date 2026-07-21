import { useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Clock, Phone, Map as MapIcon } from 'lucide-react';
import { Button } from '../Button/Button';
import { fadeLeft, scaleIn, viewportOnce } from '../../utils/motion';
import styles from './Contact.module.css';

interface FormState {
  fullName: string;
  phone: string;
  service: string;
  message: string;
}

const INITIAL_STATE: FormState = {
  fullName: '',
  phone: '',
  service: 'General Checkup',
  message: '',
};

export const Contact = () => {
  const [form, setForm] = useState<FormState>(INITIAL_STATE);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
    setForm(INITIAL_STATE);
  };

  return (
    <section id="contact" className={styles.section}>
      <div className={`container ${styles.grid}`}>
        <motion.div variants={fadeLeft} initial="hidden" whileInView="visible" viewport={viewportOnce}>
          <h2 className={styles.title}>Visit Our Office.</h2>

          <div className={styles.infoList}>
            <div className={styles.infoItem}>
              <span className={styles.iconCircle}>
                <MapPin size={20} />
              </span>
              <div>
                <h4 className={styles.infoTitle}>Address</h4>
                <p className={styles.infoText}>
                  3300 S Hiawassee Rd Ste 101,
                  <br />
                  Orlando, FL 32835
                </p>
              </div>
            </div>

            <div className={styles.infoItem}>
              <span className={styles.iconCircle}>
                <Clock size={20} />
              </span>
              <div>
                <h4 className={styles.infoTitle}>Hours</h4>
                <p className={styles.infoText}>
                  Mon – Fri: 9:00 AM – 5:00 PM
                  <br />
                  Weekends: By Appointment
                </p>
              </div>
            </div>

            <div className={styles.infoItem}>
              <span className={styles.iconCircle}>
                <Phone size={20} />
              </span>
              <div>
                <h4 className={styles.infoTitle}>Connect</h4>
                <p className={styles.infoText}>
                  Tel: (407) 555-0123
                  <br />
                  info@orlandofamilydental.com
                </p>
              </div>
            </div>
          </div>

          <div className={styles.mapPlaceholder}>
            <MapIcon size={48} strokeWidth={1.5} />
          </div>
        </motion.div>

        <motion.div
          className={styles.formCard}
          variants={scaleIn}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          <h3 className={styles.formTitle}>Request an Appointment</h3>

          {submitted ? (
            <div className={styles.confirmation} role="status">
              <p>Thank you! Your request has been received.</p>
              <p className={styles.confirmationSubtext}>We&apos;ll contact you within 24 hours to confirm.</p>
            </div>
          ) : (
            <form className={styles.form} onSubmit={handleSubmit}>
              <div className={styles.formRow}>
                <div className={styles.field}>
                  <label htmlFor="fullName" className={styles.label}>
                    Full Name
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    placeholder="John Doe"
                    value={form.fullName}
                    onChange={handleChange}
                    required
                    className={styles.input}
                  />
                </div>
                <div className={styles.field}>
                  <label htmlFor="phone" className={styles.label}>
                    Phone Number
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    placeholder="(000) 000-0000"
                    value={form.phone}
                    onChange={handleChange}
                    required
                    className={styles.input}
                  />
                </div>
              </div>

              <div className={styles.field}>
                <label htmlFor="service" className={styles.label}>
                  Preferred Service
                </label>
                <select
                  id="service"
                  name="service"
                  value={form.service}
                  onChange={handleChange}
                  className={styles.input}
                >
                  <option>General Checkup</option>
                  <option>Cosmetic Consultation</option>
                  <option>Dental Implants</option>
                  <option>Emergency Care</option>
                </select>
              </div>

              <div className={styles.field}>
                <label htmlFor="message" className={styles.label}>
                  Message (Optional)
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={3}
                  placeholder="Tell us how we can help…"
                  value={form.message}
                  onChange={handleChange}
                  className={styles.input}
                />
              </div>

              <Button type="submit" variant="primary" fullWidth>
                Send Request
              </Button>
              <p className={styles.disclaimer}>We&apos;ll contact you within 24 hours to confirm.</p>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
};
