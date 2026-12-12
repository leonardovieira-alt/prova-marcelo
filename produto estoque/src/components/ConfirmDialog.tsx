interface ConfirmDialogProps {
  titulo: string
  mensagem: string
  processando?: boolean
  onConfirmar: () => void
  onCancelar: () => void
}

export default function ConfirmDialog({
  titulo,
  mensagem,
  processando = false,
  onConfirmar,
  onCancelar,
}: ConfirmDialogProps) {
  return (
    <div className="overlay" role="dialog" aria-modal="true" aria-labelledby="dialog-titulo">
      <div className="dialog">
        <h2 id="dialog-titulo">{titulo}</h2>
        <p>{mensagem}</p>
        <div className="dialog__acoes">
          <button className="btn" onClick={onCancelar} disabled={processando}>
            Cancelar
          </button>
          <button className="btn btn--perigo" onClick={onConfirmar} disabled={processando}>
            {processando ? 'Excluindo...' : 'Excluir'}
          </button>
        </div>
      </div>
    </div>
  )
}
