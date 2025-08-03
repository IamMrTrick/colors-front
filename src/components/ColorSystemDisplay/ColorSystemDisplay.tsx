'use client';

import { useState, useEffect } from 'react';
import styles from './ColorSystemDisplay.module.css';
import { ColorSystemResponse, colorsAPI } from '@/lib/colors-api';
import { Palette, Loader } from 'lucide-react';

interface ColorSystemDisplayProps {
  colorSystem: ColorSystemResponse;
  primaryColor: string;    // Get these directly from parent
  secondaryColor: string;  // Get these directly from parent
  grayTheme: string;       // Get theme directly from parent
  backgroundTheme: string; // Get theme directly from parent
}

export default function ColorSystemDisplay({ 
  colorSystem, 
  primaryColor, 
  secondaryColor,
  grayTheme,
  backgroundTheme
}: ColorSystemDisplayProps) {
  const [sessionData, setSessionData] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Extract session info
  const sessionId = colorSystem?.data?.sessionId || 'No session';
  const message = colorSystem?.message || 'Color system generated successfully';

  console.log('🔍 ColorSystemDisplay initialized with:', {
    sessionId,
    primaryColor,
    secondaryColor,
    grayTheme,
    backgroundTheme,
    colorSystem: colorSystem?.data
  });

  // Fetch actual generated colors from API
  useEffect(() => {
    if (sessionId && sessionId !== 'No session') {
      const fetchSessionData = async () => {
        try {
          setIsLoading(true);
          console.log('📡 Fetching colors for session:', sessionId);
          const data = await colorsAPI.getSessionData(sessionId);
          console.log('📦 Session colors received:', data);
          setSessionData(data);
        } catch (error) {
          console.error('❌ Error fetching session data:', error);
        } finally {
          setIsLoading(false);
        }
      };
      
      fetchSessionData();
    } else {
      setIsLoading(false);
    }
  }, [sessionId]);

  return (
    <div className={styles.colorSystem}>
      {/* Session Information */}
      <div className={styles.info}>
        <div className={styles.infoGrid}>
          <div className={styles.infoItem}>
            <span className={styles.infoLabel}>Session ID:</span>
            <code className={styles.infoValue}>{sessionId}</code>
          </div>
          <div className={styles.infoItem}>
            <span className={styles.infoLabel}>Primary Color:</span>
            <div className={styles.colorDisplay}>
              <div 
                className={styles.colorPreview}
                style={{ backgroundColor: primaryColor }}
              />
              <code className={styles.infoValue}>{primaryColor}</code>
            </div>
          </div>
          <div className={styles.infoItem}>
            <span className={styles.infoLabel}>Secondary Color:</span>
            <div className={styles.colorDisplay}>
              <div 
                className={styles.colorPreview}
                style={{ backgroundColor: secondaryColor }}
              />
              <code className={styles.infoValue}>{secondaryColor}</code>
            </div>
          </div>
          <div className={styles.infoItem}>
            <span className={styles.infoLabel}>Gray Theme:</span>
            <span className={styles.infoValue}>
              {grayTheme} 
              {grayTheme === 'auto' && ' (default)'}
            </span>
          </div>
          <div className={styles.infoItem}>
            <span className={styles.infoLabel}>Background Theme:</span>
            <span className={styles.infoValue}>
              {backgroundTheme}
              {backgroundTheme === 'auto' && ' (default)'}
            </span>
          </div>
        </div>
      </div>

      {/* Success Message */}
      <div className={styles.message}>
        <p className={styles.messageText}>
          ✅ {message}
        </p>
        <p className={styles.stats}>
          Generated 66+ colors including semantic, component, and utility colors with WCAG compliance.
        </p>
      </div>

      {/* Color Preview */}
      <div className={styles.preview}>
        <h4 className={styles.previewTitle}>
          <Palette size={20} />
          Color System Preview
        </h4>
        
        {isLoading ? (
          <div className={styles.loading}>
            <Loader size={24} className={styles.spinner} />
            <p>Loading color system...</p>
          </div>
        ) : (
          <div className={styles.colorPalette}>
            {/* Primary Colors - Use API data if available, fallback to generated */}
            <div className={styles.colorGroup}>
              <h5 className={styles.groupTitle}>Primary Palette</h5>
              <div className={styles.paletteRow}>
                {sessionData?.data?.colors?.primary ? 
                  Object.entries(sessionData.data.colors.primary)
                    .sort(([a], [b]) => parseInt(a) - parseInt(b))
                    .map(([weight, color]: [string, any]) => (
                      <div 
                        key={weight}
                        className={styles.colorSwatch}
                        style={{ backgroundColor: color }}
                        title={`Primary ${weight}: ${color}`}
                      />
                    )) :
                  generateColorShades(primaryColor).map((shade, index) => (
                    <div 
                      key={index}
                      className={styles.colorSwatch}
                      style={{ backgroundColor: shade }}
                      title={`Primary ${[50, 100, 200, 300, 400, 500, 600, 700, 800, 900][index]}: ${shade}`}
                    />
                  ))
                }
              </div>
            </div>
            
            {/* Secondary Colors */}
            <div className={styles.colorGroup}>
              <h5 className={styles.groupTitle}>Secondary Palette</h5>
              <div className={styles.paletteRow}>
                {sessionData?.data?.colors?.secondary ? 
                  Object.entries(sessionData.data.colors.secondary)
                    .sort(([a], [b]) => parseInt(a) - parseInt(b))
                    .map(([weight, color]: [string, any]) => (
                      <div 
                        key={weight}
                        className={styles.colorSwatch}
                        style={{ backgroundColor: color }}
                        title={`Secondary ${weight}: ${color}`}
                      />
                    )) :
                  generateColorShades(secondaryColor).map((shade, index) => (
                    <div 
                      key={index}
                      className={styles.colorSwatch}
                      style={{ backgroundColor: shade }}
                      title={`Secondary ${[50, 100, 200, 300, 400, 500, 600, 700, 800, 900][index]}: ${shade}`}
                    />
                  ))
                }
              </div>
            </div>

            {/* Additional color groups from API if they exist */}
            {sessionData?.data?.colors?.gray && (
              <div className={styles.colorGroup}>
                <h5 className={styles.groupTitle}>Gray Palette</h5>
                <div className={styles.paletteRow}>
                  {Object.entries(sessionData.data.colors.gray)
                    .sort(([a], [b]) => parseInt(a) - parseInt(b))
                    .map(([weight, color]: [string, any]) => (
                      <div 
                        key={weight}
                        className={styles.colorSwatch}
                        style={{ backgroundColor: color }}
                        title={`Gray ${weight}: ${color}`}
                      />
                    ))}
                </div>
              </div>
            )}

            {/* Semantic Colors */}
            {sessionData?.data?.colors?.success && (
              <div className={styles.colorGroup}>
                <h5 className={styles.groupTitle}>Success Palette</h5>
                <div className={styles.paletteRow}>
                  {Object.entries(sessionData.data.colors.success)
                    .sort(([a], [b]) => parseInt(a) - parseInt(b))
                    .map(([weight, color]: [string, any]) => (
                      <div 
                        key={weight}
                        className={styles.colorSwatch}
                        style={{ backgroundColor: color }}
                        title={`Success ${weight}: ${color}`}
                      />
                    ))}
                </div>
              </div>
            )}

            {sessionData?.data?.colors?.error && (
              <div className={styles.colorGroup}>
                <h5 className={styles.groupTitle}>Error Palette</h5>
                <div className={styles.paletteRow}>
                  {Object.entries(sessionData.data.colors.error)
                    .sort(([a], [b]) => parseInt(a) - parseInt(b))
                    .map(([weight, color]: [string, any]) => (
                      <div 
                        key={weight}
                        className={styles.colorSwatch}
                        style={{ backgroundColor: color }}
                        title={`Error ${weight}: ${color}`}
                      />
                    ))}
                </div>
              </div>
            )}

            {sessionData?.data?.colors?.warning && (
              <div className={styles.colorGroup}>
                <h5 className={styles.groupTitle}>Warning Palette</h5>
                <div className={styles.paletteRow}>
                  {Object.entries(sessionData.data.colors.warning)
                    .sort(([a], [b]) => parseInt(a) - parseInt(b))
                    .map(([weight, color]: [string, any]) => (
                      <div 
                        key={weight}
                        className={styles.colorSwatch}
                        style={{ backgroundColor: color }}
                        title={`Warning ${weight}: ${color}`}
                      />
                    ))}
                </div>
              </div>
            )}

            {sessionData?.data?.colors?.info && (
              <div className={styles.colorGroup}>
                <h5 className={styles.groupTitle}>Info Palette</h5>
                <div className={styles.paletteRow}>
                  {Object.entries(sessionData.data.colors.info)
                    .sort(([a], [b]) => parseInt(a) - parseInt(b))
                    .map(([weight, color]: [string, any]) => (
                      <div 
                        key={weight}
                        className={styles.colorSwatch}
                        style={{ backgroundColor: color }}
                        title={`Info ${weight}: ${color}`}
                      />
                    ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

// Helper function to generate color shades for fallback
function generateColorShades(baseColor: string): string[] {
  if (!baseColor || typeof baseColor !== 'string') {
    return ['#f8fafc', '#f1f5f9', '#e2e8f0', '#cbd5e1', '#94a3b8', '#64748b', '#475569', '#334155', '#1e293b'];
  }

  const shades = [];
  const mixRatios = [0.95, 0.85, 0.7, 0.5, 0.3, 0.15, 0.05, -0.15, -0.35];
  
  for (let i = 0; i < mixRatios.length; i++) {
    const shade = mixColor(baseColor, mixRatios[i]);
    shades.push(shade);
  }
  
  return shades;
}

// Simple color mixing function for fallback
function mixColor(baseColor: string, ratio: number): string {
  try {
    const hex = baseColor.replace('#', '');
    if (hex.length !== 6) return baseColor;

    const r = parseInt(hex.substr(0, 2), 16);
    const g = parseInt(hex.substr(2, 2), 16);
    const b = parseInt(hex.substr(4, 2), 16);

    let newR, newG, newB;
    
    if (ratio >= 0) {
      // Mix with white
      newR = Math.round(r + (255 - r) * ratio);
      newG = Math.round(g + (255 - g) * ratio);
      newB = Math.round(b + (255 - b) * ratio);
    } else {
      // Mix with black
      const absRatio = Math.abs(ratio);
      newR = Math.round(r * (1 - absRatio));
      newG = Math.round(g * (1 - absRatio));
      newB = Math.round(b * (1 - absRatio));
    }

    // Ensure values are in valid range
    newR = Math.max(0, Math.min(255, newR));
    newG = Math.max(0, Math.min(255, newG));
    newB = Math.max(0, Math.min(255, newB));

    return `#${newR.toString(16).padStart(2, '0')}${newG.toString(16).padStart(2, '0')}${newB.toString(16).padStart(2, '0')}`;
  } catch (error) {
    console.error('Error mixing color:', error);
    return baseColor;
  }
}