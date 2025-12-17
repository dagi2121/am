
import React from 'react';
import { AlertTriangle, X, ShieldAlert, RefreshCw } from 'lucide-react';

interface SecurityAlertProps {
  isOpen: boolean;
  title: string;
  message: string;
  onClose: () => void;
  onRetry?: () => void;
  severity?: 'warning' | 'critical';
}

const SecurityAlert: React.FC<SecurityAlertProps> = ({ 
  isOpen, 
  title, 
  message, 
  onClose, 
  onRetry,
  severity = 'critical' 
}) => {
  if (!isOpen) return null;

  const isCritical = severity === 'critical';

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[100] flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden border-t-4 border-red-600">
        <div className="p-6">
          <div className="flex items-start gap-4">
            <div className={`p-3 rounded-full ${isCritical ? 'bg-red-100 text-red-600' : 'bg-yellow-100 text-yellow-600'}`}>
              {isCritical ? <ShieldAlert className="w-8 h-8" /> : <AlertTriangle className="w-8 h-8" />}
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-bold text-slate-900 mb-1">{title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed mb-4">
                {message}
              </p>
              
              <div className="bg-slate-50 p-3 rounded-lg border border-slate-200 mb-4">
                <p className="text-xs font-mono text-slate-500">
                  Error Code: <span className="text-slate-900 font-bold">SEC_ERR_0x{Math.floor(Math.random() * 9999)}</span>
                </p>
                <p className="text-xs font-mono text-slate-500 mt-1">
                  Timestamp: {new Date().toLocaleTimeString()}
                </p>
              </div>

              <div className="flex gap-3">
                {onRetry && (
                  <button 
                    onClick={onRetry}
                    className="flex-1 bg-slate-900 hover:bg-slate-800 text-white py-2.5 rounded-xl font-bold text-sm transition-colors flex items-center justify-center gap-2"
                  >
                    <RefreshCw className="w-4 h-4" />
                    Retry Connection
                  </button>
                )}
                <button 
                  onClick={onClose}
                  className="px-4 py-2.5 border border-slate-200 hover:bg-slate-50 text-slate-700 rounded-xl font-bold text-sm transition-colors"
                >
                  Dismiss
                </button>
              </div>
            </div>
          </div>
        </div>
        <div className="bg-slate-50 px-6 py-2 text-center">
            <p className="text-[10px] text-slate-400 uppercase font-bold tracking-wider flex items-center justify-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse"></span>
                System Security Monitor
            </p>
        </div>
      </div>
    </div>
  );
};

export default SecurityAlert;
