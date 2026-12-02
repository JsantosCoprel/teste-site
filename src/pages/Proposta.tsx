import { Link } from 'react-router-dom'
import { SECTION_BG, SECTIONS, allPages } from '../data/site'
import { Crumbs } from './Pages'

const HOJE = [
  ['Institucional', '17 itens', 'Mistura governança, programas sociais e posto de combustível.'],
  ['Energia', '16 itens', 'Distribuição, Geração e Comercialização juntas; serviços escondidos.'],
  ['Soluções', '5 itens', 'Conteúdo B2B no mesmo nível dos serviços residenciais.'],
  ['Telecom', '1 item', 'Menu inteiro para um único link externo.'],
  ['Comunicação', '13 itens', 'Agenda de desligamentos (serviço) junto com podcast e livros.'],
  ['Contato', '8 itens', 'Patrocínio e vagas misturados com atendimento.'],
  ['Seja um Fornecedor', '3 itens', 'Público muito específico no menu principal.'],
]

type St = 'Atende' | 'Parcial' | 'Não atende' | 'Validar'
const COR: Record<St, [string, string]> = { Atende: ['#E8F5E6', '#1A6B28'], Parcial: ['#FFF3DC', '#7A4F00'], 'Não atende': ['#FDECEA', '#A8322A'], Validar: ['#EEF1F5', '#3A4B5C'] }

const CONF: [string, string, St, string, string][] = [
  ['Tarifas vigentes com nº e data da resolução', 'REN 1.000', 'Parcial', 'Cita a REH 3.499/2025; tabelas em imagem e sem vigência.', '/servicos/tarifas'],
  ['Conexão: regulamentos, normas, etapas, prazos, formulários e documentos', 'REN 1.000', 'Parcial', 'Informação espalhada entre Nova ligação e RIC.', '/servicos/nova-ligacao'],
  ['Solicitar conexão e enviar documentos online', 'REN 1.000', 'Parcial', 'Formulários PF/PJ existem, sem upload e protocolo claros.', '/servicos/nova-ligacao'],
  ['Micro e minigeração: formulários padronizados ANEEL', 'REN 1.000 / REN 1.059', 'Não atende', 'Página de GD só explica o conceito.', '/servicos/geracao-distribuida'],
  ['Material de direitos e deveres', 'REN 1.000 Anexo I', 'Atende', 'Existe; falta caminho para ouvidoria e ANEEL.', '/servicos/direitos-e-deveres'],
  ['Campanhas educativas permanentes', 'REN 1.000', 'Não atende', 'Não aparecem no ramo de Energia.', '/comunidade/seguranca-e-uso-consciente'],
  ['Endereço e horário de atendimento e arrecadação', 'REN 1.000', 'Parcial', 'Páginas separadas; horários a conferir.', '/atendimento/locais'],
  ['Atendimento pela internet', 'REN 1.000 (opcional p/ permissionária)', 'Atende', 'Discoprel, mas a 2ª via fica escondida.', '/servicos/segunda-via'],
  ['Ouvidoria e caminho até a ANEEL', 'REN 1.000', 'Validar', 'Não existe página de ouvidoria.', '/atendimento/ouvidoria'],
  ['Acessibilidade plena', 'LBI art. 63 / NBR 17225:2025', 'Não atende', 'Tabelas em imagem e menus "#".', '/acessibilidade'],
  ['Política de privacidade e encarregado', 'LGPD', 'Validar', 'Duas URLs de privacidade; DPO a conferir.', '/privacidade'],
  ['Segurança no tratamento de dados', 'LGPD art. 46', 'Não atende', 'Sistema de medição com login em http.', '/servicos/sistema-de-medicao'],
  ['Tarifa Social e bandeiras', 'REN 1.000 / Lei 12.212', 'Atende', 'Páginas próprias.', '/servicos/tarifas/tarifa-social'],
]

