'use client';

import styles from './ColorSuggestions.module.css';
import { ColorSuggestion } from '@/lib/colors-api';

interface ColorSuggestionsProps {
  suggestions: ColorSuggestion[];
  onSelect: (suggestion: ColorSuggestion) => void;
  selectedColor?: string;
}

export default function ColorSuggestions({ 
  suggestions, 
  onSelect, 
  selectedColor 
}: ColorSuggestionsProps) {
  return (
    <div className={styles.colorSuggestions}>
      <div className={styles.grid}>
        {suggestions.map((suggestion, index) => (
          <div 
            key={index}
            className={`${styles.item} ${
              selectedColor === suggestion.color ? styles.itemSelected : ''
            }`}
            onClick={() => onSelect(suggestion)}
          >
            <div 
              className={styles.preview}
              style={{ backgroundColor: suggestion.color }}
            />
            <div className={styles.info}>
              <h3 className={styles.name}>{suggestion.name}</h3>
              <p className={styles.color}>{suggestion.color}</p>
              <p className={styles.theory}>{suggestion.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}