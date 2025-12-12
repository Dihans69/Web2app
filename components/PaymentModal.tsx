
import React, { useState } from 'react';
import { X, CreditCard, Loader2, CheckCircle, Copy, QrCode, ShieldCheck } from 'lucide-react';
import { PaymentConfig, PricingTier } from '../types';

interface PaymentModalProps {
  tier: PricingTier;
  currency: 'USD' | 'INR';
  paymentConfig: PaymentConfig;
  onSuccess: () => void;
  onClose: () => void;
}

export const PaymentModal: React.FC<PaymentModalProps> = ({ 
  tier, currency, paymentConfig, onSuccess, onClose 
}) => {
  const [step, setStep] = useState<'details' | 'processing' | 'success'>('details');
  const [transactionId, setTransactionId] = useState('');
  const [cardDetails, setCardDetails] = useState({ number: '', expiry: '', cvc: '' });
  const [error, setError] = useState('');

  const price = currency === 'USD' ? tier.priceUSD : tier.priceINR;

  const handleCopyUpi = () => {
    navigator.clipboard.writeText(paymentConfig.upiId);
  };

  const handlePaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (currency === 'INR' && !transactionId) {
      setError('Please enter the Transaction ID / UTR Number');
      return;
    }

    if (currency === 'USD') {
      if (cardDetails.number.length < 16 || !cardDetails.expiry || !cardDetails.cvc) {
         setError('Please enter valid card details');
         return;
      }
    }

    setStep('processing');

    // Simulate payment gateway verification
    setTimeout(() => {
      setStep('success');
      setTimeout(() => {
        onSuccess();
      }, 2000);
    }, 2500);
  };

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg bg-slate-900 rounded-2xl border border-slate-800 shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="p-6 border-b border-slate-800 flex justify-between items-center bg-slate-900">
           <div>
             <h2 className="text-xl font-bold text-white flex items-center gap-2">
               <ShieldCheck className="text-emerald-500" size={24} />
               Secure Checkout
             </h2>
             <p className="text-sm text-slate-400">Upgrading to {tier.name} Plan</p>
           </div>
           <button onClick={onClose} className="text-slate-500 hover:text-white transition-colors">
             <X size={24} />
           </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto">
          {step === 'success' ? (
            <div className="flex flex-col items-center justify-center py-12 text-center animate-in zoom-in-95">
              <div className="w-20 h-20 bg-emerald-500/20 rounded-full flex items-center justify-center mb-6">
                <CheckCircle size={48} className="text-emerald-500" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">Payment Successful!</h3>
              <p className="text-slate-400">Your plan has been upgraded to {tier.name}.</p>
            </div>
          ) : step === 'processing' ? (
             <div className="flex flex-col items-center justify-center py-12 text-center">
               <Loader2 size={48} className="text-blue-500 animate-spin mb-6" />
               <h3 className="text-xl font-bold text-white mb-2">Processing Payment...</h3>
               <p className="text-slate-400 text-sm">Please do not close this window.</p>
             </div>
          ) : (
            <form onSubmit={handlePaymentSubmit} className="space-y-6">
               
               {/* Order Summary */}
               <div className="bg-slate-800/50 rounded-lg p-4 border border-slate-700 flex justify-between items-center">
                  <div>
                    <span className="text-sm text-slate-400">Total Amount</span>
                    <div className="text-2xl font-bold text-white">{price}</div>
                  </div>
                  <div className="text-right">
                    <span className="text-xs text-slate-500 uppercase font-medium">{currency}</span>
                  </div>
               </div>

               {currency === 'INR' ? (
                 <div className="space-y-6 animate-in slide-in-from-right-4 duration-300">
                    <div className="text-center space-y-4">
                       <div className="bg-white p-4 rounded-xl inline-block shadow-lg mx-auto">
                         {paymentConfig.qrCodeUrl ? (
                           <img src={paymentConfig.qrCodeUrl} alt="Payment QR" className="w-48 h-48 object-contain" />
                         ) : (
                           <div className="w-48 h-48 flex items-center justify-center bg-slate-100 text-slate-400">
                             <QrCode size={48} />
                           </div>
                         )}
                       </div>
                       <p className="text-sm text-slate-400">Scan with any UPI App</p>
                    </div>

                    <div className="bg-slate-800 p-3 rounded-lg flex items-center justify-between border border-slate-700">
                       <div className="flex flex-col">
                         <span className="text-xs text-slate-500 uppercase">UPI ID</span>
                         <span className="font-mono text-white">{paymentConfig.upiId}</span>
                       </div>
                       <button 
                         type="button"
                         onClick={handleCopyUpi}
                         className="p-2 hover:bg-slate-700 rounded text-slate-400 hover:text-white transition-colors"
                       >
                         <Copy size={18} />
                       </button>
                    </div>

                    <div className="space-y-2">
                       <label className="text-sm font-medium text-slate-300">Enter Transaction ID / UTR</label>
                       <input 
                         type="text"
                         value={transactionId}
                         onChange={(e) => setTransactionId(e.target.value)}
                         placeholder="e.g. 3298xxxxxxxx"
                         className="w-full bg-slate-950 border border-slate-700 rounded-lg p-3 text-white focus:ring-2 focus:ring-blue-500 outline-none"
                       />
                       <p className="text-xs text-slate-500">
                         After payment, please enter the 12-digit transaction ID found in your UPI app.
                       </p>
                    </div>
                 </div>
               ) : (
                 <div className="space-y-4 animate-in slide-in-from-left-4 duration-300">
                    {/* Credit Card Form (Mock) */}
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-slate-300">Card Number</label>
                      <div className="relative">
                        <CreditCard className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                        <input 
                          type="text"
                          value={cardDetails.number}
                          onChange={(e) => {
                             const val = e.target.value.replace(/\D/g, '').slice(0, 16);
                             setCardDetails({...cardDetails, number: val});
                          }}
                          placeholder="0000 0000 0000 0000"
                          className="w-full bg-slate-950 border border-slate-700 rounded-lg py-3 pl-10 pr-4 text-white focus:ring-2 focus:ring-blue-500 outline-none font-mono"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-300">Expiry Date</label>
                        <input 
                          type="text"
                          value={cardDetails.expiry}
                          onChange={(e) => setCardDetails({...cardDetails, expiry: e.target.value})}
                          placeholder="MM/YY"
                          className="w-full bg-slate-950 border border-slate-700 rounded-lg p-3 text-white focus:ring-2 focus:ring-blue-500 outline-none text-center"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-300">CVC</label>
                        <input 
                          type="text"
                          value={cardDetails.cvc}
                          onChange={(e) => setCardDetails({...cardDetails, cvc: e.target.value.slice(0, 3)})}
                          placeholder="123"
                          className="w-full bg-slate-950 border border-slate-700 rounded-lg p-3 text-white focus:ring-2 focus:ring-blue-500 outline-none text-center"
                        />
                      </div>
                    </div>
                 </div>
               )}

               {error && (
                 <div className="text-red-400 text-sm bg-red-400/10 p-3 rounded border border-red-400/20">
                   {error}
                 </div>
               )}

               <button
                 type="submit"
                 className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-3.5 rounded-lg shadow-lg shadow-blue-900/20 transition-all active:scale-[0.98]"
               >
                 {currency === 'INR' ? 'Confirm Payment' : 'Pay Now'}
               </button>

            </form>
          )}
        </div>
      </div>
    </div>
  );
};
