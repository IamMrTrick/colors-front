'use client';

import styles from './ColorInput.module.css';

interface ColorInputProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
}

export default function ColorInput({ label, value, onChange }: ColorInputProps) {
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange(e.target.value);
  };

  return (
    <div className={styles.colorInput}>
      <label className={styles.label} htmlFor={`color-${label}`}>
        {label}
      </label>
      <div className={styles.wrapper}>
        <input
          type="color"
          id={`color-${label}`}
          className={styles.picker}
          value={value}
          onChange={handleInputChange}
        />
        <input
          type="text"
          className={styles.text}
          value={value}
          onChange={handleInputChange}
          placeholder="#000000"
          pattern="^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$"
        />
      </div>
      <div 
        className={styles.preview}
        style={{ backgroundColor: value }}
        aria-label={`Color preview: ${value}`}
      />
    </div>
  );
}