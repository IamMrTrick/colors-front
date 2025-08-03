'use client';

import styles from './ThemeSelector.module.css';
import { Link, Snowflake, Trees, Circle, Square, Waves, Mountain, Moon, Cloud } from 'lucide-react';

interface Theme {
  id: string;
  name: string;
  description: string;
  icon: string;
}

interface ThemeSelectorProps {
  title: string;
  themes: Theme[];
  selectedTheme: string;
  onThemeChange: (themeId: string) => void;
}

// Helper function to get the appropriate icon for each theme
function getThemeIcon(iconString: string) {
  const iconMap: { [key: string]: any } = {
    '🔗': Link,
    '❄️': Snowflake,
    '🌿': Trees,
    '⚫': Circle,
    '⚪': Circle,
    '🌊': Waves,
    '🏔️': Mountain,
    '🌚': Moon,
    '🌫️': Cloud,
    'auto': Link,
    'blue': Snowflake,
    'earth': Trees,
    'black': Circle,
    'gray': Square,
    'deep': Waves,
    'charcoal': Mountain,
    'dark': Moon,
    'neutral': Cloud,
  };

  const IconComponent = iconMap[iconString] || iconMap[iconString.toLowerCase()] || Link;
  return <IconComponent size={24} />;
}

export default function ThemeSelector({ 
  title, 
  themes, 
  selectedTheme, 
  onThemeChange 
}: ThemeSelectorProps) {
  if (!themes || themes.length === 0) {
    return null;
  }

  return (
    <div className={styles.themeSelector}>
      <h4 className={styles.title}>{title}</h4>
      <div className={styles.themesGrid}>
        {themes.map((theme) => (
          <div
            key={theme.id}
            className={`${styles.themeOption} ${
              selectedTheme === theme.id ? styles.themeOptionSelected : ''
            }`}
            onClick={() => {
              console.log('🎯 Theme selected:', theme.id);
              onThemeChange(theme.id);
            }}
          >
            <div className={styles.themeIcon}>
              {getThemeIcon(theme.icon || theme.id)}
            </div>
            <div className={styles.themeInfo}>
              <h5 className={styles.themeName}>{theme.name}</h5>
              <p className={styles.themeDescription}>{theme.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}