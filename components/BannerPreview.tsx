
import React, { forwardRef } from 'react';
import { BannerConfig, AVAILABLE_ICONS } from '../types';

interface BannerPreviewProps {
  config: BannerConfig;
}

const BannerPreview = forwardRef<HTMLDivElement, BannerPreviewProps>(({ config }, ref) => {
  const gradientStyle = {
    background: `linear-gradient(${config.gradientAngle}deg, ${config.primaryColor} 0%, ${config.secondaryColor} 100%)`,
  };

  return (
    <div 
      className="relative w-full overflow-hidden shadow-2xl rounded"
      style={{ aspectRatio: '1584 / 396', maxWidth: '100%' }}
    >
      <div 
        ref={ref}
        id="banner-canvas"
        className="absolute inset-0 w-full h-full flex flex-col justify-center overflow-hidden"
        style={gradientStyle}
      >
        {/* Subtle Mesh Noise Texture */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/carbon-fibre.png")' }}></div>

        {/* Abstract Background Elements */}
        <div 
          className="absolute -top-1/2 -right-1/4 w-[80%] h-[200%] rounded-full blur-[120px] pointer-events-none transition-opacity duration-1000"
          style={{ 
            background: `radial-gradient(circle, ${config.accentColor} 0%, transparent 70%)`,
            opacity: config.glowIntensity,
          }}
        />
        
        <div 
          className="absolute top-1/4 -right-20 w-96 h-96 border-[40px] border-white/5 rounded-full rotate-45 pointer-events-none"
          style={{ opacity: config.shapeOpacity }}
        />
        
        <div 
          className="absolute -bottom-20 right-1/4 w-64 h-64 bg-white/10 rounded-3xl rotate-12 pointer-events-none"
          style={{ opacity: config.shapeOpacity }}
        />

        {/* Safe Area Guide Line (Subtle) */}
        <div className="absolute left-[30%] top-0 bottom-0 w-px bg-white/5 pointer-events-none"></div>

        {/* Content Section */}
        <div className="relative z-10 pl-[35%] pr-12 md:pr-24 flex flex-col gap-2">
          <div className="flex flex-col gap-1">
             {/* Name */}
            <h1 
              className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight transition-all duration-300 drop-shadow-lg"
              style={{ color: config.textColor }}
            >
              {config.name}
            </h1>
            
            {/* Title */}
            <div className="flex items-center gap-3">
              <div 
                className="h-px w-12"
                style={{ backgroundColor: `${config.accentColor}66` }}
              ></div>
              <h2 
                className="text-lg md:text-xl font-medium tracking-wide"
                style={{ color: `${config.textColor}CC` }}
              >
                {config.title}
              </h2>
            </div>
          </div>

          {/* Skills */}
          <p 
            className="text-sm md:text-base font-light opacity-80 mt-2 flex items-center gap-2"
            style={{ color: config.textColor }}
          >
            {config.skills}
          </p>

          {/* Icons Grid */}
          {config.showIcons && (
            <div className="flex items-center gap-4 mt-6">
              {config.activeIcons.map((iconId) => {
                const iconDef = AVAILABLE_ICONS.find(i => i.id === iconId);
                return (
                  <div 
                    key={iconId}
                    className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-500 hover:scale-110 group"
                    style={{ 
                      backgroundColor: `${config.accentColor}15`,
                      border: `1px solid ${config.accentColor}33`,
                      backdropFilter: 'blur(8px)'
                    }}
                  >
                    {iconDef?.svgPath ? (
                      <svg 
                        className="w-5 h-5 transition-colors duration-300" 
                        viewBox="0 0 24 24" 
                        fill={config.accentColor}
                      >
                        <path d={iconDef.svgPath} />
                      </svg>
                    ) : (
                      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke={config.accentColor} strokeWidth="2">
                        <circle cx="12" cy="12" r="10" />
                        <path d="M12 8v8M8 12h8" />
                      </svg>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Decorative Particles */}
        <div className="absolute top-10 right-20 w-2 h-2 rounded-full bg-white/20 animate-pulse"></div>
        <div className="absolute bottom-20 right-40 w-1 h-1 rounded-full bg-white/10 animate-pulse" style={{ animationDelay: '1s' }}></div>

        {/* Bottom Accent Line */}
        <div 
            className="absolute bottom-0 left-0 h-1 w-full"
            style={{ 
                background: `linear-gradient(to right, transparent, ${config.accentColor}88, transparent)`,
                opacity: config.glowIntensity
            }}
        />
      </div>
    </div>
  );
});

BannerPreview.displayName = 'BannerPreview';

export default BannerPreview;
