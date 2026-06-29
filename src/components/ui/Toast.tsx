'use client'

import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle, X } from 'lucide-react'

export interface ToastMessage {
  id: string
  message: string
  type: 'success' | 'info' | 'warning'
}

interface ToastProps {
  toasts: ToastMessage[]
  onRemove: (id: string) => void
}

export default function Toast({ toasts, onRemove }: ToastProps) {
  return (
    <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[9999] flex flex-col gap-2 items-center pointer-events-none">
      <AnimatePresence>
        {toasts.map((toast) => (
          <ToastItem key={toast.id} toast={toast} onRemove={onRemove} />
        ))}
      </AnimatePresence>
    </div>
  )
}

function ToastItem({ toast, onRemove }: { toast: ToastMessage; onRemove: (id: string) => void }) {
  useEffect(() => {
    const t = setTimeout(() => onRemove(toast.id), 3200)
    return () => clearTimeout(t)
  }, [toast.id, onRemove])

  const colors = {
    success: 'bg-[#0ABFBF] text-black',
    info: 'bg-[#1A1A1A] text-white border border-[#333]',
    warning: 'bg-[#C9A84C] text-black',
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 10, scale: 0.95 }}
      transition={{ type: 'spring', stiffness: 400, damping: 28 }}
      className={`pointer-events-auto flex items-center gap-2 px-5 py-3 rounded-full shadow-2xl text-sm font-semibold ${colors[toast.type]}`}
    >
      <CheckCircle size={15} />
      {toast.message}
    </motion.div>
  )
}
