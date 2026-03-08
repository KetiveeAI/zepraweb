import React, { useEffect, useState } from 'react';
import { AlertCircle, X, CheckCircle2 } from 'lucide-react';
import { createRoot } from 'react-dom/client';

interface AlertProps {
  message: string;
  type?: 'error' | 'success' | 'info';
  onClose: () => void;
}

const AlertContent: React.FC<AlertProps> = ({ message, type = 'error', onClose }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // trigger enter animation
    requestAnimationFrame(() => setIsVisible(true));
    
    // Auto-close after 5 seconds
    const timer = setTimeout(() => {
      handleClose();
    }, 5000);
    return () => clearTimeout(timer);
  }, []);

  const handleClose = () => {
    setIsVisible(false);
    setTimeout(onClose, 300); // wait for exit animation
  };

  const Icon = type === 'success' ? CheckCircle2 : AlertCircle;
  const colorClass = type === 'success' ? 'text-emerald-400' : type === 'error' ? 'text-red-400' : 'text-blue-400';
  const borderClass = type === 'success' ? 'border-emerald-500/30' : type === 'error' ? 'border-red-500/30' : 'border-blue-500/30';
  const bgClass = type === 'success' ? 'bg-emerald-500/10' : type === 'error' ? 'bg-red-500/10' : 'bg-blue-500/10';

  return (
    <div className={`fixed bottom-4 right-4 z-[9999] transition-all duration-300 transform ${isVisible ? 'translate-y-0 opacity-100 scale-100' : 'translate-y-8 opacity-0 scale-95'}`}>
      <div className={`flex items-start gap-3 p-4 rounded-xl border backdrop-blur-xl shadow-2xl max-w-sm ${borderClass} bg-[#121214]/90`}>
        <div className={`shrink-0 p-1.5 rounded-lg ${bgClass}`}>
          <Icon className={`w-5 h-5 ${colorClass}`} />
        </div>
        <div className="flex-1 min-w-0 pt-1">
          <p className="text-sm font-medium text-white">{message}</p>
        </div>
        <button
          onClick={handleClose}
          className="shrink-0 p-1 text-zinc-500 hover:text-white transition-colors hover:bg-white/10 rounded-lg"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

// Singleton alert container manager
let alertContainer: HTMLDivElement | null = null;
let alertRoot: any = null;

export const showAlert = (message: string, type: 'error' | 'success' | 'info' = 'error') => {
  if (typeof window === 'undefined') return;

  if (!alertContainer) {
    alertContainer = document.createElement('div');
    document.body.appendChild(alertContainer);
    alertRoot = createRoot(alertContainer);
  }

  const closeAlert = () => {
    if (alertRoot) {
      alertRoot.render(null);
    }
  };

  alertRoot.render(<AlertContent message={message} type={type} onClose={closeAlert} />);
};
