'use client';

import { useState } from 'react';
import styles from './APITester.module.css';
import { colorsAPI } from '@/lib/colors-api';
import { Plug, CheckCircle, XCircle } from 'lucide-react';

export default function APITester() {
  const [isConnected, setIsConnected] = useState<boolean | null>(null);
  const [apiInfo, setApiInfo] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);

  const testConnection = async () => {
    setIsLoading(true);
    try {
      const connected = await colorsAPI.testConnection();
      setIsConnected(connected);
      
      if (connected) {
        const info = await colorsAPI.getApiInfo();
        setApiInfo(info);
      }
    } catch (error) {
      setIsConnected(false);
      console.error('Connection test failed:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={styles.apiTester}>
      <div className={styles.header}>
        <h3 className={styles.title}>
          <Plug size={20} />
          API Connection Test
        </h3>
        <button 
          onClick={testConnection}
          disabled={isLoading}
          className={`${styles.button} ${styles.buttonTest}`}
        >
          {isLoading ? 'Testing...' : 'Test Connection'}
        </button>
      </div>

      {isConnected !== null && (
        <div className={`${styles.status} ${isConnected ? styles.statusSuccess : styles.statusError}`}>
          {isConnected ? (
            <>
              <CheckCircle size={20} className={styles.statusIcon} />
              <span>Connected to Colors API successfully!</span>
            </>
          ) : (
            <>
              <XCircle size={20} className={styles.statusIcon} />
              <span>Failed to connect to Colors API</span>
            </>
          )}
        </div>
      )}

      {apiInfo && (
        <div className={styles.apiInfo}>
          <h4 className={styles.infoTitle}>API Information</h4>
          <div className={styles.infoGrid}>
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>Name:</span>
              <span className={styles.infoValue}>{apiInfo.name}</span>
            </div>
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>Version:</span>
              <span className={styles.infoValue}>{apiInfo.version}</span>
            </div>
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>Description:</span>
              <span className={styles.infoValue}>{apiInfo.description}</span>
            </div>
          </div>
          
          {apiInfo.features && (
            <div className={styles.features}>
              <h5 className={styles.featuresTitle}>Features:</h5>
              <ul className={styles.featuresList}>
                {apiInfo.features.map((feature: string, index: number) => (
                  <li key={index} className={styles.featureItem}>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
}