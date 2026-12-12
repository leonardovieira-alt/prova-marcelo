import { useCallback, useEffect, useState } from 'react'
import type { Produto } from '../types/produto'
import { produtoService } from '../services/produtoService'

/**
 * Custom Hook: carrega a lista de produtos da API e expõe
 * estados de carregamento/erro, recarga e remoção local após exclusão.
 */
export function useProdutos() {
  const [produtos, setProdutos] = useState<Produto[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const carregar = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      setProdutos(await produtoService.listar())
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro inesperado ao carregar produtos.')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    carregar()
  }, [carregar])

  const remover = useCallback(async (id: string) => {
    await produtoService.excluir(id)
    setProdutos((atual) => atual.filter((p) => p.id !== id))
  }, [])

  return { produtos, loading, error, recarregar: carregar, remover }
}
