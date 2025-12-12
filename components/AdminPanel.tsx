
import React, { useState } from 'react';
import { 
  Users, DollarSign, Activity, Settings, LogOut, 
  Search, Trash2, Save, Ban, CheckCircle, CreditCard, QrCode
} from 'lucide-react';
import { PricingTier, UserProfile, PaymentConfig } from '../types';

interface AdminPanelProps {
  onLogout: () => void;
  pricingTiers: PricingTier[];
  onUpdatePricing: (tiers: PricingTier[]) => void;
  paymentConfig: PaymentConfig;
  onUpdatePaymentConfig: (config: PaymentConfig) => void;
}

// Mock User Data
const MOCK_USERS: UserProfile[] = [
  { id: '1', name: 'John Doe', email: 'john@gmail.com', role: 'user', plan: 'free', status: 'Active', joinedDate: '2023-10-01' },
  { id: '2', name: 'Sarah Smith', email: 'sarah@design.co', role: 'user', plan: 'pro', status: 'Active', joinedDate: '2023-10-05' },
  { id: '3', name: 'TechCorp Inc', email: 'admin@techcorp.com', role: 'user', plan: 'enterprise', status: 'Active', joinedDate: '2023-09-15' },
  { id: '4', name: 'Spammer 123', email: 'spam@bot.net', role: 'user', plan: 'free', status: 'Banned', joinedDate: '2023-11-01' },
  { id: '5', name: 'Admin User', email: 'DIHANS', role: 'admin', plan: 'enterprise', status: 'Active', joinedDate: '2023-01-01' },
];

