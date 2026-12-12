import type { ProdutoFormErrors, ProdutoFormValues } from '../types/produto'

export const CATEGORIAS = [
  'Periféricos',
  'Monitores',
  'Acessórios',
  'Computadores',
  'Redes',
  'Armazenamento',
  'Outros',
]

export function parseNumero(valor: string): number {
  return Number(valor.replace(',', '.'))
}

/** Regras de validação compartilhadas entre cadastro e edição. */
export function validarProduto(v: ProdutoFormValues): ProdutoFormErrors {
  const erros: ProdutoFormErrors = {}

  if (v.nome.trim().length < 3) erros.nome = 'O nome é obrigatório e deve ter ao menos 3 caracteres.'
  if (v.descricao.trim().length < 10)
    erros.descricao = 'A descrição é obrigatória e deve ter ao menos 10 caracteres.'
  if (!v.categoria.trim()) erros.categoria = 'Selecione uma categoria.'

  const preco = parseNumero(v.preco)
  if (v.preco.trim() === '' || Number.isNaN(preco) || preco <= 0)
    erros.preco = 'Informe um preço maior que zero.'

  const qtd = parseNumero(v.quantidade)
  if (v.quantidade.trim() === '' || Number.isNaN(qtd) || !Number.isInteger(qtd) || qtd < 0)
    erros.quantidade = 'Informe um número inteiro maior ou igual a zero.'

  if (!v.sku.trim()) erros.sku = 'O código SKU é obrigatório.'

  return erros
}
