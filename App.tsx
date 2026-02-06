
import React, { useState, useRef } from 'react';
import { BannerConfig, INITIAL_CONFIG } from './types';
import BannerPreview from './components/BannerPreview';
import SidebarControls from './components/SidebarControls';
import Header from './components/Header';
import { toPng } from 'html-to-image';

const App: React.FC = () => {
  const [config, setConfig] = useState<BannerConfig>(INITIAL_CONFIG);
  const bannerRef = useRef<HTMLDivElement>(null);
  const [isExporting, setIsExporting] = useState(false);

  const handleExport = async () => {
    if (!bannerRef.current) return;
    
    setIsExporting(true);
    try {
      // Export at higher resolution for quality
      const dataUrl = await toPng(bannerRef.current, {
        canvasWidth: 1584,
        canvasHeight: 396,
        pixelRatio: 2,
      });
      
      const link = document.createElement('a');
      link.download = `linkedin-banner-${config.name.toLowerCase().replace(/\s+/g, '-')}.png`;
      link.href = dataUrl;
      link.click();
    } catch (err) {
      console.error('Failed to export banner:', err);
      alert('Could not export banner. Please try again.');
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Header onExport={handleExport} isExporting={isExporting} />
      
      <main className="flex-1 flex flex-col lg:flex-row gap-6 p-4 md:p-8 max-w-7xl mx-auto w-full">
        <div className="flex-1 flex flex-col gap-6">
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-200">
            <div className="p-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
              <h2 className="font-semibold text-slate-700">Preview (1584 x 396)</h2>
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <span className="w-2 h-2 rounded-full bg-green-500"></span>
                LinkedIn Scale Mode
              </div>
            </div>
            
            <div className="p-4 md:p-8 flex items-center justify-center bg-slate-100">
              <BannerPreview config={config} ref={bannerRef} />
            </div>
            
            <div className="p-6 bg-white border-t border-slate-200">
              <div className="flex items-start gap-4 p-4 bg-blue-50 rounded-lg border border-blue-100">
                <svg className="w-6 h-6 text-blue-500 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <div>
                  <h3 className="text-sm font-semibold text-blue-900">Safety Tip</h3>
                  <p className="text-sm text-blue-800 leading-relaxed">
                    The left side of the banner is intentionally left clear to account for your LinkedIn profile picture. 
                    Place your most important content in the center and right regions.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <aside className="w-full lg:w-96 shrink-0">
          <SidebarControls config={config} setConfig={setConfig} />
        </aside>
      </main>

      <footer className="p-6 text-center text-slate-500 text-sm">
        <p>&copy; 2024 Banner Studio — Professional LinkedIn Assets</p>
      </footer>
    </div>
  );
};

export default App;
