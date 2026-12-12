import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <div className="state">
      <h1>404</h1>
      <p>Página não encontrada.</p>
      <Link className="btn" to="/">
        Ir para a listagem
      </Link>
    </div>
  )
}
