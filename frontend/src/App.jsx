import { Route, Routes } from 'react-router'
import AssinarNewsletter from './pages/AssinarNewsletter.jsx'
import CadastrarProduto from './pages/CadastrarProduto.jsx'

export default function App() {
  return (
    <Routes>
      <Route path="/assinar-newsletter" element={<AssinarNewsletter />} />
      <Route path="/cadastrar-produto" element={<CadastrarProduto />} />
    </Routes>
  )
}