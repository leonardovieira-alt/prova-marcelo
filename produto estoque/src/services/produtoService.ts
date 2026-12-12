import type { Produto, ProdutoInput } from '../types/produto'
import { HttpError, request } from './api'

export const produtoService = {
  listar: () => request<Produto[]>('/produtos'),

  /** Retorna null quando o produto não existe (404). */
  async buscarPorId(id: string): Promise<Produto | null> {
    try {
      return await request<Produto>(`/produtos/${encodeURIComponent(id)}`)
    } catch (err) {
      if (err instanceof HttpError && err.status === 404) return null
      throw err
    }
  },

  cadastrar: (dados: ProdutoInput) =>
    request<Produto>('/produtos', { method: 'POST', body: JSON.stringify(dados) }),

  atualizar: (id: string, dados: Partial<ProdutoInput>) =>
    request<Produto>(`/produtos/${encodeURIComponent(id)}`, {
      method: 'PATCH',
      body: JSON.stringify(dados),
    }),

  excluir: (id: string) =>
    request<void>(`/produtos/${encodeURIComponent(id)}`, { method: 'DELETE' }),

  /** Verifica unicidade do SKU consultando os dados existentes na API. */
  async skuExiste(sku: string, ignorarId?: string): Promise<boolean> {
    const produtos = await request<Produto[]>('/produtos')
    const alvo = sku.trim().toUpperCase()
    return produtos.some((p) => p.id !== ignorarId && p.sku.trim().toUpperCase() === alvo)
  },
}
