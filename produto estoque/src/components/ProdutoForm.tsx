import { useState } from 'react'
import type { FormEvent } from 'react'
import type { ProdutoFormErrors, ProdutoFormValues } from '../types/produto'
import { CATEGORIAS, validarProduto } from '../utils/validation'
import FormField from './FormField'

interface ProdutoFormProps {
  valoresIniciais: ProdutoFormValues
  textoBotao: string
  dataCadastro?: string
  /** Retorna erros de negócio (ex.: SKU duplicado) detectados fora do formulário. */
  onSubmit: (valores: ProdutoFormValues) => Promise<ProdutoFormErrors | void>
  onCancelar: () => void
}

export const VALORES_VAZIOS: ProdutoFormValues = {
  nome: '',
  descricao: '',
  categoria: '',
  preco: '',
  quantidade: '',
  sku: '',
}

export default function ProdutoForm({
  valoresIniciais,
  textoBotao,
  dataCadastro,
  onSubmit,
  onCancelar,
}: ProdutoFormProps) {
  const [valores, setValores] = useState<ProdutoFormValues>(valoresIniciais)
  const [erros, setErros] = useState<ProdutoFormErrors>({})
  const [enviando, setEnviando] = useState(false)

  const categorias = CATEGORIAS.includes(valores.categoria) || !valores.categoria
    ? CATEGORIAS
    : [...CATEGORIAS, valores.categoria]

  function alterar(campo: keyof ProdutoFormValues, valor: string) {
    setValores((atual) => ({ ...atual, [campo]: valor }))
    if (erros[campo]) setErros((atual) => ({ ...atual, [campo]: undefined }))
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (enviando) return

    const errosValidacao = validarProduto(valores)
    setErros(errosValidacao)
    if (Object.keys(errosValidacao).length > 0) return

    setEnviando(true)
    try {
      const errosNegocio = await onSubmit(valores)
      if (errosNegocio) setErros(errosNegocio)
    } finally {
      setEnviando(false)
    }
  }

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      <FormField id="nome" label="Nome" erro={erros.nome}>
        <input id="nome" value={valores.nome} onChange={(e) => alterar('nome', e.target.value)} />
      </FormField>

      <FormField id="descricao" label="Descrição" erro={erros.descricao}>
        <textarea
          id="descricao"
          rows={3}
          value={valores.descricao}
          onChange={(e) => alterar('descricao', e.target.value)}
        />
      </FormField>

      <div className="form__linha">
        <FormField id="categoria" label="Categoria" erro={erros.categoria}>
          <select
            id="categoria"
            value={valores.categoria}
            onChange={(e) => alterar('categoria', e.target.value)}
          >
            <option value="">Selecione...</option>
            {categorias.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </FormField>

        <FormField id="sku" label="Código SKU" erro={erros.sku}>
          <input id="sku" value={valores.sku} onChange={(e) => alterar('sku', e.target.value)} />
        </FormField>
      </div>

      <div className="form__linha">
        <FormField id="preco" label="Preço (R$)" erro={erros.preco}>
          <input
            id="preco"
            inputMode="decimal"
            value={valores.preco}
            onChange={(e) => alterar('preco', e.target.value)}
          />
        </FormField>

        <FormField id="quantidade" label="Quantidade" erro={erros.quantidade}>
          <input
            id="quantidade"
            inputMode="numeric"
            value={valores.quantidade}
            onChange={(e) => alterar('quantidade', e.target.value)}
          />
        </FormField>
      </div>

      {dataCadastro && (
        <p className="form__info">Data de cadastro: {dataCadastro} (preenchimento automático)</p>
      )}

      <div className="form__acoes">
        <button type="button" className="btn" onClick={onCancelar} disabled={enviando}>
          Cancelar
        </button>
        <button type="submit" className="btn btn--primario" disabled={enviando}>
          {enviando ? 'Salvando...' : textoBotao}
        </button>
      </div>
    </form>
  )
}
