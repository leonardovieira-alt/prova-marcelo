import { Link } from 'react-router-dom'
import type { Produto } from '../types/produto'
import { LIMITE_ESTOQUE_BAIXO, formatarPreco } from '../utils/format'

interface ProdutoListProps {
  produtos: Produto[]
  onExcluir: (produto: Produto) => void
}

/** Tabela em telas largas; vira lista de cartões em telas pequenas (via CSS). */
export default function ProdutoList({ produtos, onExcluir }: ProdutoListProps) {
  return (
    <table className="tabela">
      <thead>
        <tr>
          <th>Nome</th>
          <th>Categoria</th>
          <th>Preço</th>
          <th>Estoque</th>
          <th>SKU</th>
          <th>Ações</th>
        </tr>
      </thead>
      <tbody>
        {produtos.map((p) => (
          <tr key={p.id}>
            <td data-label="Nome">{p.nome}</td>
            <td data-label="Categoria">{p.categoria}</td>
            <td data-label="Preço">{formatarPreco(p.preco)}</td>
            <td data-label="Estoque">
              <span className={p.quantidade < LIMITE_ESTOQUE_BAIXO ? 'badge badge--baixo' : 'badge'}>
                {p.quantidade}
              </span>
            </td>
            <td data-label="SKU">{p.sku}</td>
            <td data-label="Ações" className="acoes">
              <Link className="btn btn--sm" to={`/produtos/${p.id}`}>
                Ver
              </Link>
              <Link className="btn btn--sm" to={`/produtos/${p.id}/editar`}>
                Editar
              </Link>
              <button className="btn btn--sm btn--perigo" onClick={() => onExcluir(p)}>
                Excluir
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
