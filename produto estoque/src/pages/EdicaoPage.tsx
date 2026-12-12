import { Link, useNavigate, useParams } from 'react-router-dom'
import type { ProdutoFormErrors, ProdutoFormValues } from '../types/produto'
import { produtoService } from '../services/produtoService'
import { useProduto } from '../hooks/useProduto'
import { useToast } from '../context/ToastContext'
import { formatarData } from '../utils/format'
import { parseNumero } from '../utils/validation'
import ProdutoForm from '../components/ProdutoForm'
import { ErrorMessage, Loading } from '../components/Feedback'

export default function EdicaoPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { notificar } = useToast()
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

  async function salvar(v: ProdutoFormValues): Promise<ProdutoFormErrors | void> {
    if (!produto) return
    try {
      if (await produtoService.skuExiste(v.sku, produto.id)) {
        return { sku: 'Já existe um produto cadastrado com este SKU.' }
      }
      await produtoService.atualizar(produto.id, {
        nome: v.nome.trim(),
        descricao: v.descricao.trim(),
        categoria: v.categoria,
        preco: parseNumero(v.preco),
        quantidade: parseNumero(v.quantidade),
        sku: v.sku.trim().toUpperCase(),
      })
      notificar('sucesso', 'Produto atualizado com sucesso.')
      navigate('/')
    } catch (err) {
      notificar('erro', err instanceof Error ? err.message : 'Falha ao atualizar o produto.')
    }
  }

  return (
    <>
      <h1>Editar produto</h1>
      <ProdutoForm
        valoresIniciais={{
          nome: produto.nome,
          descricao: produto.descricao,
          categoria: produto.categoria,
          preco: String(produto.preco),
          quantidade: String(produto.quantidade),
          sku: produto.sku,
        }}
        textoBotao="Salvar alterações"
        dataCadastro={formatarData(produto.dataCadastro)}
        onSubmit={salvar}
        onCancelar={() => navigate('/')}
      />
    </>
  )
}
