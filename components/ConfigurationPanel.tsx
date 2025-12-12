
import React from 'react';
import { AppConfig, AppPlatform } from '../types';
import { 
  Globe, Smartphone, Layers, Shield, Wand2, Upload, 
  CheckCircle2, XCircle, Settings, Key, WifiOff, Image as ImageIcon, Lock, Type, Fingerprint
} from 'lucide-react';

interface ConfigurationPanelProps {
  config: AppConfig;
  onChange: (updates: Partial<AppConfig>) => void;
  onAiAnalyze: () => void;
  isAnalyzing: boolean;
  onBuild: () => void;
  isAuthenticated: boolean;
}

export const ConfigurationPanel: React.FC<ConfigurationPanelProps> = ({ 
  config, onChange, onAiAnalyze, isAnalyzing, onBuild, isAuthenticated 
}) => {
  
  const handlePermissionChange = (key: keyof typeof config.permissions) => {
    onChange({
      permissions: {
        ...config.permissions,
        [key]: !config.permissions[key]
      }
    });
  };

  const handleFeatureChange = (key: keyof typeof config.features) => {
    onChange({
      features: {
        ...config.features,
        [key]: !config.features[key]
      }
    });
  };

  const handleOfflinePageChange = (key: keyof typeof config.offlinePage, value: any) => {
    onChange({
      offlinePage: {
        ...config.offlinePage,
        [key]: value
      }
    });
  };

  const handleOfflineImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Validate file size (max 2MB to prevent state bloat)
      if (file.size > 2 * 1024 * 1024) {
        alert("File size is too large. Please upload an image under 2MB.");
        return;
      }

      const reader = new FileReader();
      reader.onloadend = () => {
        handleOfflinePageChange('imageUrl', reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="h-full overflow-y-auto p-6 space-y-8 pb-24">
      
      {/* URL Input Section */}
      <div className="space-y-4">
        <label className="block text-sm font-medium text-slate-400">Website URL</label>
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Globe className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
            <input
              type="url"
              value={config.url}
              onChange={(e) => onChange({ url: e.target.value })}
              placeholder="https://example.com"
              className="w-full bg-slate-900 border border-slate-700 rounded-lg py-2.5 pl-10 pr-4 text-white placeholder-slate-500 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
            />
          </div>
          <button
            onClick={onAiAnalyze}
            disabled={isAnalyzing || !config.url}
            className="flex items-center gap-2 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white px-4 py-2 rounded-lg font-medium transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-indigo-500/20"
          >
            {isAnalyzing ? (
              <span className="animate-spin">⌛</span>
            ) : (
              <Wand2 size={18} />
            )}
            <span className="hidden sm:inline">AI Magic</span>
          </button>
        </div>
      </div>

      <hr className="border-slate-800" />

      {/* App Details */}
      <div className="space-y-6">
        <h3 className="text-lg font-semibold text-white flex items-center gap-2">
          <Smartphone size={20} className="text-blue-500" />
          App Identity
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-xs font-medium text-slate-400 uppercase tracking-wider">App Name</label>
            <input
              type="text"
              value={config.appName}
              onChange={(e) => onChange({ appName: e.target.value })}
              className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2.5 text-white focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-medium text-slate-400 uppercase tracking-wider">Bundle ID</label>
            <input
              type="text"
              value={config.bundleId}
              onChange={(e) => onChange({ bundleId: e.target.value })}
              className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2.5 text-slate-300 font-mono text-sm focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>
        </div>

        <div className="space-y-2">
           <label className="text-xs font-medium text-slate-400 uppercase tracking-wider">Theme Color</label>
           <div className="flex items-center gap-3">
             <input
                type="color"
                value={config.primaryColor}
                onChange={(e) => onChange({ primaryColor: e.target.value })}
                className="h-10 w-20 bg-transparent border-0 cursor-pointer rounded overflow-hidden"
             />
             <input
                type="text"
                value={config.primaryColor}
                onChange={(e) => onChange({ primaryColor: e.target.value })}
                className="bg-slate-900 border border-slate-700 rounded-lg p-2.5 text-white font-mono uppercase w-32"
             />
           </div>
        </div>

        <div className="space-y-2">
            <label className="text-xs font-medium text-slate-400 uppercase tracking-wider">App Icon</label>
            <div className="border-2 border-dashed border-slate-700 rounded-xl p-6 flex flex-col items-center justify-center hover:border-blue-500/50 transition-colors cursor-pointer group bg-slate-900/50">
                <Upload size={32} className="text-slate-500 group-hover:text-blue-400 mb-2 transition-colors" />
                <span className="text-sm text-slate-400">Drag & drop or click to upload</span>
                <span className="text-xs text-slate-600 mt-1">1024x1024 PNG recommended</span>
                {/* Hidden real input, just visual for demo */}
            </div>
        </div>
      </div>

      <hr className="border-slate-800" />

      {/* Permissions */}
      <div className="space-y-6">
        <h3 className="text-lg font-semibold text-white flex items-center gap-2">
          <Shield size={20} className="text-emerald-500" />
          Native Permissions
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {Object.entries(config.permissions).map(([key, value]) => (
             <button
               key={key}
               onClick={() => handlePermissionChange(key as keyof typeof config.permissions)}
               className={`flex items-center justify-between p-3 rounded-lg border transition-all ${
                 value 
                 ? 'bg-emerald-950/30 border-emerald-500/50 text-emerald-100' 
                 : 'bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700'
               }`}
             >
               <span className="capitalize">{key}</span>
               {value ? <CheckCircle2 size={18} className="text-emerald-500" /> : <div className="w-[18px] h-[18px] rounded-full border border-slate-600" />}
             </button>
          ))}
        </div>
      </div>

       <hr className="border-slate-800" />

       {/* Features */}
       <div className="space-y-6">
        <h3 className="text-lg font-semibold text-white flex items-center gap-2">
          <Layers size={20} className="text-orange-500" />
          App Features
        </h3>
        <div className="space-y-3">
           <label className="flex items-center justify-between p-3 bg-slate-900 rounded-lg cursor-pointer">
              <span className="text-slate-200">Native Navigation Bar</span>
              <div 
                className={`w-12 h-6 rounded-full p-1 transition-colors ${config.features.nativeNav ? 'bg-blue-600' : 'bg-slate-700'}`}
                onClick={() => handleFeatureChange('nativeNav')}
              >
                <div className={`w-4 h-4 rounded-full bg-white transition-transform ${config.features.nativeNav ? 'translate-x-6' : ''}`} />
              </div>
           </label>
           
           <label className="flex items-center justify-between p-3 bg-slate-900 rounded-lg cursor-pointer">
              <span className="text-slate-200">Offline Caching (PWA)</span>
              <div 
                className={`w-12 h-6 rounded-full p-1 transition-colors ${config.features.offlineMode ? 'bg-blue-600' : 'bg-slate-700'}`}
                onClick={() => handleFeatureChange('offlineMode')}
              >
                <div className={`w-4 h-4 rounded-full bg-white transition-transform ${config.features.offlineMode ? 'translate-x-6' : ''}`} />
              </div>
           </label>

           <label className="flex items-center justify-between p-3 bg-slate-900 rounded-lg cursor-pointer">
              <span className="text-slate-200">Biometric Authentication</span>
              <div 
                className={`w-12 h-6 rounded-full p-1 transition-colors ${config.features.biometricAuth ? 'bg-blue-600' : 'bg-slate-700'}`}
                onClick={() => handleFeatureChange('biometricAuth')}
              >
                <div className={`w-4 h-4 rounded-full bg-white transition-transform ${config.features.biometricAuth ? 'translate-x-6' : ''}`} />
              </div>
           </label>
        </div>
      </div>

      <hr className="border-slate-800" />
      
      {/* Offline Page Configuration */}
      <div className="space-y-6">
        <h3 className="text-lg font-semibold text-white flex items-center gap-2">
          <WifiOff size={20} className="text-red-500" />
          Offline Fallback Page
        </h3>
        
        <label className="flex items-center justify-between p-3 bg-slate-900 rounded-lg cursor-pointer">
           <span className="text-slate-200">Enable Custom Offline Page</span>
           <div 
             className={`w-12 h-6 rounded-full p-1 transition-colors ${config.offlinePage.enabled ? 'bg-blue-600' : 'bg-slate-700'}`}
             onClick={() => handleOfflinePageChange('enabled', !config.offlinePage.enabled)}
           >
             <div className={`w-4 h-4 rounded-full bg-white transition-transform ${config.offlinePage.enabled ? 'translate-x-6' : ''}`} />
           </div>
        </label>

        {config.offlinePage.enabled && (
            <div className="space-y-4 pl-4 border-l-2 border-slate-800 ml-1 animate-in slide-in-from-top-2 fade-in duration-300">
                <div className="space-y-2">
                  <label className="text-xs font-medium text-slate-400 uppercase tracking-wider">Page Title</label>
                  <input
                    type="text"
                    value={config.offlinePage.title}
                    onChange={(e) => handleOfflinePageChange('title', e.target.value)}
                    placeholder="No Internet Connection"
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2.5 text-white focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-medium text-slate-400 uppercase tracking-wider">Message</label>
                  <textarea
                    rows={3}
                    value={config.offlinePage.message}
                    onChange={(e) => handleOfflinePageChange('message', e.target.value)}
                    placeholder="Please check your connection and try again."
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2.5 text-white focus:ring-2 focus:ring-blue-500 outline-none resize-none"
                  />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                       <label className="text-xs font-medium text-slate-400 uppercase tracking-wider">Background</label>
                       <div className="flex items-center gap-2">
                         <input
                            type="color"
                            value={config.offlinePage.backgroundColor}
                            onChange={(e) => handleOfflinePageChange('backgroundColor', e.target.value)}
                            className="h-10 w-16 bg-transparent border-0 cursor-pointer rounded overflow-hidden"
                         />
                         <input
                            type="text"
                            value={config.offlinePage.backgroundColor}
                            onChange={(e) => handleOfflinePageChange('backgroundColor', e.target.value)}
                            className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2.5 text-white font-mono uppercase text-sm"
                         />
                       </div>
                    </div>
                    <div className="space-y-2">
                       <label className="text-xs font-medium text-slate-400 uppercase tracking-wider flex items-center gap-1">
                          <Type size={12} /> Text Color
                       </label>
                       <div className="flex items-center gap-2">
                         <input
                            type="color"
                            value={config.offlinePage.textColor}
                            onChange={(e) => handleOfflinePageChange('textColor', e.target.value)}
                            className="h-10 w-16 bg-transparent border-0 cursor-pointer rounded overflow-hidden"
                         />
                         <input
                            type="text"
                            value={config.offlinePage.textColor}
                            onChange={(e) => handleOfflinePageChange('textColor', e.target.value)}
                            className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2.5 text-white font-mono uppercase text-sm"
                         />
                       </div>
                    </div>
                </div>

                <div className="space-y-2">
                    <label className="text-xs font-medium text-slate-400 uppercase tracking-wider">Background Image</label>
                    <div className="relative">
                      <input
                        type="file"
                        accept="image/png, image/jpeg"
                        onChange={handleOfflineImageUpload}
                        className="hidden"
                        id="offline-image-upload"
                      />
                      <label 
                        htmlFor="offline-image-upload"
                        className="flex items-center justify-between w-full bg-slate-900 border border-slate-700 border-dashed rounded-lg p-3 text-slate-400 cursor-pointer hover:border-blue-500 hover:text-blue-400 transition-colors group"
                      >
                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-slate-800 rounded group-hover:bg-slate-700 transition-colors">
                            <ImageIcon size={18} />
                          </div>
                          <span className="text-sm">
                            {config.offlinePage.imageUrl ? 'Change Background Image' : 'Upload PNG or JPG (Max 2MB)'}
                          </span>
                        </div>
                        <Upload size={18} />
                      </label>
                      
                      {config.offlinePage.imageUrl && (
                        <div className="mt-3 relative w-full h-32 rounded-lg overflow-hidden border border-slate-700 group">
                          <img src={config.offlinePage.imageUrl} alt="Offline Background" className="w-full h-full object-cover" />
                           <button 
                             onClick={() => handleOfflinePageChange('imageUrl', null)}
                             className="absolute top-2 right-2 p-1.5 bg-black/60 backdrop-blur rounded-full text-white hover:bg-red-500 transition-colors"
                             title="Remove image"
                           >
                             <XCircle size={16} />
                           </button>
                        </div>
                      )}
                    </div>
                </div>
            </div>
        )}
      </div>

      <hr className="border-slate-800" />

      {/* Advanced Build Settings */}
      <div className="space-y-6">
        <h3 className="text-lg font-semibold text-white flex items-center gap-2">
          <Settings size={20} className="text-purple-500" />
          Advanced Build Settings
        </h3>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-xs font-medium text-slate-400 uppercase tracking-wider">Version</label>
            <input
              type="text"
              value={config.buildSettings.version}
              onChange={(e) => onChange({ 
                buildSettings: { ...config.buildSettings, version: e.target.value } 
              })}
              placeholder="1.0.0"
              className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2.5 text-white font-mono focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-medium text-slate-400 uppercase tracking-wider">Build Number</label>
            <input
              type="number"
              value={config.buildSettings.buildNumber}
              onChange={(e) => onChange({ 
                buildSettings: { ...config.buildSettings, buildNumber: e.target.value } 
              })}
              placeholder="1"
              className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2.5 text-white font-mono focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-xs font-medium text-slate-400 uppercase tracking-wider">Signing Configuration</label>
          <div className="grid grid-cols-2 gap-4">
             <div className="relative">
                <Key className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
                <input
                  type="text"
                  value={config.buildSettings.keystoreAlias}
                  onChange={(e) => onChange({ 
                     buildSettings: { ...config.buildSettings, keystoreAlias: e.target.value } 
                  })}
                  placeholder="Keystore Alias"
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg py-2.5 pl-10 pr-4 text-white focus:ring-2 focus:ring-blue-500 outline-none"
                />
             </div>
             <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
                <input
                  type="password"
                  value={config.buildSettings.keystorePassword || ''}
                  onChange={(e) => onChange({ 
                     buildSettings: { ...config.buildSettings, keystorePassword: e.target.value } 
                  })}
                  placeholder="Keystore Password"
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg py-2.5 pl-10 pr-4 text-white focus:ring-2 focus:ring-blue-500 outline-none"
                />
             </div>
          </div>
        </div>
      </div>

      {/* Build CTA */}
      <div className="pt-4 pb-8">
        <button
            onClick={onBuild}
            className={`w-full font-bold py-4 rounded-xl shadow-lg transition-all transform hover:scale-[1.01] active:scale-[0.99] flex items-center justify-center gap-2 ${
              isAuthenticated 
                ? 'bg-blue-600 hover:bg-blue-500 text-white shadow-blue-900/20' 
                : 'bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700'
            }`}
        >
            {isAuthenticated ? (
              <>
                Build Native App
                <Smartphone size={20} />
              </>
            ) : (
              <>
                Log in to Build App
                <Lock size={20} />
              </>
            )}
        </button>
        <p className="text-center text-xs text-slate-500 mt-3">
            Estimated build time: ~2 minutes. Output: APK & IPA.
        </p>
      </div>

    </div>
  );
};