export function Proposta() {
  const novas = allPages.filter((p) => p.isNew).length
  const comLegado = allPages.filter((p) => p.legacy?.length).length
  return (
    <>
      <div className="phead has-bg" style={{ backgroundImage: `linear-gradient(90deg, rgba(27,20,100,.96) 0%, rgba(27,20,100,.82) 45%, rgba(27,20,100,.35) 100%), url("${SECTION_BG.cooperativa}")` }}><div className="wrap">
        <Crumbs items={[{ label: 'Análise e proposta' }]} />
        <div className="inner"><div>
          <div className="eyebrow">Proposta de redesign · dezembro de 2026</div>
          <h1>Novo site da Coprel: organizado pelo que o cooperante precisa</h1>
          <p className="lead">O site atual se organiza pelo organograma: 7 menus, mais de 60 links e várias marcas misturadas. A proposta reorganiza tudo em menus por necessidade, mantém a identidade visual da Coprel, corrige os pontos regulatórios e prepara os redirecionamentos.</p>
        </div></div>
      </div></div>

      <div className="wrap" style={{ padding: '40px 24px 72px', display: 'grid', gap: 56 }}>
        <section aria-labelledby="h-n">
          <h2 id="h-n" className="sr-only">Números</h2>
          <div className="kpis">
            <div className="kpi" style={{ background: '#FDECEA' }}><b style={{ color: '#A8322A' }}>7 → 5</b>menus principais</div>
            <div className="kpi" style={{ background: '#ECEBF8' }}><b style={{ color: 'var(--indigo)' }}>{allPages.length}</b>páginas na proposta</div>
            <div className="kpi" style={{ background: '#E8F5E6' }}><b style={{ color: '#1A6B28' }}>{comLegado}</b>com de-para de URL antiga</div>
            <div className="kpi" style={{ background: '#FFF3DC' }}><b style={{ color: '#7A4F00' }}>{novas}</b>páginas novas ou reformuladas</div>
          </div>
        </section>

        <section aria-labelledby="h-a">
          <h2 id="h-a">Arquitetura: antes e depois</h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 32, marginTop: 20 }}>
            <div style={{ flex: '1 1 320px' }}>
              <h3 style={{ color: 'var(--muted)', marginBottom: 12 }}>Hoje</h3>
              <div style={{ display: 'grid', gap: 8 }}>
                {HOJE.map(([m, q, o]) => <div key={m} className="box" style={{ padding: 14, background: '#FAFBFC' }}><div style={{ display: 'flex', justifyContent: 'space-between' }}><strong>{m}</strong><span style={{ fontSize: 13, color: 'var(--muted)' }}>{q}</span></div><p style={{ fontSize: 14, color: 'var(--muted)', marginTop: 4 }}>{o}</p></div>)}
              </div>
            </div>
            <div style={{ flex: '2 1 560px' }}>
              <h3 style={{ marginBottom: 12 }}>Proposta</h3>
              <div className="grid" style={{ ['--min' as string]: '200px' }}>
                {SECTIONS.map((s) => {
                  const n = allPages.filter((p) => p.section === s.id).length
                  return <Link key={s.id} to={s.path} className="card" style={{ background: 'var(--indigo)', color: '#fff', borderColor: 'var(--indigo)' }}><h3 style={{ color: '#fff' }}>{s.label}</h3><p style={{ color: '#D9D7F0' }}>{s.desc}</p><span style={{ fontSize: 13, color: 'var(--lime)' }}>{n} páginas</span></Link>
                })}
              </div>
              <p className="note" style={{ marginTop: 12 }}>Barra superior fixa com emergência, WhatsApp, Trabalhe conosco, Fornecedores e Intranet. Atendimento e Discoprel sempre visíveis.</p>
            </div>
          </div>
        </section>

        <section aria-labelledby="h-b">
          <h2 id="h-b">Referência de mercado: o que trouxemos da Energisa</h2>
          <p style={{ color: 'var(--muted)', marginTop: 8, maxWidth: 820 }}>Analisamos o site da Energisa, grupo que também reúne várias empresas, para validar as escolhas da proposta.</p>
          <div className="tbl-wrap">
            <table>
              <caption className="sr-only">Boas práticas adotadas</caption>
              <thead><tr><th scope="col">Prática</th><th scope="col">Como a Energisa faz</th><th scope="col">Na proposta da Coprel</th></tr></thead>
              <tbody>
                <tr><th scope="row">Marcas fora do menu</th><td>Faixa no topo com as marcas do grupo</td><td>Faixa com Coprel, Coprel Energia, Coprel Soluções e Coprel Telecom</td></tr>
                <tr><th scope="row">Serviços pela situação</th><td>Estou sem energia, Vou me mudar, Faturas, Meu cadastro</td><td><Link to="/servicos">6 grupos pela situação do cooperante</Link></td></tr>
                <tr><th scope="row">Separar pessoa e empresa</th><td>Para sua casa e Para sua empresa</td><td>Abas na home e página <Link to="/para-sua-empresa">Para sua empresa</Link></td></tr>
                <tr><th scope="row">Atalhos logo no topo da home</th><td>Quadro com 6 serviços e abas</td><td>Central de serviços sobre o banner</td></tr>
                <tr><th scope="row">Cookies com opção de rejeitar</th><td>Rejeitar, Aceitar e Preferências</td><td>Banner de cookies conforme a LGPD</td></tr>
                <tr><th scope="row">Acessibilidade sempre visível</th><td>Botão fixo de acessibilidade</td><td>Botão com tamanho do texto e alto contraste</td></tr>
                <tr><th scope="row">Pesquisa de satisfação</th><td>Nota de 0 a 10 no fim da página</td><td>NPS no rodapé, pronto para integrar ao CRM</td></tr>
                <tr><th scope="row">Páginas de serviço diretas</th><td>Sem banner de foto, título e ação em destaque</td><td>Serviços com cabeçalho simples e ícone; fotos só em empresas, cooperativa e comunidade</td></tr>
              </tbody>
            </table>
          </div>
        </section>

        <section aria-labelledby="h-c">
          <h2 id="h-c">Conformidade regulatória</h2>
          <p style={{ color: 'var(--muted)', marginTop: 8, maxWidth: 820 }}>O que a REN ANEEL 1.000/2021, a Lei Brasileira de Inclusão e a LGPD pedem do site de uma distribuidora, como está hoje e onde a proposta resolve. Os itens "Validar" precisam de confirmação do regulatório e do jurídico.</p>
          <div className="tbl-wrap">
            <table>
              <caption className="sr-only">Matriz de conformidade</caption>
              <thead><tr><th scope="col">Requisito</th><th scope="col">Base</th><th scope="col">Hoje</th><th scope="col">Situação atual</th><th scope="col">Na proposta</th></tr></thead>
              <tbody>
                {CONF.map(([r, b, s, h, to]) => (
                  <tr key={r}>
                    <th scope="row" style={{ background: 'none', fontWeight: 600, whiteSpace: 'normal' }}>{r}</th>
                    <td style={{ color: 'var(--muted)' }}>{b}</td>
                    <td><span className="badge" style={{ background: COR[s][0], color: COR[s][1] }}>{s}</span></td>
                    <td>{h}</td>
                    <td><Link to={to}>Ver página</Link></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="note">Este quadro é um checklist de trabalho, não um parecer jurídico.</p>
        </section>

        <section aria-labelledby="h-p">
          <h2 id="h-p">Próximos passos</h2>
          <ol className="steps">
            <li><strong>Validar</strong><span>Regulatório e jurídico revisam a matriz de conformidade.</span></li>
            <li><strong>Completar o inventário</strong><span>Mapear no Funnels os ramos Institucional, Comunicação e Contato.</span></li>
            <li><strong>Migrar conteúdo</strong><span>Preencher os blocos marcados como "a migrar".</span></li>
            <li><strong>Redirecionar</strong><span>Aplicar 301 com base no <Link to="/mapa-do-site">de-para</Link>.</span></li>
          </ol>
        </section>
      </div>
    </>
  )
}
