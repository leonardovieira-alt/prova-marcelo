export interface Produto {
  id: string
  nome: string
  descricao: string
  categoria: string
  preco: number
  quantidade: number
  sku: string
  dataCadastro: string
}

/** Dados enviados ao cadastrar (id é gerado pela API). */
export type ProdutoInput = Omit<Produto, 'id'>

/** Valores do formulário (campos numéricos como texto até a validação). */
export interface ProdutoFormValues {
  nome: string
  descricao: string
  categoria: string
  preco: string
  quantidade: string
  sku: string
}

export type ProdutoFormErrors = Partial<Record<keyof ProdutoFormValues, string>>

export interface Indicadores {
  totalProdutos: number
  totalUnidades: number
  estoqueBaixo: number
}
