import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './styles.css'
import { Layout } from './components/Layout'
import { Home } from './pages/Home'
import { Busca, EmpresasHub, Locais, ParaSuaEmpresa, ListHub, MapaDoSite, NotFound, Noticias, PageView, ServicosHub } from './pages/Pages'
import { Proposta } from './pages/Proposta'
import { allPages } from './data/site'

const custom = new Set(['/noticias', '/atendimento/locais'])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="/servicos" element={<ServicosHub />} />
          <Route path="/empresas" element={<EmpresasHub />} />
          <Route path="/cooperativa" element={<ListHub id="cooperativa" />} />
          <Route path="/comunidade" element={<ListHub id="comunidade" />} />
          <Route path="/noticias" element={<Noticias />} />
          <Route path="/busca" element={<Busca />} />
          <Route path="/para-sua-empresa" element={<ParaSuaEmpresa />} />
          <Route path="/atendimento/locais" element={<Locais />} />
          <Route path="/mapa-do-site" element={<MapaDoSite />} />
          <Route path="/proposta" element={<Proposta />} />
          {allPages.filter((p) => !custom.has(p.path)).map((p) => <Route key={p.path} path={p.path} element={<PageView page={p} />} />)}
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
