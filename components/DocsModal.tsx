
import React from 'react';
import { X, Book, Code, Smartphone, Rocket, Shield } from 'lucide-react';

interface DocsModalProps {
  onClose: () => void;
}

export const DocsModal: React.FC<DocsModalProps> = ({ onClose }) => {
  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-slate-900 rounded-2xl border border-slate-800 shadow-2xl flex flex-col">

        {/* Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 bg-slate-900/95 backdrop-blur border-b border-slate-800">
          <div className="flex items-center gap-3">
             <div className="p-2 bg-blue-500/10 rounded-lg text-blue-500">
                <Book size={20} />
             </div>
             <div>
                <h2 className="text-xl font-bold text-white">Documentation</h2>
                <p className="text-sm text-slate-400">Everything you need to know about NativeForge</p>
             </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="p-8 space-y-12 text-slate-300 leading-relaxed">

          <section className="space-y-4">
             <h3 className="text-2xl font-bold text-white flex items-center gap-2">
                <Rocket className="text-purple-500" size={24} />
                Getting Started
             </h3>
             <p>
                NativeForge converts your existing website into a fully functional native mobile application for iOS and Android.
                By wrapping your responsive web content in a native container, you gain access to device features while maintaining a single codebase.
             </p>
             <div className="bg-slate-950 p-4 rounded-lg border border-slate-800">
                <h4 className="font-semibold text-white mb-2">Quick Start Steps:</h4>
                <ol className="list-decimal list-inside space-y-2 text-sm text-slate-400">
                   <li>Enter your website URL in the configuration panel.</li>
                   <li>Use the "AI Magic" button to auto-detect branding and metadata.</li>
                   <li>Customize your app icon, splash screen, and color theme.</li>
                   <li>Select required native permissions (Camera, Location, etc.).</li>
                   <li>Click "Build Native App" to generate your APK/IPA files.</li>
                </ol>
             </div>
          </section>

          <section className="space-y-4">
             <h3 className="text-2xl font-bold text-white flex items-center gap-2">
                <Smartphone className="text-blue-500" size={24} />
                Configuration Guide
             </h3>
             
             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                   <h4 className="font-bold text-white mb-2">App Identity</h4>
                   <ul className="list-disc list-inside space-y-1 text-sm text-slate-400">
                      <li><strong className="text-slate-200">Bundle ID:</strong> Unique identifier (e.g., com.company.app).</li>
                      <li><strong className="text-slate-200">App Name:</strong> The name displayed on the device home screen.</li>
                      <li><strong className="text-slate-200">Theme Color:</strong> Sets the status bar and header color.</li>
                   </ul>
                </div>
                <div>
                   <h4 className="font-bold text-white mb-2">Features</h4>
                   <ul className="list-disc list-inside space-y-1 text-sm text-slate-400">
                      <li><strong className="text-slate-200">Offline Mode:</strong> Caches assets to work without internet.</li>
                      <li><strong className="text-slate-200">Native Nav:</strong> Adds a native header for better navigation.</li>
                      <li><strong className="text-slate-200">Biometrics:</strong> Enables Fingerprint/FaceID login.</li>
                   </ul>
                </div>
             </div>
          </section>

          <section className="space-y-4">
             <h3 className="text-2xl font-bold text-white flex items-center gap-2">
                <Shield className="text-emerald-500" size={24} />
                Permissions & Security
             </h3>
             <p>
                Only request permissions that are essential for your app's functionality. 
                App stores (Apple App Store & Google Play) require justification for sensitive permissions.
             </p>
             <div className="overflow-x-auto">
               <table className="w-full text-sm text-left">
                 <thead className="text-xs uppercase bg-slate-800 text-slate-400">
                   <tr>
                     <th className="px-4 py-2 rounded-tl-lg">Permission</th>
                     <th className="px-4 py-2 rounded-tr-lg">Usage</th>
                   </tr>
                 </thead>
                 <tbody className="divide-y divide-slate-800 border-x border-b border-slate-800 rounded-b-lg">
                   <tr>
                     <td className="px-4 py-3 font-mono text-emerald-400">Camera</td>
                     <td className="px-4 py-3">Scanning QR codes, taking profile photos, video calls.</td>
                   </tr>
                   <tr>
                     <td className="px-4 py-3 font-mono text-emerald-400">Location</td>
                     <td className="px-4 py-3">Maps, delivery tracking, geotagging content.</td>
                   </tr>
                   <tr>
                     <td className="px-4 py-3 font-mono text-emerald-400">Biometrics</td>
                     <td className="px-4 py-3">Secure authentication using on-device hardware.</td>
                   </tr>
                 </tbody>
               </table>
             </div>
          </section>

          <section className="space-y-4">
             <h3 className="text-2xl font-bold text-white flex items-center gap-2">
                <Code className="text-orange-500" size={24} />
                Advanced Build Settings
             </h3>
             <p>
                For publishing to app stores, you need to manage versioning and signing keys properly.
             </p>
             <ul className="space-y-2 text-sm text-slate-400">
                <li className="flex gap-2">
                   <span className="min-w-[120px] font-semibold text-slate-200">Version Code:</span>
                   <span>Semantic versioning string (e.g., 1.0.0). Increment for major updates.</span>
                </li>
                <li className="flex gap-2">
                   <span className="min-w-[120px] font-semibold text-slate-200">Build Number:</span>
                   <span>Integer value (e.g., 1, 2, 3). Must increment for every upload to the store.</span>
                </li>
                <li className="flex gap-2">
                   <span className="min-w-[120px] font-semibold text-slate-200">Keystore:</span>
                   <span>Used to cryptographically sign Android apps. Keep your alias and password secure.</span>
                </li>
             </ul>
          </section>

        </div>
      </div>
    </div>
  );
};
