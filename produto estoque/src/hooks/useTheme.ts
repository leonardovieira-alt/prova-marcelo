import { useCallback, useEffect, useState } from 'react'

export type ThemePreference = 'light' | 'dark' | 'system'

const STORAGE_KEY = 'tema'

function lerPreferencia(): ThemePreference {
  try {
    const salvo = localStorage.getItem(STORAGE_KEY)
    if (salvo === 'light' || salvo === 'dark' || salvo === 'system') return salvo
  } catch {
    /* localStorage indisponível: usa o padrão */
  }
  return 'system'
}

function sistemaEscuro(): boolean {
  return window.matchMedia('(prefers-color-scheme: dark)').matches
}

function aplicar(pref: ThemePreference) {
  const escuro = pref === 'dark' || (pref === 'system' && sistemaEscuro())
  document.documentElement.dataset.theme = escuro ? 'dark' : 'light'
}

/**
 * Custom Hook: gerencia o tema (claro, escuro ou padrão do sistema),
 * persiste a escolha e acompanha mudanças do sistema operacional.
 */
export function useTheme() {
  const [preferencia, setPreferencia] = useState<ThemePreference>(lerPreferencia)

  useEffect(() => {
    aplicar(preferencia)
    if (preferencia !== 'system') return

    const media = window.matchMedia('(prefers-color-scheme: dark)')
    const aoMudar = () => aplicar('system')
    media.addEventListener('change', aoMudar)
    return () => media.removeEventListener('change', aoMudar)
  }, [preferencia])

  const alterar = useCallback((nova: ThemePreference) => {
    try {
      localStorage.setItem(STORAGE_KEY, nova)
    } catch {
      /* ignora falha de armazenamento */
    }
    setPreferencia(nova)
  }, [])

  return { preferencia, alterar }
}
