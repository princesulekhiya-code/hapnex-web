import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle, AlertCircle, Info, AlertTriangle } from 'lucide-react';

export type ToastType = 'success' | 'error' | 'info' | 'warning';

export interface Toast {
    id: string;
    type: ToastType;
    title: string;
    message?: string;
    duration?: number;
}

interface ToastProps {
    toast: Toast;
    onClose: (id: string) => void;
}

const icons = {
    success: CheckCircle,
    error: AlertCircle,
    info: Info,
    warning: AlertTriangle,
};

const colors = {
    success: '#10b981',
    error: '#ef4444',
    info: '#3b82f6',
    warning: '#f59e0b',
};

const ToastItem: React.FC<ToastProps> = ({ toast, onClose }) => {
    const Icon = icons[toast.type];
    const color = colors[toast.type];

    React.useEffect(() => {
        const timer = setTimeout(() => {
            onClose(toast.id);
        }, toast.duration || 5000);

        return () => clearTimeout(timer);
    }, [toast.id, toast.duration, onClose]);

    return (
        <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, x: 100, scale: 0.95 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            style={{
                background: 'var(--surface)',
                border: `1px solid ${color}33`,
                borderRadius: '14px',
                padding: '1rem 1.25rem',
                backdropFilter: 'blur(18px)',
                boxShadow: `0 20px 60px rgba(0, 0, 0, 0.3), 0 0 0 1px ${color}22`,
                display: 'flex',
                alignItems: 'flex-start',
                gap: '0.75rem',
                minWidth: '320px',
                maxWidth: '420px',
            }}
        >
            <Icon size={22} color={color} style={{ flexShrink: 0, marginTop: '2px' }} />
            <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 600, color: 'var(--text-1)', marginBottom: '0.25rem' }}>
                    {toast.title}
                </div>
                {toast.message && (
                    <div style={{ fontSize: '0.9rem', color: 'var(--text-2)' }}>
                        {toast.message}
                    </div>
                )}
            </div>
            <button
                onClick={() => onClose(toast.id)}
                style={{
                    background: 'transparent',
                    border: 'none',
                    color: 'var(--text-3)',
                    cursor: 'pointer',
                    padding: '4px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    borderRadius: '6px',
                    transition: 'all 0.2s',
                }}
                onMouseEnter={(e) => {
                    e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
                    e.currentTarget.style.color = 'var(--text-1)';
                }}
                onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'transparent';
                    e.currentTarget.style.color = 'var(--text-3)';
                }}
                aria-label="Close notification"
            >
                <X size={18} />
            </button>
        </motion.div>
    );
};

interface ToastContainerProps {
    toasts: Toast[];
    onClose: (id: string) => void;
}

const ToastContainer: React.FC<ToastContainerProps> = ({ toasts, onClose }) => {
    return (
        <div
            style={{
                position: 'fixed',
                top: '5rem',
                right: '1.5rem',
                zIndex: 10000,
                display: 'flex',
                flexDirection: 'column',
                gap: '0.75rem',
            }}
        >
            <AnimatePresence>
                {toasts.map((toast) => (
                    <ToastItem key={toast.id} toast={toast} onClose={onClose} />
                ))}
            </AnimatePresence>
        </div>
    );
};

export default ToastContainer;
