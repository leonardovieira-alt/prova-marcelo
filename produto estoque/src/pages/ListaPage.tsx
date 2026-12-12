import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import type { Produto } from '../types/produto'
import { useProdutos } from '../hooks/useProdutos'
import { useToast } from '../context/ToastContext'
import { calcularIndicadores } from '../utils/format'
import StockIndicators from '../components/StockIndicators'
import ProdutoFilters from '../components/ProdutoFilters'
import ProdutoList from '../components/ProdutoList'
import ConfirmDialog from '../components/ConfirmDialog'
import { EmptyState, ErrorMessage, Loading } from '../components/Feedback'

export default function ListaPage() {
  const { produtos, loading, error, recarregar, remover } = useProdutos()
  const { notificar } = useToast()

  const [busca, setBusca] = useState('')
  const [categoria, setCategoria] = useState('')
  const [paraExcluir, setParaExcluir] = useState<Produto | null>(null)
  const [excluindo, setExcluindo] = useState(false)

  // Indicadores derivados dos dados da API: recalculados a cada mudança na lista.
  const indicadores = useMemo(() => calcularIndicadores(produtos), [produtos])

  const categorias = useMemo(
    () => Array.from(new Set(produtos.map((p) => p.categoria))).sort(),
    [produtos],
  )

  const filtrados = useMemo(() => {
    const termo = busca.trim().toLowerCase()
    return produtos.filter(
      (p) =>
        (!termo || p.nome.toLowerCase().includes(termo)) &&
        (!categoria || p.categoria === categoria),
    )
  }, [produtos, busca, categoria])

  async function confirmarExclusao() {
    if (!paraExcluir || excluindo) return
    setExcluindo(true)
    try {
      await remover(paraExcluir.id)
      notificar('sucesso', `Produto "${paraExcluir.nome}" excluído com sucesso.`)
      setParaExcluir(null)
    } catch (err) {
      notificar('erro', err instanceof Error ? err.message : 'Falha ao excluir o produto.')
    } finally {
      setExcluindo(false)
    }
  }

  return (
    <>
      <div className="page-head">
        <h1>Produtos</h1>
        <Link className="btn btn--primario" to="/produtos/novo">
          + Novo produto
        </Link>
      </div>

      {loading && <Loading texto="Carregando produtos..." />}
      {error && <ErrorMessage mensagem={error} onRetry={recarregar} />}

      {!loading && !error && (
        <>
          <StockIndicators indicadores={indicadores} />

          {produtos.length === 0 ? (
            <EmptyState titulo="Nenhum produto cadastrado ainda.">
              <Link className="btn btn--primario" to="/produtos/novo">
                Cadastrar o primeiro produto
              </Link>
            </EmptyState>
          ) : (
            <>
              <ProdutoFilters
                busca={busca}
                categoria={categoria}
                categorias={categorias}
                onBuscaChange={setBusca}
                onCategoriaChange={setCategoria}
              />
              {filtrados.length === 0 ? (
                <EmptyState titulo="Nenhum produto encontrado para os critérios informados." />
              ) : (
                <ProdutoList produtos={filtrados} onExcluir={setParaExcluir} />
              )}
            </>
          )}
        </>
      )}

      {paraExcluir && (
        <ConfirmDialog
          titulo="Confirmar exclusão"
          mensagem={`Deseja realmente excluir "${paraExcluir.nome}"? Esta ação não pode ser desfeita.`}
          processando={excluindo}
          onConfirmar={confirmarExclusao}
          onCancelar={() => setParaExcluir(null)}
        />
      )}
    </>
  )
}
