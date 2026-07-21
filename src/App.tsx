import { Navbar } from './components/Navbar/Navbar';
import { Hero } from './components/Hero/Hero';
import { Experience } from './components/Experience/Experience';
import { Services } from './components/Services/Services';
import { Testimonial } from './components/Testimonial/Testimonial';
import { Contact } from './components/Contact/Contact';
import { Footer } from './components/Footer/Footer';
import { MobileNav } from './components/MobileNav/MobileNav';
import styles from './App.module.css';

function App() {
  return (
    <div className={styles.app}>
      <Navbar />
      <main className={styles.main}>
        <Hero />
        <Experience />
        <Services />
        <Testimonial />
        <Contact />
      </main>
      <Footer />
      <MobileNav />
    </div>
  );
}

export default App;
