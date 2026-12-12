import { Link, useParams } from 'react-router-dom'
import { useProduto } from '../hooks/useProduto'
import { LIMITE_ESTOQUE_BAIXO, formatarData, formatarPreco } from '../utils/format'
import { ErrorMessage, Loading } from '../components/Feedback'

export default function DetalhesPage() {
  const { id } = useParams<{ id: string }>()
  const { produto, loading, error } = useProduto(id)

  if (loading) return <Loading texto="Carregando produto..." />
  if (error) return <ErrorMessage mensagem={error} />
  if (!produto) {
    return (
      <div className="state">
        <p>Registro não encontrado.</p>
        <Link className="btn" to="/">
          Voltar à listagem
        </Link>
      </div>
    )
  }

  const campos: [string, string][] = [
    ['ID', produto.id],
    ['Nome', produto.nome],
    ['Descrição', produto.descricao],
    ['Categoria', produto.categoria],
    ['Preço', formatarPreco(produto.preco)],
    ['Quantidade em estoque', String(produto.quantidade)],
    ['Código SKU', produto.sku],
    ['Data de cadastro', formatarData(produto.dataCadastro)],
  ]

  return (
    <>
      <div className="page-head">
        <h1>{produto.nome}</h1>
        <div className="acoes">
          <Link className="btn" to="/">
            Voltar
          </Link>
          <Link className="btn btn--primario" to={`/produtos/${produto.id}/editar`}>
            Editar
          </Link>
        </div>
      </div>

      {produto.quantidade < LIMITE_ESTOQUE_BAIXO && (
        <p className="aviso">⚠️ Estoque baixo: menos de {LIMITE_ESTOQUE_BAIXO} unidades.</p>
      )}

      <dl className="detalhes">
        {campos.map(([rotulo, valor]) => (
          <div key={rotulo} className="detalhes__item">
            <dt>{rotulo}</dt>
            <dd>{valor}</dd>
          </div>
        ))}
      </dl>
    </>
  )
}
