import type { ReactNode } from 'react'

export function Loading({ texto = 'Carregando...' }: { texto?: string }) {
  return (
    <div className="state" role="status">
      <div className="spinner" />
      <p>{texto}</p>
    </div>
  )
}

interface ErrorMessageProps {
  mensagem: string
  onRetry?: () => void
}

export function ErrorMessage({ mensagem, onRetry }: ErrorMessageProps) {
  return (
    <div className="state state--erro" role="alert">
      <p>⚠️ {mensagem}</p>
      {onRetry && (
        <button className="btn" onClick={onRetry}>
          Tentar novamente
        </button>
      )}
    </div>
  )
}

interface EmptyStateProps {
  titulo: string
  children?: ReactNode
}

export function EmptyState({ titulo, children }: EmptyStateProps) {
  return (
    <div className="state">
      <p>{titulo}</p>
      {children}
    </div>
  )
}
