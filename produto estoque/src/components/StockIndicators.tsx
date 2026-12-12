import type { Indicadores } from '../types/produto'

interface StockIndicatorsProps {
  indicadores: Indicadores
}

export default function StockIndicators({ indicadores }: StockIndicatorsProps) {
  const itens = [
    { rotulo: 'Produtos cadastrados', valor: indicadores.totalProdutos, classe: '' },
    { rotulo: 'Unidades em estoque', valor: indicadores.totalUnidades, classe: '' },
    { rotulo: 'Estoque baixo (< 5)', valor: indicadores.estoqueBaixo, classe: 'card--alerta' },
  ]

  return (
    <section className="indicadores" aria-label="Indicadores de estoque">
      {itens.map((i) => (
        <div key={i.rotulo} className={`card ${i.classe}`}>
          <span className="card__valor">{i.valor}</span>
          <span className="card__rotulo">{i.rotulo}</span>
        </div>
      ))}
    </section>
  )
}
