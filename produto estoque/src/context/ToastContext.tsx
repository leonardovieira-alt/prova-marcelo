import { createContext, useCallback, useContext, useState } from 'react'
import type { ReactNode } from 'react'

type ToastTipo = 'sucesso' | 'erro'

interface Toast {
  id: number
  tipo: ToastTipo
  mensagem: string
}

interface ToastContextValue {
  notificar: (tipo: ToastTipo, mensagem: string) => void
}

const ToastContext = createContext<ToastContextValue | null>(null)

interface ToastProviderProps {
  children: ReactNode
}

/** Estado compartilhado: mensagens de sucesso/erro exibidas por qualquer página. */
export function ToastProvider({ children }: ToastProviderProps) {
  const [toasts, setToasts] = useState<Toast[]>([])

  const notificar = useCallback((tipo: ToastTipo, mensagem: string) => {
    const id = Date.now() + Math.random()
    setToasts((atual) => [...atual, { id, tipo, mensagem }])
    setTimeout(() => setToasts((atual) => atual.filter((t) => t.id !== id)), 4000)
  }, [])

  return (
    <ToastContext.Provider value={{ notificar }}>
      {children}
      <div className="toast-area" aria-live="polite">
        {toasts.map((t) => (
          <div key={t.id} className={`toast toast--${t.tipo}`} role="status">
            {t.mensagem}
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export function useToast(): ToastContextValue {
  const ctx = useContext(ToastContext)
  if (!ctx) throw new Error('useToast deve ser usado dentro de ToastProvider')
  return ctx
}
