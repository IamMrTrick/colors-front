import styles from './styles/page.module.css';
import ColorTester from '@/components/ColorTester/ColorTester';
import { Palette } from 'lucide-react';

export default function Home() {
  return (
    <div className={styles.page}>
      <header className={styles.page__header}>
        <div className="container">
          <h1 className={styles.page__title}>
            <Palette size={32} />
            Colors API Tester
          </h1>
          <p className={styles.page__description}>
            Test the comprehensive Colors API for generating professional color systems
          </p>
        </div>
      </header>
      
      <main className={styles.page__main}>
        <div className="container">
          <ColorTester />
        </div>
      </main>
    </div>
  );
}