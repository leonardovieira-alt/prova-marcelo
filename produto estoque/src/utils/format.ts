import type { Indicadores, Produto } from '../types/produto'

export const LIMITE_ESTOQUE_BAIXO = 5

export const formatarPreco = (valor: number): string =>
  valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })

export function formatarData(iso: string): string {
  const [ano, mes, dia] = iso.split('-')
  return ano && mes && dia ? `${dia}/${mes}/${ano}` : iso
}

export function hojeISO(): string {
  const d = new Date()
  const mm = String(d.getMonth() + 1).padStart(2, '0')
  const dd = String(d.getDate()).padStart(2, '0')
  return `${d.getFullYear()}-${mm}-${dd}`
}

export function calcularIndicadores(produtos: Produto[]): Indicadores {
  return {
    totalProdutos: produtos.length,
    totalUnidades: produtos.reduce((soma, p) => soma + p.quantidade, 0),
    estoqueBaixo: produtos.filter((p) => p.quantidade < LIMITE_ESTOQUE_BAIXO).length,
  }
}
