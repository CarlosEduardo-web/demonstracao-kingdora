import { lazy } from 'react'
import { Route, Routes } from 'react-router'
import { LayoutPrincipal } from '@/componentes/layout/LayoutPrincipal'
// A landing page é carregada junto com o site (é o que o visitante vê primeiro).
import Inicio from '@/paginas/Inicio'

// Páginas secundárias são baixadas só quando visitadas.
const Privacidade = lazy(() => import('@/paginas/Privacidade'))
const NaoEncontrada = lazy(() => import('@/paginas/NaoEncontrada'))

// Ao criar uma página, adicione a rota aqui e em src/config/rotas-publicas.ts (sitemap).
export default function App() {
  return (
    <Routes>
      <Route element={<LayoutPrincipal />}>
        <Route index element={<Inicio />} />
        <Route path="privacidade" element={<Privacidade />} />
        <Route path="*" element={<NaoEncontrada />} />
      </Route>
    </Routes>
  )
}
