import React, { useState } from 'react';
import { AppConfig, AppPlatform } from '../types';
import { Wifi, Battery, Signal, ChevronLeft, Share, MoreHorizontal, WifiOff } from 'lucide-react';

interface DevicePreviewProps {
  config: AppConfig;
  previewUrl: string;
}

export const DevicePreview: React.FC<DevicePreviewProps> = ({ config, previewUrl }) => {
  const [isOffline, setIsOffline] = useState(false);
  const isIOS = config.platforms === AppPlatform.iOS || config.platforms === AppPlatform.Both;
  
  const safeUrl = previewUrl.startsWith('http') ? previewUrl : `https://${previewUrl}`;

  return (
    <div className="flex flex-col items-center justify-center h-full w-full p-8 relative">
      {/* Phone Frame */}
      <div 
        className="relative bg-slate-900 rounded-[3rem] border-8 border-slate-800 shadow-2xl overflow-hidden"
        style={{ width: '375px', height: '812px', boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)' }}
      >
        {/* Dynamic Island / Notch */}
        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-32 h-7 bg-black rounded-b-2xl z-20"></div>

        {/* Status Bar */}
        <div className="w-full h-12 bg-slate-100 flex justify-between items-center px-6 pt-2 z-10 relative text-black text-xs font-bold transition-colors">
          <span>9:41</span>
          <div className="flex gap-1.5 items-center">
            {/* Clickable area to toggle offline mode simulation */}
            <div 
              className="flex gap-1.5 cursor-pointer hover:opacity-70 transition-opacity" 
              onClick={() => setIsOffline(!isOffline)}
              title="Toggle Offline Simulation"
            >
              <Signal size={14} className={isOffline ? 'text-slate-400' : ''} />
              {isOffline ? (
                <WifiOff size={14} className="text-red-500" />
              ) : (
                <Wifi size={14} />
              )}
            </div>
            <Battery size={14} />
          </div>
        </div>

        {/* Native Navigation Bar (Optional based on config) */}
        {config.features.nativeNav && (
          <div 
            className="w-full h-14 flex items-center justify-between px-4 z-10 relative shadow-sm transition-colors duration-300"
            style={{ backgroundColor: config.primaryColor, color: '#fff' }}
          >
            <ChevronLeft className="cursor-pointer hover:opacity-80" />
            <span className="font-semibold truncate max-w-[200px]">{config.appName}</span>
            <div className="flex gap-3">
              <Share size={20} className="cursor-pointer hover:opacity-80" />
              <MoreHorizontal size={20} className="cursor-pointer hover:opacity-80" />
            </div>
          </div>
        )}

        {/* Web View Content Area */}
        <div className="w-full h-full bg-white relative">
           {/* Offline Page Simulation */}
           {isOffline && config.offlinePage.enabled ? (
             <div 
               className="absolute inset-0 z-40 flex flex-col items-center justify-center p-8 text-center"
               style={{ 
                 backgroundColor: config.offlinePage.backgroundColor,
                 backgroundImage: config.offlinePage.imageUrl ? `url(${config.offlinePage.imageUrl})` : 'none',
                 backgroundSize: 'cover',
                 backgroundPosition: 'center',
                 color: config.offlinePage.textColor || '#ffffff'
               }}
             >
               {/* Readability overlay if image is present */}
               {config.offlinePage.imageUrl && <div className="absolute inset-0 bg-black/50 z-0" />}
               
               <div className="relative z-10 animate-in zoom-in-95 duration-300">
                  <WifiOff size={48} className="mx-auto mb-6 opacity-90" />
                  <h2 className="text-2xl font-bold mb-3">{config.offlinePage.title}</h2>
                  <p className="text-base opacity-90 leading-relaxed">{config.offlinePage.message}</p>
                  <button 
                      className="mt-8 px-8 py-3 bg-white text-slate-900 rounded-full font-bold text-sm hover:bg-slate-200 transition-colors shadow-lg active:scale-95 transform"
                      onClick={() => setIsOffline(false)}
                  >
                      Retry Connection
                  </button>
               </div>
             </div>
           ) : (
             /* Normal Web Content */
             config.url ? (
              <iframe 
                src={safeUrl} 
                className="w-full h-full border-none pb-20"
                title="App Preview"
                sandbox="allow-scripts allow-same-origin allow-forms"
              />
             ) : (
               <div className="w-full h-full flex flex-col items-center justify-center text-slate-400 p-8 text-center bg-slate-50">
                 <div className="w-16 h-16 bg-slate-200 rounded-full mb-4 animate-pulse"></div>
                 <p>Enter a URL to preview</p>
               </div>
             )
           )}

           {/* Splash Screen Simulation (Overlay - only shows if no URL and not offline) */}
           {!config.url && !isOffline && (
             <div 
                className="absolute inset-0 z-30 flex flex-col items-center justify-center transition-opacity duration-500"
                style={{ backgroundColor: config.primaryColor }}
             >
                {config.iconUrl ? (
                  <img src={config.iconUrl} alt="Icon" className="w-24 h-24 rounded-2xl shadow-lg mb-4" />
                ) : (
                  <div className="w-24 h-24 bg-white/20 rounded-2xl shadow-lg mb-4 backdrop-blur-sm animate-pulse"></div>
                )}
                <h1 className="text-white text-2xl font-bold">{config.appName || 'AppName'}</h1>
             </div>
           )}
        </div>

        {/* Home Indicator */}
        <div className="absolute bottom-1 left-1/2 transform -translate-x-1/2 w-32 h-1 bg-slate-800 rounded-full z-20"></div>
      </div>
      
      <div className="mt-8 text-slate-500 text-sm font-mono flex flex-col items-center gap-1">
        <span>Previewing on {isIOS ? 'iPhone 14 Pro' : 'Pixel 7'}</span>
        <span className="text-xs opacity-60">(Tap WiFi icon to toggle offline mode)</span>
      </div>
    </div>
  );
};