
import React, { useState, useCallback } from 'react';
import { DevicePreview } from './components/DevicePreview';
import { ConfigurationPanel } from './components/ConfigurationPanel';
import { BuildConsole } from './components/BuildConsole';
import { PricingModal } from './components/PricingModal';
import { AuthModal } from './components/AuthModal';
import { AdminPanel } from './components/AdminPanel';
import { PaymentModal } from './components/PaymentModal';
import { DocsModal } from './components/DocsModal';
import { AppConfig, AppPlatform, BuildLog, PricingTier, PaymentConfig, UserProfile } from './types';
import { analyzeUrlForAppConfig } from './services/geminiService';
import { Code2, Github, Layout, Smartphone, LogOut, User as UserIcon } from 'lucide-react';

const INITIAL_CONFIG: AppConfig = {
  url: '',
  appName: '',
  bundleId: 'com.example.app',
  primaryColor: '#3b82f6',
  iconUrl: null,
  description: '',
  platforms: AppPlatform.Both,
  permissions: {
    camera: false,
    location: false,
    notifications: true,
    microphone: false,
    biometrics: false,
  },
  features: {
    offlineMode: true,
    pullToRefresh: true,
    nativeNav: true,
    biometricAuth: false,
  },
  offlinePage: {
    enabled: true,
    title: 'No Internet Connection',
    message: 'It seems you are offline. Please check your internet connection and try again.',
    backgroundColor: '#1e293b',
    textColor: '#ffffff',
    imageUrl: null,
  },
  buildSettings: {
    version: '1.0.0',
    buildNumber: '1',
    keystoreAlias: 'key0',
    keystorePassword: '',
  }
};

const INITIAL_PRICING_TIERS: PricingTier[] = [
  {
    id: 'free',
    name: 'Free Tier',
    priceUSD: '$0',
    priceINR: '₹0',
    period: '/month',
    description: 'Perfect for hobbyists and simple web-to-app conversions.',
    features: [
      'Basic Web View App',
      'Standard App Icon',
      'Android APK Generation',
      'Community Support',
      'Ads in Settings Screen'
    ],
    notIncluded: [
      'Offline Support',
      'Push Notifications',
      'iOS IPA Generation',
      'Custom Splash Screen'
    ],
    cta: 'Start Building',
    popular: false,
    color: 'bg-slate-800',
    allowedFeatures: []
  },
  {
    id: 'pro',
    name: 'Pro',
    priceUSD: '$9.99',
    priceINR: '₹849',
    period: '/month',
    description: 'For creators who need professional features and iOS support.',
    features: [
      'Everything in Free',
      'No Ads',
      'iOS & Android Builds',
      'Custom Splash Screen',
      'Basic Offline Support',
      'Push Notifications',
      'App Store Submission Help'
    ],
    notIncluded: [
      'White Labeling',
      'Source Code Access',
      'Priority Support'
    ],
    cta: 'Go Pro',
    popular: true,
    color: 'bg-slate-900',
    allowedFeatures: ['offlineMode', 'pushNotifications', 'nativeNav', 'iosBuild', 'biometricAuth']
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    priceUSD: '$49.99',
    priceINR: '₹4,199',
    period: '/month',
    description: 'Full-scale solution for businesses and teams.',
    features: [
      'Everything in Pro',
      'White Labeling (No Watermark)',
      'Full Source Code Export',
      'Team Management',
      'Priority 24/7 Support',
      'Advanced Analytics Dashboard',
      'Custom Native Modules'
    ],
    notIncluded: [],
    cta: 'Contact Sales',
    popular: false,
    color: 'bg-slate-800',
    allowedFeatures: ['offlineMode', 'pushNotifications', 'nativeNav', 'iosBuild', 'whiteLabel', 'sourceCode', 'biometricAuth']
  }
];

const INITIAL_PAYMENT_CONFIG: PaymentConfig = {
  upiId: 'nativeforge@upi',
  merchantName: 'NativeForge Inc',
  qrCodeUrl: 'https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=upi://pay?pa=nativeforge@upi&pn=NativeForge',
  paypalEmail: 'billing@nativeforge.com',
  supportEmail: 'support@nativeforge.com'
};

