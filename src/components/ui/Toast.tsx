import React, { useCallback, useState, createContext, useContext } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2Icon, AlertCircleIcon, InfoIcon, XIcon } from 'lucide-react';
interface Toast {
  id: string;
  type: 'success' | 'error' | 'info';
  message: string;
}
interface ToastContextType {
  showToast: (type: Toast['type'], message: string) => void;
}
const ToastContext = createContext<ToastContextType | undefined>(undefined);
export function useToast() {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within ToastProvider');
  }
  return context;
}
export function ToastProvider({
  children
}: {
  children: React.ReactNode;
}) {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const showToast = useCallback((type: Toast['type'], message: string) => {
    const id = Math.random().toString(36).substr(2, 9);
    setToasts(prev => [...prev, {
      id,
      type,
      message
    }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 4000);
  }, []);
  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };
  return <ToastContext.Provider value={{
    showToast
  }}>
      {children}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3 pointer-events-none">
        <AnimatePresence>
          {toasts.map(toast => <motion.div key={toast.id} initial={{
          opacity: 0,
          y: 20,
          scale: 0.95
        }} animate={{
          opacity: 1,
          y: 0,
          scale: 1
        }} exit={{
          opacity: 0,
          x: 100,
          scale: 0.95
        }} transition={{
          type: 'spring',
          duration: 0.4
        }} className="pointer-events-auto">
              <div className={`flex items-start gap-3 px-4 py-3 rounded-lg shadow-xl border backdrop-blur-sm ${toast.type === 'success' ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300' : toast.type === 'error' ? 'bg-rose-500/10 border-rose-500/30 text-rose-300' : 'bg-cyan-500/10 border-cyan-500/30 text-cyan-300'}`}>
                {toast.type === 'success' && <CheckCircle2Icon className="w-5 h-5 flex-shrink-0 mt-0.5" />}
                {toast.type === 'error' && <AlertCircleIcon className="w-5 h-5 flex-shrink-0 mt-0.5" />}
                {toast.type === 'info' && <InfoIcon className="w-5 h-5 flex-shrink-0 mt-0.5" />}
                <p className="text-sm font-medium flex-1">{toast.message}</p>
                <button onClick={() => removeToast(toast.id)} className="text-current opacity-60 hover:opacity-100 transition-opacity">
                  <XIcon className="w-4 h-4" />
                </button>
              </div>
            </motion.div>)}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>;
}