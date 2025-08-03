'use client';

import { useState } from 'react';
import styles from './ExportPanel.module.css';
import { colorsAPI, ExportOptions } from '@/lib/colors-api';
import { FileCode, FileJson, Download, Copy, Upload, Settings, Palette, Code, Database, Figma, FileSpreadsheet } from 'lucide-react';

interface ExportPanelProps {
  sessionId: string;
}

const EXPORT_FORMATS = [
  { value: 'css', label: 'CSS Variables', description: 'Ready-to-use CSS custom properties', icon: FileCode },
  { value: 'scss', label: 'SCSS Variables', description: 'Sass/SCSS variable declarations', icon: Code },
  { value: 'json', label: 'JSON', description: 'Structured data format', icon: FileJson },
  { value: 'figma', label: 'Figma Tokens', description: 'Design tokens for Figma', icon: Figma },
  { value: 'tailwind', label: 'Tailwind Config', description: 'Tailwind CSS configuration', icon: Palette },
  { value: 'csv', label: 'CSV', description: 'Spreadsheet-compatible format', icon: FileSpreadsheet },
] as const;

export default function ExportPanel({ sessionId }: ExportPanelProps) {
  const [selectedFormat, setSelectedFormat] = useState<'css' | 'scss' | 'json' | 'figma' | 'tailwind' | 'csv'>('css');
  const [exportOptions, setExportOptions] = useState<ExportOptions>({
    prefix: '--',
    caseStyle: 'snake_case',
    mode: 'both',
    structure: 'sections',
  });
  const [isExporting, setIsExporting] = useState(false);
  const [exportResult, setExportResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleExport = async () => {
    setIsExporting(true);
    setError(null);
    setExportResult(null);

    try {
      const result = await colorsAPI.exportColors(sessionId, selectedFormat, exportOptions);
      
      if (typeof result === 'string') {
        setExportResult(result);
      } else {
        setExportResult(JSON.stringify(result, null, 2));
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to export colors');
    } finally {
      setIsExporting(false);
    }
  };

  const handleDownload = () => {
    if (!exportResult) return;

    const blob = new Blob([exportResult], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `colors.${selectedFormat}`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleCopy = async () => {
    if (!exportResult) return;
    
    try {
      await navigator.clipboard.writeText(exportResult);
      // You could add a toast notification here
    } catch (err) {
      console.error('Failed to copy to clipboard:', err);
    }
  };

  return (
    <div className={styles.exportPanel}>
      <div className={styles.options}>
        <div className={styles.section}>
          <h4 className={styles.sectionTitle}>
            <Upload size={18} />
            Export Format
          </h4>
          <div className={styles.formatGrid}>
            {EXPORT_FORMATS.map((format) => (
              <label 
                key={format.value}
                className={`${styles.formatOption} ${
                  selectedFormat === format.value ? styles.formatOptionSelected : ''
                }`}
              >
                <input
                  type="radio"
                  name="format"
                  value={format.value}
                  checked={selectedFormat === format.value}
                  onChange={(e) => setSelectedFormat(e.target.value as any)}
                  className={styles.formatRadio}
                />
                <div className={styles.formatContent}>
                  <div className={styles.formatLabel}>
                    <format.icon size={20} />
                    {format.label}
                  </div>
                  <div className={styles.formatDescription}>{format.description}</div>
                </div>
              </label>
            ))}
          </div>
        </div>

        <div className={styles.section}>
          <h4 className={styles.sectionTitle}>
            <Settings size={18} />
            Export Options
          </h4>
          <div className={styles.settingsGrid}>
            <div className={styles.setting}>
              <label className={styles.settingLabel}>Variable Prefix:</label>
              <input
                type="text"
                value={exportOptions.prefix}
                onChange={(e) => setExportOptions(prev => ({ ...prev, prefix: e.target.value }))}
                className={styles.settingInput}
                placeholder="--"
              />
            </div>

            <div className={styles.setting}>
              <label className={styles.settingLabel}>Case Style:</label>
              <select
                value={exportOptions.caseStyle}
                onChange={(e) => setExportOptions(prev => ({ ...prev, caseStyle: e.target.value as 'snake_case' | 'camelCase' }))}
                className={styles.settingSelect}
              >
                <option value="snake_case">snake_case</option>
                <option value="camelCase">camelCase</option>
              </select>
            </div>

            <div className={styles.setting}>
              <label className={styles.settingLabel}>Color Mode:</label>
              <select
                value={exportOptions.mode}
                onChange={(e) => setExportOptions(prev => ({ ...prev, mode: e.target.value as 'light' | 'dark' | 'both' }))}
                className={styles.settingSelect}
              >
                <option value="both">Both (Light & Dark)</option>
                <option value="light">Light Mode Only</option>
                <option value="dark">Dark Mode Only</option>
              </select>
            </div>

            {selectedFormat === 'json' && (
              <div className={styles.setting}>
                <label className={styles.settingLabel}>JSON Structure:</label>
                <select
                  value={exportOptions.structure}
                  onChange={(e) => setExportOptions(prev => ({ ...prev, structure: e.target.value as 'sections' | 'themes' }))}
                  className={styles.settingSelect}
                >
                  <option value="sections">By Sections</option>
                  <option value="themes">By Themes</option>
                </select>
              </div>
            )}
          </div>
        </div>

        <div className={styles.actions}>
          <button
            onClick={handleExport}
            disabled={isExporting}
            className={`${styles.button} ${styles.buttonPrimary}`}
          >
            {isExporting ? 'Exporting...' : `Export as ${selectedFormat.toUpperCase()}`}
          </button>
        </div>
      </div>

      {error && (
        <div className={styles.error}>
          <strong>Error:</strong> {error}
        </div>
      )}

      {exportResult && (
        <div className={styles.result}>
          <div className={styles.resultHeader}>
            <h4 className={styles.resultTitle}>
              <FileCode size={16} />
              Export Result
            </h4>
            <div className={styles.resultActions}>
              <button
                onClick={handleCopy}
                className={`${styles.button} ${styles.buttonSecondary}`}
              >
                <Copy size={16} />
                Copy
              </button>
              <button
                onClick={handleDownload}
                className={`${styles.button} ${styles.buttonSecondary}`}
              >
                <Download size={16} />
                Download
              </button>
            </div>
          </div>
          <pre className={styles.resultContent}>
            <code>{exportResult}</code>
          </pre>
        </div>
      )}
    </div>
  );
}