export const AdminPanel: React.FC<AdminPanelProps> = ({ 
  onLogout, pricingTiers, onUpdatePricing, paymentConfig, onUpdatePaymentConfig 
}) => {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'users' | 'pricing' | 'payments'>('dashboard');
  const [users, setUsers] = useState<UserProfile[]>(MOCK_USERS);
  const [localPricing, setLocalPricing] = useState<PricingTier[]>(pricingTiers);
  const [localPaymentConfig, setLocalPaymentConfig] = useState<PaymentConfig>(paymentConfig);
  const [searchTerm, setSearchTerm] = useState('');

  // Handlers
  const handleSavePricing = () => {
    onUpdatePricing(localPricing);
    alert('Pricing configurations updated successfully!');
  };

  const handleSavePaymentConfig = () => {
    onUpdatePaymentConfig(localPaymentConfig);
    alert('Payment settings updated successfully!');
  };

  const handlePriceChange = (index: number, field: 'priceUSD' | 'priceINR', value: string) => {
    const updated = [...localPricing];
    updated[index] = { ...updated[index], [field]: value };
    setLocalPricing(updated);
  };
  
  const handleFeatureToggle = (tierIndex: number, featureKey: string) => {
      const updated = [...localPricing];
      const tier = updated[tierIndex];
      if (tier.allowedFeatures.includes(featureKey)) {
          tier.allowedFeatures = tier.allowedFeatures.filter(f => f !== featureKey);
      } else {
          tier.allowedFeatures = [...tier.allowedFeatures, featureKey];
      }
      setLocalPricing(updated);
  };

  const toggleUserStatus = (id: string) => {
    setUsers(users.map(u => 
      u.id === id ? { ...u, status: u.status === 'Active' ? 'Banned' : 'Active' } : u
    ));
  };

  const deleteUser = (id: string) => {
    if (confirm('Are you sure you want to delete this user?')) {
      setUsers(users.filter(u => u.id !== id));
    }
  };

  // Render Functions
  const renderDashboard = () => (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
        <div className="flex items-center justify-between mb-4">
          <div className="p-3 bg-blue-500/10 rounded-lg text-blue-500">
            <Users size={24} />
          </div>
          <span className="text-emerald-500 text-sm font-bold">+12%</span>
        </div>
        <h3 className="text-3xl font-bold text-white mb-1">{users.length}</h3>
        <p className="text-slate-400 text-sm">Total Registered Users</p>
      </div>
      {/* Additional dashboard stats omitted for brevity but would be here */}
    </div>
  );

  const renderUsers = () => {
    const filteredUsers = users.filter(u => 
      u.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
      u.email.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
      <div className="bg-slate-800 rounded-xl border border-slate-700 overflow-hidden">
        <div className="p-4 border-b border-slate-700 flex justify-between items-center">
          <h3 className="font-bold text-white">User Management</h3>
          <input 
            type="text" 
            placeholder="Search users..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="bg-slate-900 border border-slate-600 rounded-lg py-2 pl-4 pr-4 text-sm text-white"
          />
        </div>
        {/* Simplified table structure for brevity */}
        <div className="p-4 text-slate-400">
          <table className="w-full text-left text-sm">
             <thead>
               <tr className="border-b border-slate-700">
                 <th className="py-2">Name</th>
                 <th className="py-2">Plan</th>
                 <th className="py-2">Status</th>
                 <th className="py-2 text-right">Actions</th>
               </tr>
             </thead>
             <tbody>
               {filteredUsers.map(u => (
                 <tr key={u.id} className="border-b border-slate-800">
                   <td className="py-3">{u.name}</td>
                   <td className="py-3">{u.plan}</td>
                   <td className="py-3">{u.status}</td>
                   <td className="py-3 text-right">
                      <button onClick={() => toggleUserStatus(u.id)} className="mr-2 text-blue-400">Toggle Status</button>
                      <button onClick={() => deleteUser(u.id)} className="text-red-400">Delete</button>
                   </td>
                 </tr>
               ))}
             </tbody>
          </table>
        </div>
      </div>
    );
  };

  const renderPricing = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-xl font-bold text-white">Pricing Configuration</h3>
        <button onClick={handleSavePricing} className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-lg font-medium transition-colors">
          <Save size={18} /> Save Changes
        </button>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {localPricing.map((tier, index) => (
             <div key={tier.name} className="bg-slate-800 rounded-xl border border-slate-700 p-6 space-y-4">
                 <h4 className="font-bold text-lg text-white">{tier.name}</h4>
                 <div className="space-y-2">
                    <label className="text-xs text-slate-400 uppercase">Features Access</label>
                    <div className="space-y-2 bg-slate-900 p-3 rounded-lg max-h-40 overflow-y-auto">
                        {['offlineMode', 'nativeNav', 'pushNotifications', 'iosBuild', 'whiteLabel', 'sourceCode'].map(feature => (
                            <label key={feature} className="flex items-center gap-2 text-sm text-slate-300 cursor-pointer">
                                <input 
                                    type="checkbox"
                                    checked={tier.allowedFeatures.includes(feature)}
                                    onChange={() => handleFeatureToggle(index, feature)}
                                    className="rounded border-slate-600 bg-slate-800 text-blue-600"
                                />
                                {feature}
                            </label>
                        ))}
                    </div>
                 </div>
                 {/* Price inputs */}
                 <div className="grid grid-cols-2 gap-2">
                     <div>
                        <label className="text-xs text-slate-400">USD</label>
                        <input type="text" value={tier.priceUSD} onChange={(e) => handlePriceChange(index, 'priceUSD', e.target.value)} className="w-full bg-slate-900 border-slate-600 rounded p-1 text-white text-sm" />
                     </div>
                     <div>
                        <label className="text-xs text-slate-400">INR</label>
                        <input type="text" value={tier.priceINR} onChange={(e) => handlePriceChange(index, 'priceINR', e.target.value)} className="w-full bg-slate-900 border-slate-600 rounded p-1 text-white text-sm" />
                     </div>
                 </div>
             </div>
          ))}
      </div>
    </div>
  );

  const renderPayments = () => (
    <div className="max-w-4xl space-y-6">
       <div className="flex justify-between items-center">
        <h3 className="text-xl font-bold text-white">Payment Gateway Settings</h3>
        <button onClick={handleSavePaymentConfig} className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-lg font-medium transition-colors">
          <Save size={18} /> Update Settings
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* INR Settings */}
        <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 space-y-6">
           <div className="flex items-center gap-2 text-white font-semibold border-b border-slate-700 pb-3">
             <QrCode className="text-emerald-500" />
             India (INR) Payment Settings
           </div>
           
           <div className="space-y-4">
              <div className="space-y-2">
                 <label className="text-sm font-medium text-slate-400">Merchant/UPI ID</label>
                 <input 
                   type="text" 
                   value={localPaymentConfig.upiId} 
                   onChange={(e) => setLocalPaymentConfig({...localPaymentConfig, upiId: e.target.value})}
                   className="w-full bg-slate-900 border border-slate-600 rounded-lg p-3 text-white focus:ring-2 focus:ring-emerald-500 outline-none"
                   placeholder="merchant@upi"
                 />
              </div>

              <div className="space-y-2">
                 <label className="text-sm font-medium text-slate-400">Merchant Display Name</label>
                 <input 
                   type="text" 
                   value={localPaymentConfig.merchantName} 
                   onChange={(e) => setLocalPaymentConfig({...localPaymentConfig, merchantName: e.target.value})}
                   className="w-full bg-slate-900 border border-slate-600 rounded-lg p-3 text-white focus:ring-2 focus:ring-emerald-500 outline-none"
                 />
              </div>

              <div className="space-y-2">
                 <label className="text-sm font-medium text-slate-400">QR Code Image URL</label>
                 <div className="flex gap-2">
                   <input 
                     type="text" 
                     value={localPaymentConfig.qrCodeUrl || ''} 
                     onChange={(e) => setLocalPaymentConfig({...localPaymentConfig, qrCodeUrl: e.target.value})}
                     className="flex-1 bg-slate-900 border border-slate-600 rounded-lg p-3 text-white focus:ring-2 focus:ring-emerald-500 outline-none"
                     placeholder="https://..."
                   />
                 </div>
                 {localPaymentConfig.qrCodeUrl && (
                    <div className="mt-2 p-2 bg-white rounded-lg w-fit">
                       <img src={localPaymentConfig.qrCodeUrl} alt="Preview" className="w-24 h-24 object-contain" />
                    </div>
                 )}
              </div>
           </div>
        </div>

        {/* USD Settings */}
        <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 space-y-6">
           <div className="flex items-center gap-2 text-white font-semibold border-b border-slate-700 pb-3">
             <CreditCard className="text-blue-500" />
             International (USD) Settings
           </div>

           <div className="space-y-4">
               <div className="space-y-2">
                 <label className="text-sm font-medium text-slate-400">PayPal / Business Email</label>
                 <input 
                   type="text" 
                   value={localPaymentConfig.paypalEmail} 
                   onChange={(e) => setLocalPaymentConfig({...localPaymentConfig, paypalEmail: e.target.value})}
                   className="w-full bg-slate-900 border border-slate-600 rounded-lg p-3 text-white focus:ring-2 focus:ring-blue-500 outline-none"
                 />
               </div>
               
               <div className="space-y-2">
                 <label className="text-sm font-medium text-slate-400">Support Email</label>
                 <input 
                   type="email" 
                   value={localPaymentConfig.supportEmail} 
                   onChange={(e) => setLocalPaymentConfig({...localPaymentConfig, supportEmail: e.target.value})}
                   className="w-full bg-slate-900 border border-slate-600 rounded-lg p-3 text-white focus:ring-2 focus:ring-blue-500 outline-none"
                 />
               </div>
           </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 flex flex-col">
      {/* Admin Header */}
      <header className="h-16 bg-slate-900 border-b border-slate-800 flex items-center justify-between px-6 shadow-lg z-20">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-red-600 rounded-lg flex items-center justify-center font-bold text-white shadow-lg shadow-red-900/20">
            A
          </div>
          <span className="font-bold text-xl text-white">Admin<span className="text-red-500">Panel</span></span>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-sm text-slate-400">
            Logged in as <span className="text-white font-mono">DIHANS</span>
          </div>
          <button onClick={onLogout} className="flex items-center gap-2 text-slate-400 hover:text-red-400 transition-colors">
            <LogOut size={18} />
            Sign Out
          </button>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <aside className="w-64 bg-slate-900 border-r border-slate-800 hidden md:flex flex-col">
          <nav className="p-4 space-y-2">
            <button 
              onClick={() => setActiveTab('dashboard')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${activeTab === 'dashboard' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:bg-slate-800'}`}
            >
              <Activity size={20} /> Dashboard
            </button>
            <button 
              onClick={() => setActiveTab('users')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${activeTab === 'users' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:bg-slate-800'}`}
            >
              <Users size={20} /> User Management
            </button>
            <button 
              onClick={() => setActiveTab('pricing')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${activeTab === 'pricing' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:bg-slate-800'}`}
            >
              <DollarSign size={20} /> Pricing Control
            </button>
            <button 
              onClick={() => setActiveTab('payments')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${activeTab === 'payments' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:bg-slate-800'}`}
            >
              <CreditCard size={20} /> Payment Settings
            </button>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto bg-slate-950 p-8">
           <div className="max-w-7xl mx-auto">
              <h2 className="text-2xl font-bold text-white mb-6 capitalize">{activeTab} Overview</h2>
              {activeTab === 'dashboard' && renderDashboard()}
              {activeTab === 'users' && renderUsers()}
              {activeTab === 'pricing' && renderPricing()}
              {activeTab === 'payments' && renderPayments()}
           </div>
        </main>
      </div>
    </div>
  );
};