export default function App() {
  const [config, setConfig] = useState<AppConfig>(INITIAL_CONFIG);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isBuilding, setIsBuilding] = useState(false);
  const [isPricingOpen, setIsPricingOpen] = useState(false);
  const [isDocsOpen, setIsDocsOpen] = useState(false);
  const [buildLogs, setBuildLogs] = useState<BuildLog[]>([]);
  const [isBuildComplete, setIsBuildComplete] = useState(false);
  
  // Auth State
  const [user, setUser] = useState<UserProfile | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login');

  // Pricing & Payment State
  const [pricingTiers, setPricingTiers] = useState<PricingTier[]>(INITIAL_PRICING_TIERS);
  const [paymentConfig, setPaymentConfig] = useState<PaymentConfig>(INITIAL_PAYMENT_CONFIG);
  const [selectedTierForPayment, setSelectedTierForPayment] = useState<{tier: PricingTier, currency: 'USD' | 'INR'} | null>(null);

  const handleConfigChange = (updates: Partial<AppConfig>) => {
    setConfig(prev => ({ ...prev, ...updates }));
  };

  const handleAiAnalyze = async () => {
    if (!config.url) return;
    setIsAnalyzing(true);
    
    try {
      const result = await analyzeUrlForAppConfig(config.url);
      setConfig(prev => ({
        ...prev,
        appName: result.suggestedName,
        primaryColor: result.suggestedColor,
        description: result.suggestedDescription,
        permissions: {
           ...prev.permissions,
           camera: result.featuresDetected.some(f => f.toLowerCase().includes('camera')),
           location: result.featuresDetected.some(f => f.toLowerCase().includes('location')),
        }
      }));
    } catch (error) {
      console.error("AI Analysis error", error);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const runBuildSimulation = useCallback(() => {
    if (!user && !isAdmin) {
      setAuthMode('login');
      setIsAuthOpen(true);
      return;
    }
    setIsBuilding(true);
    setIsBuildComplete(false);
    setBuildLogs([]);
    
    const steps = [
      { msg: "Initializing build environment...", delay: 500 },
      { msg: `Fetching metadata from ${config.url || 'source'}...`, delay: 1500 },
      { msg: "Validating manifest.json...", delay: 2500 },
      { msg: "Generating native iOS project (Xcode)...", delay: 3500 },
      { msg: "Generating native Android project (Gradle)...", delay: 4500 },
      { msg: "Injecting JavaScript bridge modules...", delay: 5500 },
      { msg: "Optimizing assets and icons...", delay: 6500 },
      { msg: "Signing binaries...", delay: 7500 },
      { msg: "Build finished successfully.", delay: 8500, status: 'success' },
    ];
    let currentStep = 0;
    const interval = setInterval(() => {
      if (currentStep >= steps.length) {
        clearInterval(interval);
        setIsBuildComplete(true);
        return;
      }
      const step = steps[currentStep];
      const newLog: BuildLog = {
        id: Math.random().toString(36).substr(2, 9),
        message: step.msg,
        status: (step.status as any) || 'processing',
        timestamp: Date.now()
      };
      setBuildLogs(prev => {
        const updated = prev.map(l => l.status === 'processing' ? { ...l, status: 'success' as const } : l);
        return [...updated, newLog];
      });
      currentStep++;
    }, 1200);

  }, [config.url, user, isAdmin]);

  const handleAuthSuccess = (userData: {name: string, email: string}) => {
    const newUser: UserProfile = {
       id: Math.random().toString(36),
       name: userData.name,
       email: userData.email,
       role: 'user',
       plan: 'free',
       status: 'Active',
       joinedDate: new Date().toISOString().split('T')[0]
    };
    setUser(newUser);
    setIsAdmin(false);
    setIsAuthOpen(false);
  };

  const handleAdminLogin = () => {
    setIsAdmin(true);
    setUser({ id: 'admin', name: 'Admin', email: 'admin@nativeforge.com', role: 'admin', plan: 'enterprise', status: 'Active', joinedDate: '2023-01-01' });
    setIsAuthOpen(false);
  };

  const handleLogout = () => {
    setUser(null);
    setIsAdmin(false);
  };

  const handlePlanSelection = (tier: PricingTier, currency: 'USD' | 'INR') => {
     if (tier.id === 'free') {
        if (user) {
            setUser({...user, plan: 'free'});
            alert('Switched to Free plan.');
        } else {
            setAuthMode('signup');
            setIsAuthOpen(true);
        }
        setIsPricingOpen(false);
        return;
     }

     if (!user) {
         setAuthMode('signup');
         setIsAuthOpen(true);
         return;
     }

     setSelectedTierForPayment({ tier, currency });
     setIsPricingOpen(false);
  };

  const handlePaymentSuccess = () => {
      if (user && selectedTierForPayment) {
          setUser({ ...user, plan: selectedTierForPayment.tier.id });
          setSelectedTierForPayment(null);
      }
  };

  if (isAdmin) {
    return (
      <AdminPanel 
        onLogout={handleLogout} 
        pricingTiers={pricingTiers}
        onUpdatePricing={setPricingTiers}
        paymentConfig={paymentConfig}
        onUpdatePaymentConfig={setPaymentConfig}
      />
    );
  }

  return (
    <div className="flex flex-col h-screen bg-slate-950 text-slate-200">
      {/* Top Navigation */}
      <header className="h-16 border-b border-slate-800 bg-slate-900/50 backdrop-blur flex items-center justify-between px-6 z-40">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center shadow-lg shadow-blue-500/20">
            <Layout className="text-white" size={20} />
          </div>
          <span className="font-bold text-xl tracking-tight text-white">Native<span className="text-blue-500">Forge</span></span>
        </div>
        
        <div className="flex items-center gap-4">
           <button 
             onClick={() => setIsDocsOpen(true)}
             className="text-slate-400 hover:text-white transition-colors text-sm font-medium hidden sm:block"
           >
             Docs
           </button>
           <button 
             onClick={() => setIsPricingOpen(true)}
             className="text-slate-400 hover:text-white transition-colors text-sm font-medium"
           >
             Pricing
           </button>
           <div className="h-4 w-px bg-slate-700 mx-1"></div>
           
           {user ? (
             <div className="flex items-center gap-3">
               <div className="hidden sm:flex items-center gap-2 text-sm text-slate-300">
                 <div className="w-8 h-8 rounded-full bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-blue-400 font-semibold">
                    {user.name.charAt(0).toUpperCase()}
                 </div>
                 <span>{user.name}</span>
               </div>
               <div className="px-2 py-1 rounded bg-slate-800 text-xs text-blue-400 uppercase font-bold border border-slate-700">
                  {user.plan}
               </div>
               <button 
                 onClick={handleLogout}
                 className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
                 title="Sign Out"
               >
                 <LogOut size={18} />
               </button>
             </div>
           ) : (
             <div className="flex items-center gap-3">
               <button 
                 onClick={() => { setAuthMode('login'); setIsAuthOpen(true); }}
                 className="text-slate-300 hover:text-white font-medium text-sm px-2"
               >
                 Log In
               </button>
               <button 
                 onClick={() => { setAuthMode('signup'); setIsAuthOpen(true); }}
                 className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-lg text-sm font-medium transition-all shadow-lg shadow-blue-900/20"
               >
                 Sign Up
               </button>
             </div>
           )}
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 overflow-hidden flex flex-col md:flex-row">
        
        {/* Left Panel: Configuration */}
        <div className="w-full md:w-[450px] bg-slate-950 border-r border-slate-800 flex flex-col z-20 shadow-2xl">
          <div className="p-6 border-b border-slate-800">
            <h2 className="text-xl font-bold text-white mb-1">Configure App</h2>
            <p className="text-sm text-slate-500">Customize your native wrapper settings.</p>
          </div>
          
          <ConfigurationPanel 
            config={config} 
            onChange={handleConfigChange}
            onAiAnalyze={handleAiAnalyze}
            isAnalyzing={isAnalyzing}
            onBuild={runBuildSimulation}
            isAuthenticated={!!user}
          />
        </div>

        {/* Right Panel: Preview */}
        <div className="flex-1 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-900 via-slate-950 to-slate-950 relative overflow-hidden">
          {/* Decorative Grid Background */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
          
          <div className="absolute top-6 left-1/2 -translate-x-1/2 bg-slate-800/80 backdrop-blur rounded-full px-4 py-1.5 border border-slate-700 text-xs font-mono text-slate-400 flex items-center gap-2 z-10">
             <Smartphone size={12} /> Live Preview Mode
          </div>

          <DevicePreview config={config} previewUrl={config.url} />
        </div>
      </main>

      {/* Build Overlay */}
      {isBuilding && (
        <BuildConsole 
          logs={buildLogs} 
          isComplete={isBuildComplete} 
          onClose={() => setIsBuilding(false)}
          appName={config.appName}
        />
      )}

      {/* Pricing Modal */}
      {isPricingOpen && (
        <PricingModal 
          onClose={() => setIsPricingOpen(false)} 
          tiers={pricingTiers}
          onSelectPlan={handlePlanSelection}
        />
      )}

      {/* Payment Modal */}
      {selectedTierForPayment && (
        <PaymentModal
           tier={selectedTierForPayment.tier}
           currency={selectedTierForPayment.currency}
           paymentConfig={paymentConfig}
           onSuccess={handlePaymentSuccess}
           onClose={() => setSelectedTierForPayment(null)}
        />
      )}

      {/* Auth Modal */}
      {isAuthOpen && (
        <AuthModal 
          initialMode={authMode} 
          onClose={() => setIsAuthOpen(false)} 
          onAuthSuccess={handleAuthSuccess}
          onAdminLogin={handleAdminLogin}
        />
      )}

      {/* Docs Modal */}
      {isDocsOpen && (
        <DocsModal onClose={() => setIsDocsOpen(false)} />
      )}
    </div>
  );
}
