import { useEffect, useState } from 'react'
import type { Produto } from '../types/produto'
import { produtoService } from '../services/produtoService'

/** Custom Hook: carrega um único produto por id (null = não encontrado). */
export function useProduto(id: string | undefined) {
  const [produto, setProduto] = useState<Produto | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let cancelado = false
    async function carregar() {
      if (!id) {
        setLoading(false)
        return
      }
      setLoading(true)
      setError(null)
      try {
        const dados = await produtoService.buscarPorId(id)
        if (!cancelado) setProduto(dados)
      } catch (err) {
        if (!cancelado)
          setError(err instanceof Error ? err.message : 'Erro inesperado ao carregar o produto.')
      } finally {
        if (!cancelado) setLoading(false)
      }
    }
    carregar()
    return () => {
      cancelado = true
    }
  }, [id])

  return { produto, loading, error }
}
