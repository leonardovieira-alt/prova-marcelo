import { useTheme } from '../hooks/useTheme'
import type { ThemePreference } from '../hooks/useTheme'

const OPCOES: { valor: ThemePreference; rotulo: string }[] = [
  { valor: 'light', rotulo: '☀️ Claro' },
  { valor: 'dark', rotulo: '🌙 Escuro' },
  { valor: 'system', rotulo: '💻 Sistema' },
]

export default function ThemeSelector() {
  const { preferencia, alterar } = useTheme()

  return (
    <div className="theme" role="group" aria-label="Tema do site">
      {OPCOES.map((o) => (
        <button
          key={o.valor}
          type="button"
          className={preferencia === o.valor ? 'theme__op theme__op--ativo' : 'theme__op'}
          aria-pressed={preferencia === o.valor}
          onClick={() => alterar(o.valor)}
        >
          {o.rotulo}
        </button>
      ))}
    </div>
  )
}
