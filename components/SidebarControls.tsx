
import React from 'react';
import { BannerConfig, AVAILABLE_ICONS } from '../types';
import { GoogleGenAI } from '@google/genai';

interface SidebarControlsProps {
  config: BannerConfig;
  setConfig: React.Dispatch<React.SetStateAction<BannerConfig>>;
}

const SidebarControls: React.FC<SidebarControlsProps> = ({ config, setConfig }) => {
  const [isGenerating, setIsGenerating] = React.useState(false);

  const updateConfig = (key: keyof BannerConfig, value: any) => {
    setConfig(prev => ({ ...prev, [key]: value }));
  };

  const generateAITitle = async () => {
    setIsGenerating(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Suggest one professional short LinkedIn headline for someone named ${config.name} with these skills: ${config.skills}. Return ONLY the text string, no quotes.`,
      });
      
      const suggestion = response.text?.trim();
      if (suggestion) {
        updateConfig('title', suggestion);
      }
    } catch (err) {
      console.error("AI Generation failed:", err);
    } finally {
      setIsGenerating(false);
    }
  };

  const toggleIcon = (id: string) => {
    const newIcons = config.activeIcons.includes(id)
      ? config.activeIcons.filter(i => i !== id)
      : [...config.activeIcons, id];
    updateConfig('activeIcons', newIcons);
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden flex flex-col max-h-[calc(100vh-160px)]">
      <div className="p-4 bg-slate-50 border-b border-slate-200">
        <h2 className="font-bold text-slate-800 flex items-center gap-2">
          <svg className="w-5 h-5 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
          </svg>
          Banner Editor
        </h2>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-8 custom-scrollbar">
        {/* Basic Info */}
        <section className="space-y-4">
          <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest">Profile Identity</label>
          
          <div className="space-y-3">
            <div>
              <label className="block text-sm font-medium text-slate-600 mb-1">Full Name</label>
              <input 
                type="text" 
                value={config.name}
                onChange={(e) => updateConfig('name', e.target.value)}
                className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all outline-none"
                placeholder="E.g. John Doe"
              />
            </div>
            
            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="block text-sm font-medium text-slate-600">Professional Title</label>
                <button 
                  onClick={generateAITitle}
                  disabled={isGenerating}
                  className="text-[10px] font-bold text-indigo-600 hover:text-indigo-800 flex items-center gap-1 bg-indigo-50 px-2 py-0.5 rounded uppercase tracking-tighter disabled:opacity-50 transition-colors"
                >
                  <svg className={`w-3 h-3 ${isGenerating ? 'animate-spin' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                  Suggest with AI
                </button>
              </div>
              <input 
                type="text" 
                value={config.title}
                onChange={(e) => updateConfig('title', e.target.value)}
                className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all outline-none"
                placeholder="E.g. Senior Software Architect"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-600 mb-1">Skills Line</label>
              <textarea 
                value={config.skills}
                onChange={(e) => updateConfig('skills', e.target.value)}
                className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all outline-none resize-none h-20 text-sm"
                placeholder="Skills separated by |"
              />
            </div>
          </div>
        </section>

        {/* Visual Styles */}
        <section className="space-y-4">
          <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest">Visual Aesthetics</label>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-600 mb-1">Start Color</label>
              <div className="flex gap-2">
                <input 
                  type="color" 
                  value={config.primaryColor}
                  onChange={(e) => updateConfig('primaryColor', e.target.value)}
                  className="w-10 h-10 p-0 border-0 bg-transparent cursor-pointer rounded overflow-hidden"
                />
                <input 
                    type="text"
                    value={config.primaryColor.toUpperCase()}
                    onChange={(e) => updateConfig('primaryColor', e.target.value)}
                    className="w-full text-[10px] font-mono px-2 py-1 bg-slate-100 rounded border border-slate-200 outline-none"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-600 mb-1">End Color</label>
              <div className="flex gap-2">
                <input 
                  type="color" 
                  value={config.secondaryColor}
                  onChange={(e) => updateConfig('secondaryColor', e.target.value)}
                  className="w-10 h-10 p-0 border-0 bg-transparent cursor-pointer rounded overflow-hidden"
                />
                <input 
                    type="text"
                    value={config.secondaryColor.toUpperCase()}
                    onChange={(e) => updateConfig('secondaryColor', e.target.value)}
                    className="w-full text-[10px] font-mono px-2 py-1 bg-slate-100 rounded border border-slate-200 outline-none"
                />
              </div>
            </div>
            <div className="col-span-2">
              <label className="block text-sm font-medium text-slate-600 mb-1">Accent & Icons Color</label>
              <div className="flex gap-2">
                <input 
                  type="color" 
                  value={config.accentColor}
                  onChange={(e) => updateConfig('accentColor', e.target.value)}
                  className="w-10 h-10 p-0 border-0 bg-transparent cursor-pointer rounded overflow-hidden"
                />
                <input 
                    type="text"
                    value={config.accentColor.toUpperCase()}
                    onChange={(e) => updateConfig('accentColor', e.target.value)}
                    className="w-full text-[10px] font-mono px-2 py-1 bg-slate-100 rounded border border-slate-200 outline-none"
                />
              </div>
            </div>
          </div>

          <div className="space-y-4 pt-2">
             <div>
                <label className="flex items-center justify-between text-sm font-medium text-slate-600 mb-2">
                    <span>Gradient Angle</span>
                    <span className="text-xs text-slate-400 font-mono">{config.gradientAngle}°</span>
                </label>
                <input 
                    type="range" min="0" max="360" 
                    value={config.gradientAngle} 
                    onChange={(e) => updateConfig('gradientAngle', Number(e.target.value))}
                    className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                />
             </div>
             
             <div>
                <label className="flex items-center justify-between text-sm font-medium text-slate-600 mb-2">
                    <span>Glow Intensity</span>
                    <span className="text-xs text-slate-400 font-mono">{Math.round(config.glowIntensity * 100)}%</span>
                </label>
                <input 
                    type="range" min="0" max="1" step="0.05"
                    value={config.glowIntensity} 
                    onChange={(e) => updateConfig('glowIntensity', Number(e.target.value))}
                    className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                />
             </div>

             <div>
                <label className="flex items-center justify-between text-sm font-medium text-slate-600 mb-2">
                    <span>Shape Opacity</span>
                    <span className="text-xs text-slate-400 font-mono">{Math.round(config.shapeOpacity * 100)}%</span>
                </label>
                <input 
                    type="range" min="0" max="0.5" step="0.01"
                    value={config.shapeOpacity} 
                    onChange={(e) => updateConfig('shapeOpacity', Number(e.target.value))}
                    className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                />
             </div>
          </div>
        </section>

        {/* Icon Management */}
        <section className="space-y-4 pb-4">
          <div className="flex items-center justify-between">
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest">Tech Stack Icons</label>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold text-slate-500 uppercase">Visible</span>
              <button 
                onClick={() => updateConfig('showIcons', !config.showIcons)}
                className={`w-9 h-5 rounded-full relative transition-colors ${config.showIcons ? 'bg-indigo-600' : 'bg-slate-300'}`}
              >
                <div className={`absolute top-1 w-3 h-3 rounded-full bg-white transition-all ${config.showIcons ? 'right-1' : 'left-1'}`} />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            {AVAILABLE_ICONS.map(icon => (
              <button
                key={icon.id}
                onClick={() => toggleIcon(icon.id)}
                disabled={!config.showIcons}
                className={`px-3 py-2 rounded-lg border text-xs font-semibold transition-all flex items-center justify-between ${
                  config.activeIcons.includes(icon.id) && config.showIcons
                    ? 'bg-indigo-50 border-indigo-200 text-indigo-700 shadow-sm'
                    : 'bg-white border-slate-200 text-slate-500 opacity-60 hover:opacity-100 disabled:opacity-30'
                }`}
              >
                {icon.label}
                {config.activeIcons.includes(icon.id) && <svg className="w-3 h-3 text-indigo-600" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>}
              </button>
            ))}
          </div>
        </section>
      </div>
      
      <div className="p-4 bg-slate-50 border-t border-slate-200">
        <p className="text-[10px] text-center text-slate-400 uppercase font-bold tracking-widest">Pro Assets • Export Ready</p>
      </div>
    </div>
  );
};

export default SidebarControls;
