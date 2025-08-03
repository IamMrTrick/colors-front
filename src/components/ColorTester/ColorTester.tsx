'use client';

import { useState, useEffect, useCallback } from 'react';
import * as React from 'react';
import styles from './ColorTester.module.css';
import ColorInput from '@/components/ColorInput/ColorInput';
import ColorSuggestions from '@/components/ColorSuggestions/ColorSuggestions';
import ColorSystemDisplay from '@/components/ColorSystemDisplay/ColorSystemDisplay';
import ExportPanel from '@/components/ExportPanel/ExportPanel';
import APITester from '@/components/APITester/APITester';
import ThemeSelector from '@/components/ThemeSelector/ThemeSelector';
import { colorsAPI, ColorSuggestion, ColorSystemResponse } from '@/lib/colors-api';
import { Target, Lightbulb, Palette, Rainbow, Upload, ChevronDown, ChevronUp, Settings } from 'lucide-react';

export default function ColorTester() {
  const [primaryColor, setPrimaryColor] = useState('#3B82F6');
  const [secondaryColor, setSecondaryColor] = useState('#10B981');
  const [grayTheme, setGrayTheme] = useState('auto');
  const [backgroundTheme, setBackgroundTheme] = useState('auto');
  const [suggestions, setSuggestions] = useState<ColorSuggestion[]>([]);
  const [colorSystem, setColorSystem] = useState<ColorSystemResponse | null>(null);
  const [availableThemes, setAvailableThemes] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showAdvancedSettings, setShowAdvancedSettings] = useState(false);

  const handleGetSuggestions = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const result = await colorsAPI.getSuggestions(primaryColor);
      if (result.success && result.data?.suggestions) {
        setSuggestions(result.data.suggestions);
      } else {
        throw new Error(result.message || 'Failed to get suggestions');
      }
    } catch (err) {
      console.error('Error getting suggestions:', err);
      setError(err instanceof Error ? err.message : 'Failed to get suggestions');
    } finally {
      setIsLoading(false);
    }
  };

  const handleGenerateSystem = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const result = await colorsAPI.generateColorSystem(primaryColor, secondaryColor, grayTheme, backgroundTheme);
      if (result.success && result.data) {
        // Clear old color system first, then set new one
        setColorSystem(null);
        setTimeout(() => {
          setColorSystem(result);
        }, 10);
      } else {
        throw new Error(result.message || 'Failed to generate color system');
      }
    } catch (err) {
      console.error('Error generating system:', err);
      setError(err instanceof Error ? err.message : 'Failed to generate color system');
    } finally {
      setIsLoading(false);
    }
  }, [primaryColor, secondaryColor, grayTheme, backgroundTheme]);

  const loadThemes = async () => {
    try {
      const themes = await colorsAPI.getThemes();
      console.log('🔍 Themes loaded:', themes);
      if (themes.success && themes.data) {
        console.log('✅ Available themes set:', themes.data);
        setAvailableThemes(themes.data);
      }
    } catch (err) {
      console.error('Error loading themes:', err);
    }
  };

  // Load themes when component mounts
  React.useEffect(() => {
    loadThemes();
  }, []);

  // Debug theme changes
  React.useEffect(() => {
    console.log('🎨 Themes updated:', { grayTheme, backgroundTheme });
  }, [grayTheme, backgroundTheme]);

  const handleSuggestionSelect = (suggestion: ColorSuggestion) => {
    setSecondaryColor(suggestion.color);
  };

  return (
    <div className={styles.colorTester}>
      <APITester />
      
      <div className={styles.section}>
        <h2 className={styles.title}>
          <Target size={24} />
          Primary Color
        </h2>
        <ColorInput
          label="Primary Color"
          value={primaryColor}
          onChange={setPrimaryColor}
        />
        <button 
          className={`${styles.button} ${styles.buttonPrimary}`}
          onClick={handleGetSuggestions}
          disabled={isLoading}
        >
          {isLoading ? 'Getting Suggestions...' : 'Get Secondary Color Suggestions'}
        </button>
      </div>

      {suggestions.length > 0 && (
        <div className={styles.section}>
          <h2 className={styles.title}>
            <Lightbulb size={24} />
            Color Suggestions
          </h2>
          <ColorSuggestions
            suggestions={suggestions}
            onSelect={handleSuggestionSelect}
            selectedColor={secondaryColor}
          />
        </div>
      )}

      <div className={styles.section}>
        <h2 className={styles.title}>
          <Palette size={24} />
          Secondary Color
        </h2>
        <ColorInput
          label="Secondary Color"
          value={secondaryColor}
          onChange={setSecondaryColor}
        />
        <div className={styles.advancedToggle}>
          <button
            className={`${styles.button} ${styles.buttonSecondary}`}
            onClick={() => setShowAdvancedSettings(!showAdvancedSettings)}
          >
{showAdvancedSettings ? (
              <>
                <ChevronUp size={16} />
                Hide Advanced Settings
              </>
            ) : (
              <>
                <ChevronDown size={16} />
                Show Advanced Settings
              </>
            )}
          </button>
        </div>

        {showAdvancedSettings && availableThemes && (
          <div className={styles.advancedSettings}>
            <h3 className={styles.advancedTitle}>
              <Settings size={20} />
              Theme Settings
            </h3>
            
            <ThemeSelector
              title="Gray Themes"
              themes={availableThemes.grayThemes || []}
              selectedTheme={grayTheme}
              onThemeChange={(themeId) => {
                console.log('🔴 Gray theme changing to:', themeId);
                setGrayTheme(themeId);
              }}
            />
            
            <ThemeSelector
              title="Background Themes"
              themes={availableThemes.backgroundThemes || []}
              selectedTheme={backgroundTheme}
              onThemeChange={(themeId) => {
                console.log('🔵 Background theme changing to:', themeId);
                setBackgroundTheme(themeId);
              }}
            />
          </div>
        )}

        <button
          className={`${styles.button} ${styles.buttonPrimary}`}
          onClick={handleGenerateSystem}
          disabled={isLoading}
        >
          {isLoading ? 'Generating System...' : 'Generate Complete Color System'}
        </button>
      </div>

      {error && (
        <div className={styles.error}>
          <strong>Error:</strong> {error}
        </div>
      )}

      {colorSystem && (
        <>
          <div className={styles.section}>
            <h2 className={styles.title}>
              <Rainbow size={24} />
              Generated Color System
            </h2>
            <ColorSystemDisplay 
              key={`${colorSystem.data?.sessionId}-${primaryColor}-${secondaryColor}-${grayTheme}-${backgroundTheme}`}
              colorSystem={colorSystem}
              primaryColor={primaryColor}
              secondaryColor={secondaryColor}
              grayTheme={grayTheme}
              backgroundTheme={backgroundTheme}
            />
          </div>

          <div className={styles.section}>
            <h2 className={styles.title}>
              <Upload size={24} />
              Export Options
            </h2>
            <ExportPanel sessionId={colorSystem.data.sessionId} />
          </div>
        </>
      )}
    </div>
  );
}