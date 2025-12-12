
import React, { useEffect, useState } from 'react';
import { X, Check, Star, Zap, Shield } from 'lucide-react';
import { PricingTier } from '../types';

interface PricingModalProps {
  onClose: () => void;
  tiers: PricingTier[];
  onSelectPlan: (tier: PricingTier, currency: 'USD' | 'INR') => void;
}

export const PricingModal: React.FC<PricingModalProps> = ({ onClose, tiers, onSelectPlan }) => {
  const [currency, setCurrency] = useState<'USD' | 'INR'>('USD');

  useEffect(() => {
    // Detect user locale to set currency
    const checkLocale = () => {
      const locale = navigator.language || (navigator.languages && navigator.languages[0]);
      if (locale && (locale.includes('IN') || locale.includes('hi'))) {
        setCurrency('INR');
      }
    };
    checkLocale();
  }, []);

  const getTierIcon = (name: string) => {
    if (name.toLowerCase().includes('free')) return <Star className="text-slate-400" size={24} />;
    if (name.toLowerCase().includes('pro')) return <Zap className="text-blue-400" size={24} />;
    return <Shield className="text-purple-400" size={24} />;
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-6xl max-h-[90vh] overflow-y-auto bg-slate-950 rounded-2xl border border-slate-800 shadow-2xl">
        
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 bg-slate-900/80 backdrop-blur border-b border-slate-800">
          <div>
            <h2 className="text-xl font-bold text-white">Choose Your Plan</h2>
            <p className="text-sm text-slate-400">Unlock the full potential of native apps</p>
          </div>
          
          <div className="flex items-center gap-4">
            {/* Currency Toggle */}
            <div className="flex bg-slate-800 rounded-lg p-1 border border-slate-700">
              <button 
                onClick={() => setCurrency('USD')}
                className={`px-3 py-1 rounded-md text-xs font-bold transition-all ${currency === 'USD' ? 'bg-slate-600 text-white shadow' : 'text-slate-400 hover:text-slate-200'}`}
              >
                USD
              </button>
              <button 
                onClick={() => setCurrency('INR')}
                className={`px-3 py-1 rounded-md text-xs font-bold transition-all ${currency === 'INR' ? 'bg-blue-600 text-white shadow' : 'text-slate-400 hover:text-slate-200'}`}
              >
                INR
              </button>
            </div>

            <button 
              onClick={onClose}
              className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 lg:p-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {tiers.map((tier) => (
              <div 
                key={tier.id}
                className={`relative rounded-2xl p-1 transition-all duration-300 hover:-translate-y-1 ${tier.popular ? 'bg-gradient-to-b from-blue-500 to-purple-600 shadow-xl shadow-blue-900/20' : 'bg-slate-800 border border-slate-700'}`}
              >
                <div className={`h-full rounded-xl p-6 flex flex-col ${tier.popular ? 'bg-slate-900' : 'bg-slate-900/50'}`}>
                  
                  {tier.popular && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full text-xs font-bold text-white shadow-lg">
                      MOST POPULAR
                    </div>
                  )}

                  <div className="flex items-center gap-3 mb-4">
                    <div className={`p-2 rounded-lg ${tier.popular ? 'bg-blue-500/10' : 'bg-slate-800'}`}>
                      {getTierIcon(tier.name)}
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white">{tier.name}</h3>
                      <div className="flex items-baseline gap-1">
                        <span className="text-2xl font-bold text-white">
                          {currency === 'USD' ? tier.priceUSD : tier.priceINR}
                        </span>
                        <span className="text-sm text-slate-500">{tier.period}</span>
                      </div>
                    </div>
                  </div>

                  <p className="text-sm text-slate-400 mb-6 min-h-[40px]">
                    {tier.description}
                  </p>

                  <button 
                    onClick={() => onSelectPlan(tier, currency)}
                    className={`w-full py-3 rounded-lg font-bold text-sm mb-8 transition-all ${
                      tier.popular 
                        ? 'bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-900/30' 
                        : 'bg-slate-800 hover:bg-slate-700 text-white border border-slate-700'
                    }`}
                  >
                    {tier.cta}
                  </button>

                  <div className="space-y-4 flex-1">
                    {tier.features.map((feature) => (
                      <div key={feature} className="flex items-start gap-3 text-sm">
                        <Check size={16} className="text-emerald-500 mt-0.5 shrink-0" />
                        <span className="text-slate-300">{feature}</span>
                      </div>
                    ))}
                    {tier.notIncluded.map((feature) => (
                      <div key={feature} className="flex items-start gap-3 text-sm opacity-50">
                        <X size={16} className="text-slate-500 mt-0.5 shrink-0" />
                        <span className="text-slate-500">{feature}</span>
                      </div>
                    ))}
                  </div>

                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
