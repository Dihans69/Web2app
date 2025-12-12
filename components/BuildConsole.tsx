import React, { useEffect, useRef, useState } from 'react';
import { BuildLog } from '../types';
import { Terminal, Download, X, CheckCircle } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

interface BuildConsoleProps {
  logs: BuildLog[];
  isComplete: boolean;
  onClose: () => void;
  appName: string;
}

// Mock data for the success screen analytics
const mockRetentionData = [
  { name: 'Web', retention: 15 },
  { name: 'Native', retention: 45 },
];

export const BuildConsole: React.FC<BuildConsoleProps> = ({ logs, isComplete, onClose, appName }) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs]);

  return (
    <div className="absolute inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4">
      <div className="bg-slate-900 border border-slate-700 rounded-xl shadow-2xl w-full max-w-2xl overflow-hidden flex flex-col max-h-[80vh]">
        
        {/* Header */}
        <div className="bg-slate-800 px-4 py-3 border-b border-slate-700 flex justify-between items-center">
          <div className="flex items-center gap-2 text-slate-200 font-mono text-sm">
            <Terminal size={16} />
            <span>native-forge-cli build --release</span>
          </div>
          <button onClick={onClose} className="text-slate-500 hover:text-white">
            <X size={18} />
          </button>
        </div>

        {/* Content Area */}
        {!isComplete ? (
          <div 
            ref={scrollRef}
            className="p-6 font-mono text-xs sm:text-sm h-96 overflow-y-auto space-y-2 bg-slate-950"
          >
            {logs.map((log) => (
              <div key={log.id} className="flex gap-3">
                <span className="text-slate-500">
                  [{new Date(log.timestamp).toLocaleTimeString([], { hour12: false, hour: '2-digit', minute:'2-digit', second:'2-digit' })}]
                </span>
                <span className={`
                  ${log.status === 'success' ? 'text-emerald-400' : ''}
                  ${log.status === 'error' ? 'text-red-400' : ''}
                  ${log.status === 'processing' ? 'text-blue-400' : ''}
                  ${log.status === 'pending' ? 'text-slate-400' : ''}
                `}>
                  {log.message}
                </span>
              </div>
            ))}
            <div className="animate-pulse text-blue-500">_</div>
          </div>
        ) : (
          <div className="p-8 flex flex-col items-center bg-slate-900 h-96 overflow-y-auto">
            <div className="w-16 h-16 bg-emerald-500/20 rounded-full flex items-center justify-center mb-4">
              <CheckCircle size={32} className="text-emerald-500" />
            </div>
            <h2 className="text-2xl font-bold text-white mb-2">Build Successful!</h2>
            <p className="text-slate-400 mb-6 text-center">
              Your native app "{appName}" is ready for deployment.
            </p>

            {/* Analytics Preview Chart */}
            <div className="w-full h-48 mb-6 bg-slate-800/50 rounded-lg p-4 border border-slate-700/50">
               <p className="text-xs text-slate-400 mb-2 uppercase tracking-wider font-semibold">Retention Projection (Day 30)</p>
               <ResponsiveContainer width="100%" height="100%">
                 <BarChart data={mockRetentionData} layout="vertical">
                    <XAxis type="number" hide />
                    <YAxis dataKey="name" type="category" stroke="#94a3b8" width={50} tick={{fontSize: 12}} />
                    <Tooltip 
                      cursor={{fill: 'transparent'}}
                      contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#f8fafc' }}
                    />
                    <Bar dataKey="retention" radius={[0, 4, 4, 0]} barSize={20}>
                      {mockRetentionData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={index === 1 ? '#3b82f6' : '#64748b'} />
                      ))}
                    </Bar>
                 </BarChart>
               </ResponsiveContainer>
            </div>

            <div className="flex gap-4 w-full">
              <button className="flex-1 bg-emerald-600 hover:bg-emerald-500 text-white py-3 rounded-lg font-medium flex items-center justify-center gap-2 transition-colors">
                <Download size={18} />
                Download APK
              </button>
              <button className="flex-1 bg-slate-700 hover:bg-slate-600 text-white py-3 rounded-lg font-medium transition-colors">
                Publish to Store
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
