import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { ToastProvider } from './context/ToastContext'
import Layout from './components/Layout'
import ListaPage from './pages/ListaPage'
import CadastroPage from './pages/CadastroPage'
import EdicaoPage from './pages/EdicaoPage'
import DetalhesPage from './pages/DetalhesPage'
import NotFoundPage from './pages/NotFoundPage'

export default function App() {
  return (
    <BrowserRouter>
      <ToastProvider>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<ListaPage />} />
            <Route path="/produtos/novo" element={<CadastroPage />} />
            <Route path="/produtos/:id" element={<DetalhesPage />} />
            <Route path="/produtos/:id/editar" element={<EdicaoPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </ToastProvider>
    </BrowserRouter>
  )
}
