import { useState, useCallback } from 'react';
import { Toast, ToastType } from '@/components/Toast';

/**
 * useToast - Hook for managing toast notifications
 * 
 * Usage:
 * const { toasts, addToast, removeToast } = useToast();
 * addToast('Success!', 'success');
 */
export function useToast() {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const addToast = useCallback(
    (message: string, type: ToastType = 'info', duration = 3000) => {
      const id = `${Date.now()}-${Math.random()}`;
      const newToast: Toast = { id, message, type, duration };
      setToasts((prev) => [...prev, newToast]);
      return id;
    },
    []
  );

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  }, []);

  return { toasts, addToast, removeToast };
}
