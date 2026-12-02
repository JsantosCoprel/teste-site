import type { Block, Page, SectionId } from './types'

export const CONTATOS = {
  emergencia: '116',
  gratuito: '0800 116 0116',
  gratuito2: '0800 051 3196',
  whatsapp: '0800 701 3196',
  whatsappLink: 'https://wa.me/555508007013196',
  discoprel: 'https://discoprel.coprel.com.br/',
  segundaVia: 'https://discoprel.coprel.com.br/login-cliente-uc-debito-segunda-via',
  fixo: '(54) 3199 5800',
  endereco: 'Av. Brasil, 2530, Ibirubá (RS), CEP 98.200-000',
}

const canais: Block = {
  t: 'cta',
  title: 'Como solicitar',
  desc: 'Escolha o canal mais prático. O atendimento é gratuito.',
  actions: [
    { label: 'Discoprel (online)', href: CONTATOS.discoprel, kind: 'primary' },
    { label: `WhatsApp ${CONTATOS.whatsapp}`, href: CONTATOS.whatsappLink, kind: 'secondary' },
    { label: 'Atendimento presencial', href: '/atendimento/locais', kind: 'secondary' },
  ],
}

const migrar = (text?: string): Block => ({ t: 'migrar', text })

type SvcOpts = {
  group: string
  icon: string
  quem?: string
  docs?: string[]
  prazo?: string
  extra?: Block[]
  legacy?: string[]
  action?: Block
  isNew?: boolean
  compliance?: string
}

function svc(slug: string, title: string, summary: string, o: SvcOpts): Page {
  const blocks: Block[] = [{ t: 'text', title: 'O que é', body: summary }]
  if (o.quem) blocks.push({ t: 'text', title: 'Quem pode solicitar', body: o.quem })
  if (o.docs?.length) blocks.push({ t: 'list', title: 'Documentos e informações', items: o.docs })
  blocks.push({ t: 'text', title: 'Prazo', body: o.prazo ?? '[Prazo regulatório a confirmar com a área responsável]' })
  if (o.extra) blocks.push(...o.extra)
  const hasForm = o.extra?.some((b) => b.t === 'form')
  if (o.action) blocks.push(o.action)
  else if (!hasForm) blocks.push(canais)
  return { path: `/servicos/${slug}`, title, section: 'servicos', group: o.group, summary, kind: 'service', icon: o.icon, legacy: o.legacy, isNew: o.isNew, compliance: o.compliance, blocks }
}

function info(section: SectionId, path: string, title: string, summary: string, blocks: Block[], extra: Partial<Page> = {}): Page {
  return { path, title, section, summary, kind: 'info', blocks: blocks.length ? blocks : [migrar()], ...extra }
}

const L = (p: string) => `coprel.com.br${p}`
const S = (p: string) => L(`/energia/distribuicao/servicos/${p}`)

/* ---------------- SERVIÇOS ---------------- */

export const servicos: Page[] = [
  svc('segunda-via', '2ª via da fatura', 'Emita a segunda via da sua conta de energia com o código da unidade consumidora (UC) e o CPF ou CNPJ do titular.', {
    group: 'Fatura e pagamento', icon: 'fatura',
    quem: 'Titular da unidade consumidora ou pessoa autorizada.',
    docs: ['Código da unidade consumidora (UC), impresso na fatura', 'CPF ou CNPJ do titular'],
    prazo: 'Imediato.',
    legacy: [L('/ (atalho da home)'), 'discoprel.coprel.com.br/login-cliente-uc-debito-segunda-via'],
    action: { t: 'cta', title: 'Emitir agora', desc: 'Sem login: basta a UC e o documento do titular.', actions: [
      { label: 'Emitir 2ª via no Discoprel', href: CONTATOS.segundaVia, kind: 'primary' },
      { label: 'Pedir pelo WhatsApp', href: CONTATOS.whatsappLink, kind: 'secondary' },
    ] },
  }),
  svc('debito-automatico', 'Débito automático', 'Cadastre a fatura de energia para pagamento automático na sua conta bancária.', {
    group: 'Fatura e pagamento', icon: 'banco', legacy: [S('debito-automatico')],
    docs: ['Código da UC', 'Banco, agência e conta do titular'],
    extra: [migrar('Lista de bancos conveniados.')],
  }),
  svc('entenda-sua-conta', 'Entenda sua conta', 'Veja o que significa cada campo da fatura: consumo, tarifas, bandeira, impostos e contribuição de iluminação pública.', {
    group: 'Fatura e pagamento', icon: 'ajuda', legacy: [S('entenda-sua-conta')], prazo: 'Não se aplica.',
    extra: [migrar('Imagem da fatura com legenda numerada, em HTML acessível.')],
  }),
  svc('simulador-de-consumo', 'Simulador de consumo', 'Calcule quanto seus aparelhos gastam por mês e estime o valor da conta.', {
    group: 'Fatura e pagamento', icon: 'calc', legacy: [L('/energia/simulador-de-consumo')], prazo: 'Não se aplica.',
    action: { t: 'cta', title: 'Usar o simulador', desc: 'Ferramenta mantida, apenas com novo visual.', actions: [{ label: 'Abrir simulador', href: '#', kind: 'primary' }] },
  }),
  svc('falta-de-energia', 'Estou sem energia', 'Informe falta de energia e acompanhe as interrupções em andamento na sua região.', {
    group: 'Falta de energia', icon: 'raio', isNew: true, prazo: 'Atendimento emergencial 24 horas.',
    legacy: [L('/ (atalho "Consultar interrupções")')],
    extra: [{ t: 'notice', tone: 'warn', text: 'Fio caído ou risco de choque? Não se aproxime. Ligue 116 imediatamente.' }],
    action: { t: 'cta', title: 'Avisar a Coprel', desc: 'Tenha o código da UC em mãos.', actions: [
      { label: 'Ligar 116', href: 'tel:116', kind: 'primary' },
      { label: `WhatsApp ${CONTATOS.whatsapp}`, href: CONTATOS.whatsappLink, kind: 'secondary' },
      { label: 'Ver desligamentos programados', href: '/servicos/desligamentos-programados', kind: 'secondary' },
    ] },
  }),
  svc('desligamentos-programados', 'Desligamentos programados', 'Consulte por cidade as manutenções com desligamento já agendadas na rede.', {
    group: 'Falta de energia', icon: 'agenda', prazo: 'Divulgação antecipada conforme a REN ANEEL 1.000/2021.',
    legacy: [L('/agenda-desligamentos')],
    extra: [{ t: 'table', title: 'Próximos desligamentos', cols: ['Cidade', 'Data', 'Horário', 'Local'], rows: [
      ['[Cidade]', '[dd/mm]', '[hh:mm às hh:mm]', '[Linhas/localidades afetadas]'],
      ['[Cidade]', '[dd/mm]', '[hh:mm às hh:mm]', '[Linhas/localidades afetadas]'],
    ], note: 'Na versão final esta tabela vem da agenda atual, com filtro por cidade.' }],
    action: { t: 'cta', title: 'Receber avisos', desc: 'Proposta: alerta por WhatsApp para a UC cadastrada.', actions: [{ label: 'Quero receber avisos', href: CONTATOS.whatsappLink, kind: 'primary' }] },
  }),
  svc('religar-energia', 'Religar energia', 'Peça a religação da unidade depois de quitar a fatura ou resolver o motivo do corte.', {
    group: 'Falta de energia', icon: 'religar', legacy: [S('religar-energia')],
    docs: ['Código da UC', 'Comprovante de pagamento, se o corte foi por débito'],
    extra: [migrar('Prazos de religação normal e de urgência e valores das taxas.')],
  }),
  svc('nova-ligacao', 'Nova ligação de energia', 'Solicite a ligação de energia para um imóvel novo, como pessoa física ou jurídica.', {
    group: 'Ligação e cadastro', icon: 'mais', compliance: 'REN 1.000: etapas, prazos, formulários e documentos de conexão publicados.',
    legacy: [S('nova-ligacao'), L('/energia/nova-ligacao-de-energia-pf'), L('/energia/nova-ligacao-de-energia-pj')],
    quem: 'Proprietário ou responsável pelo imóvel. Ao se ligar, você passa a ser cooperante da Coprel.',
    docs: ['Documento de identidade e CPF (PF) ou contrato social e CNPJ (PJ)', 'Comprovante de propriedade ou posse do imóvel', 'Localização (endereço ou coordenadas)', 'Padrão de entrada conforme RIC BT'],
    extra: [
      { t: 'steps', title: 'Etapas', items: [
        { title: 'Solicitação', desc: 'Envie o formulário com os documentos.' },
        { title: 'Análise', desc: 'A Coprel confere os dados e, se preciso, faz vistoria.' },
        { title: 'Orçamento', desc: 'Se houver obra na rede, você recebe o orçamento e a participação financeira.' },
        { title: 'Ligação', desc: 'Padrão aprovado, a equipe instala o medidor e liga a energia.' },
      ] },
      { t: 'cards', title: 'Normas técnicas', items: [
        { title: 'RIC BT', desc: 'Instalações em baixa tensão', href: '/servicos/normas-tecnicas' },
        { title: 'RIC MT', desc: 'Instalações em média tensão', href: '/servicos/normas-tecnicas' },
      ] },
      { t: 'form', form: 'nova-ligacao-pf' },
    ],
  }),
  svc('atualizacao-cadastral', 'Atualização de cadastro', 'Mantenha telefone, e-mail, endereço de entrega e atividade da unidade atualizados.', {
    group: 'Ligação e cadastro', icon: 'pessoa', legacy: [S('atualizacao-de-cadastro')], prazo: 'Imediato pelo Discoprel.',
    docs: ['Código da UC', 'CPF ou CNPJ do titular'],
  }),
  svc('transferencia-de-titularidade', 'Transferência de titularidade', 'Troque o titular da unidade consumidora em caso de compra, aluguel ou herança do imóvel.', {
    group: 'Ligação e cadastro', icon: 'troca', legacy: [S('transferencia-de-titularidade')],
    docs: ['Documento do novo titular', 'Comprovante de posse ou locação', 'Leitura atual do medidor'],
    extra: [{ t: 'notice', tone: 'info', text: 'Proposta: permitir o pedido online pelo Discoprel. Hoje ele é feito só no atendimento presencial.' }],
  }),
  svc('desligar-energia', 'Desligar energia (encerrar contrato)', 'Peça o desligamento definitivo da unidade, por exemplo ao sair de um imóvel.', {
    group: 'Ligação e cadastro', icon: 'desligar', legacy: [S('desligar-energia')],
    docs: ['Código da UC', 'Documento do titular', 'Leitura final do medidor'],
  }),
  svc('informar-leitura', 'Informar leitura', 'Envie a foto do medidor quando a leitura não puder ser feita no local.', {
    group: 'Ligação e cadastro', icon: 'camera', legacy: [S('registro-de-leitura'), L('/ (banner "Leitura por foto")')], prazo: 'Dentro da janela de leitura indicada na fatura.',
    extra: [{ t: 'form', form: 'leitura' }],
  }),
  svc('troca-de-disjuntor', 'Troca de disjuntor', 'Solicite a troca do disjuntor do padrão para aumentar ou reduzir a carga.', {
    group: 'Ligação e cadastro', icon: 'chave', legacy: [S('troca-de-disjuntor')],
    extra: [migrar('Tabela de cargas, valores e quando é preciso projeto.')],
  }),
  svc('projetos-particulares', 'Projetos particulares', 'Área para responsáveis técnicos protocolarem projetos de redes e de geração.', {
    group: 'Projetos e geração', icon: 'projeto', legacy: [L('/servicos/projetos-particulares')], prazo: 'Conforme o tipo de projeto.',
    quem: 'Responsável técnico (RT) credenciado no Portal de Projetos.',
    extra: [{ t: 'steps', title: 'Como funciona', items: [
      { title: 'Credenciamento do RT', desc: 'Cadastro e aprovação da documentação do responsável técnico.' },
      { title: 'Protocolo do projeto', desc: 'Dados técnicos e anexos enviados pelo Portal.' },
      { title: 'Análise', desc: 'Triagem do Discoprel e análise da engenharia.' },
      { title: 'Parecer', desc: 'Resultado enviado ao RT pelo Portal.' },
    ] }],
    action: { t: 'cta', title: 'Acessar o Portal de Projetos', desc: 'Área restrita a responsáveis técnicos.', actions: [{ label: 'Entrar no Portal', href: '#', kind: 'primary' }] },
  }),
  svc('geracao-distribuida', 'Geração distribuída (solar e outras)', 'Conecte sua micro ou minigeração à rede da Coprel e compense a energia gerada na sua conta.', {
    group: 'Projetos e geração', icon: 'sol', isNew: true,
    compliance: 'REN 1.000 (red. REN 1.059/2023): formulários padronizados ANEEL, sem exigir documentos adicionais.',
    legacy: [L('/energia/geracao/geracao-distribuida')],
    quem: 'Pessoa física ou jurídica titular de unidade consumidora. Microgeração: até 75 kW. Minigeração: acima de 75 kW até 5 MW.',
    docs: ['Formulário padronizado de solicitação de orçamento de conexão (modelo ANEEL)', 'Formulário com as informações da micro ou minigeração (modelo ANEEL)', 'Somente os documentos indicados nos formulários: a Coprel não pede documentos adicionais'],
    prazo: '[Prazos de cada etapa conforme a REN 1.000: inserir tabela oficial]',
    extra: [
      { t: 'steps', title: 'Etapas da conexão', items: [
        { title: 'Solicitação', desc: 'Envio dos formulários ANEEL pelo responsável técnico.' },
        { title: 'Análise', desc: 'Verificação de fluxo reverso e estudo de conexão.' },
        { title: 'Orçamento de conexão', desc: 'Parecer com obras necessárias, prazos e custos, se houver.' },
        { title: 'Vistoria e conexão', desc: 'Instalação do medidor bidirecional e início da compensação.' },
      ] },
      { t: 'cards', title: 'Regulamentos e normas', items: [
        { title: 'REN ANEEL 1.000/2021', desc: 'Regras de prestação do serviço de distribuição', href: '/servicos/normas-tecnicas' },
        { title: 'Norma técnica de GD da Coprel', desc: '[Inserir documento]', href: '/servicos/normas-tecnicas' },
        { title: 'Formulários ANEEL', desc: 'Modelos oficiais para download', href: '/servicos/normas-tecnicas' },
      ] },
      { t: 'form', form: 'geracao-distribuida' },
    ],
  }),
  svc('normas-tecnicas', 'Normas técnicas e documentos', 'Regulamentação das instalações consumidoras (RIC), normas de conexão e formulários.', {
    group: 'Projetos e geração', icon: 'doc', prazo: 'Não se aplica.', compliance: 'REN 1.000: normas e padrões técnicos publicados.',
    legacy: [S('regulamentacao-das-instalacoes-consumidoras'), L('/energia/documentos'), L('/energia/documentos?categoria=ric-bt'), L('/energia/documentos?categoria=ric-mt')],
    extra: [{ t: 'table', title: 'Documentos', cols: ['Documento', 'Categoria', 'Versão', 'Arquivo'], rows: [
      ['RIC BT: Regulamentação das Instalações Consumidoras em Baixa Tensão', 'RIC', '[versão]', 'PDF'],
      ['RIC MT: Regulamentação das Instalações Consumidoras em Média Tensão', 'RIC', '[versão]', 'PDF'],
      ['Resolução Normativa ANEEL 1.000/2021', 'Regulação', 'Vigente', 'PDF'],
      ['Formulários ANEEL de micro e minigeração', 'GD', 'Vigente', 'Link ANEEL'],
    ] }],
    action: { t: 'cta', title: 'Dúvida técnica?', desc: 'Fale com a engenharia pelo Discoprel.', actions: [{ label: 'Abrir Discoprel', href: CONTATOS.discoprel, kind: 'primary' }] },
  }),
  svc('sistema-de-medicao', 'Sistema de medição', 'Consulta de dados de medição para clientes do Grupo A.', {
    group: 'Projetos e geração', icon: 'grafico', legacy: [S('sistema-de-medicao'), 'smf.coprel.com.br:9596 (http)'], prazo: 'Não se aplica.',
    extra: [{ t: 'notice', tone: 'warn', text: 'Proposta: o acesso atual é por http, sem HTTPS, na porta 9596. Mover para HTTPS ou para dentro do Discoprel.' }],
  }),
  svc('iluminacao-publica', 'Iluminação pública', 'Avise lâmpada apagada ou acesa de dia e entenda a contribuição de iluminação pública na fatura.', {
    group: 'Rede e segurança', icon: 'lampada', legacy: [S('iluminacao-publica'), L('/energia/distribuicao/iluminacao-publica')],
    extra: [{ t: 'notice', tone: 'info', text: 'Unifica as duas páginas que existem hoje sobre o tema.' }, migrar('Responsabilidade do município x Coprel e explicação da contribuição.')],
  }),
  svc('poda-de-arvores', 'Poda de árvores', 'Peça avaliação de árvores próximas à rede elétrica.', {
    group: 'Rede e segurança', icon: 'arvore', legacy: [S('podas-de-arvores')],
    extra: [{ t: 'notice', tone: 'warn', text: 'Nunca pode árvores perto da rede por conta própria.' }],
  }),
  svc('ressarcimento-de-danos', 'Ressarcimento de danos elétricos', 'Peça ressarcimento de aparelhos danificados por perturbação na rede.', {
    group: 'Rede e segurança', icon: 'escudo', legacy: [S('danos-eletricos')],
    docs: ['Código da UC', 'Data e hora aproximada da ocorrência', 'Descrição dos aparelhos danificados'],
    prazo: '[Prazo para pedir e para resposta conforme REN 1.000: confirmar]',
  }),
  svc('denuncia-de-irregularidade', 'Denúncia de irregularidade', 'Informe ligações clandestinas ou fraude no medidor. Não é preciso se identificar.', {
    group: 'Rede e segurança', icon: 'alerta', legacy: [S('denuncia-irregularidade')], prazo: 'Não se aplica.',
    extra: [{ t: 'form', form: 'denuncia' }],
  }),
]

/* ---------------- TARIFAS ---------------- */

export const tarifas: Page[] = [
  info('servicos', '/servicos/tarifas', 'Tarifas de energia', 'Valores vigentes homologados pela ANEEL para cada classe e modalidade.', [
    { t: 'notice', tone: 'ok', text: 'Tarifas homologadas pela ANEEL na Resolução Homologatória nº 3.499, de 22 de julho de 2025. Vigência: [dd/mm/aaaa] a [dd/mm/aaaa].' },
    { t: 'table', title: 'Grupo B (baixa tensão)', cols: ['Classe', 'TUSD (R$/kWh)', 'TE (R$/kWh)', 'Total sem impostos (R$/kWh)'], rows: [
      ['B1 Residencial', '[0,000000]', '[0,000000]', '[0,000000]'],
      ['B1 Residencial Baixa Renda', '[0,000000]', '[0,000000]', '[0,000000]'],
      ['B2 Rural', '[0,000000]', '[0,000000]', '[0,000000]'],
      ['B3 Demais classes', '[0,000000]', '[0,000000]', '[0,000000]'],
      ['B4 Iluminação pública', '[0,000000]', '[0,000000]', '[0,000000]'],
    ], note: 'Valores sem ICMS, PIS e COFINS. Na versão final a tabela é preenchida com a resolução vigente, em HTML (hoje é imagem).' },
    { t: 'cards', title: 'Relacionados', items: [
      { title: 'Bandeiras tarifárias', desc: 'Bandeira do mês e histórico', href: '/servicos/tarifas/bandeiras' },
      { title: 'Tarifa Social', desc: 'Desconto para famílias de baixa renda', href: '/servicos/tarifas/tarifa-social' },
      { title: 'Entenda sua conta', desc: 'Cada campo da fatura explicado', href: '/servicos/entenda-sua-conta' },
    ] },
  ], { group: 'Tarifas e direitos', icon: 'tarifa', legacy: [L('/energia/distribuicao/tarifas-de-energia')], compliance: 'REN 1.000: tarifas vigentes com número e data da resolução homologatória.' }),
  info('servicos', '/servicos/tarifas/bandeiras', 'Bandeiras tarifárias', 'Bandeira vigente no mês e o que cada cor significa na sua conta.', [
    { t: 'table', title: 'Bandeiras', cols: ['Bandeira', 'Acréscimo a cada 100 kWh', 'Quando é acionada'], rows: [
      ['Verde', 'Sem acréscimo', 'Condições favoráveis de geração'],
      ['Amarela', '[R$]', 'Condições menos favoráveis'],
      ['Vermelha patamar 1', '[R$]', 'Condições mais custosas'],
      ['Vermelha patamar 2', '[R$]', 'Condições ainda mais custosas'],
    ], note: 'Valores conforme a ANEEL vigente.' },
  ], { group: 'Tarifas e direitos', icon: 'bandeira', legacy: [L('/energia/distribuicao/bandeiras-tarifarias')] }),
  info('servicos', '/servicos/tarifas/tarifa-social', 'Tarifa Social de Energia Elétrica', 'Desconto na conta para famílias inscritas no CadÚnico e beneficiários do BPC.', [
    { t: 'list', title: 'Quem tem direito', items: ['Famílias inscritas no CadÚnico com renda dentro do limite legal', 'Beneficiários do Benefício de Prestação Continuada (BPC)', '[Demais critérios da legislação vigente]'] },
    migrar('Faixas de desconto e como solicitar.'),
    canais,
  ], { group: 'Tarifas e direitos', icon: 'coracao', legacy: [L('/energia/distribuicao/tarifa-social-de-energia')] }),
  info('servicos', '/servicos/novo-codigo-uc', 'Mudança no código da unidade consumidora', 'Entenda a mudança no formato do código da UC e onde encontrar o novo número.', [migrar()], { group: 'Tarifas e direitos', icon: 'doc', legacy: [L('/energia/distribuicao/novo-codigo-uc')] }),
  info('servicos', '/servicos/direitos-e-deveres', 'Direitos e deveres do cooperante', 'Resumo dos principais direitos e deveres previstos na REN ANEEL 1.000/2021.', [
    { t: 'list', title: 'Seus direitos (exemplos)', items: ['Receber compensação quando os padrões de qualidade não forem cumpridos', 'Pedir inspeção do medidor', 'Receber de volta cobranças indevidas'] },
    { t: 'list', title: 'Seus deveres (exemplos)', items: ['Manter o cadastro atualizado', 'Pagar a fatura até o vencimento', 'Manter as instalações internas seguras'] },
    { t: 'cta', title: 'Não ficou satisfeito com o atendimento?', desc: 'Procure a Ouvidoria. Se ainda assim não resolver, você pode registrar reclamação na ANEEL.', actions: [
      { label: 'Ouvidoria Coprel', href: '/atendimento/ouvidoria', kind: 'primary' },
      { label: 'Reclamar na ANEEL (167)', href: 'https://www.gov.br/aneel/pt-br/canais_atendimento', kind: 'secondary' },
      { label: 'REN 1.000 completa (PDF)', href: '#', kind: 'secondary' },
    ] },
  ], { group: 'Tarifas e direitos', icon: 'balanca', legacy: [L('/energia/distribuicao/direitos-e-deveres-do-cooperante')], compliance: 'REN 1.000: material de direitos e deveres na internet.' }),
]

/* ---------------- EMPRESAS ---------------- */

export const empresas: Page[] = [
  info('empresas', '/empresas/distribuicao', 'Coprel Distribuição', 'Distribuição de energia elétrica para os cooperantes: rede, subestações, qualidade e serviços.', [
    { t: 'cards', title: 'Acesse', items: [
      { title: 'Todos os serviços', desc: 'Fatura, ligação, falta de energia e mais', href: '/servicos' },
      { title: 'Subestações', desc: 'Estrutura da rede da Coprel', href: '/empresas/distribuicao/subestacoes' },
      { title: 'Tarifas', desc: 'Valores vigentes', href: '/servicos/tarifas' },
    ] },
    migrar('Texto institucional da distribuição, área de atuação e números da rede.'),
  ], { legacy: [L('/distribuicao-de-energia'), L('/energia')] }),
  info('empresas', '/empresas/distribuicao/subestacoes', 'Subestações', 'Subestações e investimentos na rede da Coprel.', [migrar()], { legacy: [L('/energia/distribuicao/subestacoes')] }),
  info('empresas', '/empresas/geracao', 'Coprel Geração', 'Usinas próprias de geração de energia renovável.', [
    { t: 'cards', title: 'Acesse', items: [
      { title: 'Nossas usinas', desc: 'Onde geramos energia', href: '/empresas/geracao/usinas' },
      { title: 'Geração distribuída', desc: 'Conecte sua usina solar', href: '/servicos/geracao-distribuida' },
    ] },
    migrar(),
  ], { legacy: [L('/geracao-de-energia')] }),
  info('empresas', '/empresas/geracao/usinas', 'Usinas Coprel', 'Usinas de geração da Coprel.', [migrar('Lista de usinas com tipo, potência e localização.')], { legacy: [L('/energia/geracao/usinas')] }),
  info('empresas', '/empresas/coprel-energia', 'Coprel Energia', 'Comercialização de energia no mercado livre para empresas.', [
    { t: 'text', title: 'Para quem é', body: 'Empresas que querem migrar para o mercado livre de energia e reduzir custos. Coprel Comercializadora de Energia, agente com selo de Operador do Mercado da CCEE.' },
    { t: 'cta', title: 'Fale com um especialista', desc: 'O atendimento comercial acontece no site da Coprel Energia.', actions: [{ label: 'Ir para coprelenergia.com.br', href: 'https://coprelenergia.com.br', kind: 'primary' }] },
  ], { legacy: [L('/comercializacao')] }),
  info('empresas', '/empresas/solucoes', 'Coprel Soluções', 'Operação, manutenção e otimização de usinas e de instalações industriais.', [
    { t: 'cards', title: 'Serviços', items: [
      { title: 'Operação e manutenção de usinas', desc: 'O&M de usinas de geração', href: '/empresas/solucoes/operacao-e-manutencao-de-usinas' },
      { title: 'Manutenção industrial', desc: 'Otimização de instalações de empresas e indústrias', href: '/empresas/solucoes/manutencao-industrial' },
      { title: 'Clientes', desc: 'Quem confia na Coprel Soluções', href: '/empresas/solucoes/clientes' },
      { title: 'Usinas atendidas', desc: 'Portfólio de O&M', href: '/empresas/solucoes/usinas-atendidas' },
    ] },
    { t: 'form', form: 'solucoes' },
  ], { legacy: [L('/solucoes/coprel-solucoes')] }),
  info('empresas', '/empresas/solucoes/operacao-e-manutencao-de-usinas', 'Operação e manutenção de usinas', 'O&M de usinas de geração de energia.', [migrar(), { t: 'form', form: 'solucoes' }], { legacy: [L('/solucoes/operacao-manutencao-usinas')] }),
  info('empresas', '/empresas/solucoes/manutencao-industrial', 'Manutenção e otimização de instalações industriais', 'Manutenção elétrica e eficiência para empresas e indústrias.', [migrar(), { t: 'form', form: 'solucoes' }], { legacy: [L('/solucoes/manutencao-otimizacao-empresas-industrias')] }),
  info('empresas', '/empresas/solucoes/clientes', 'Clientes Coprel Soluções', 'Empresas atendidas.', [migrar('Logos dos clientes.')], { legacy: [L('/solucoes/clientes')] }),
  info('empresas', '/empresas/solucoes/usinas-atendidas', 'Usinas atendidas pela O&M', 'Usinas sob operação e manutenção da Coprel Soluções.', [migrar()], { legacy: [L('/solucoes/usinas')] }),
  info('empresas', '/empresas/telecom', 'Coprel Telecom', 'Internet fibra, TV, móvel, telefonia fixa e câmeras para casa e empresa.', [
    { t: 'cta', title: 'Contrate ou seja atendido', desc: 'A Coprel Telecom tem site próprio, com planos por cidade.', actions: [{ label: 'Ir para copreltelecom.com.br', href: 'https://www.copreltelecom.com.br', kind: 'primary' }, { label: 'Telecom: 0800 039 0039', href: 'tel:08000390039', kind: 'secondary' }] },
  ], { legacy: [L('/coprel-telecom')] }),
]

/* ---------------- COOPERATIVA ---------------- */

const coop = (slug: string, title: string, summary: string, legacy: string | string[], blocks: Block[] = []) =>
  info('cooperativa', `/cooperativa/${slug}`, title, summary, blocks, { legacy: (Array.isArray(legacy) ? legacy : [legacy]).map(L) })

export const cooperativa: Page[] = [
  coop('quem-somos', 'Quem somos', 'A Coprel Cooperativa: missão, atuação e o ecossistema de empresas.', '/institucional/a-coprel/coprel-cooperativa'),
  coop('nossa-historia', 'Nossa história', 'Linha do tempo da Coprel.', '/linha-do-tempo'),
  coop('mensagem-da-presidencia', 'Mensagem da Presidência', 'Palavra da presidência aos cooperantes.', '/institucional/a-coprel/mensagem-da-presidencia'),
  coop('governanca', 'Governança e conselhos', 'Conselhos de Administração, Fiscal e Consultivo.', ['/institucional/a-coprel/conselhos', '/institucional/a-coprel/conselho-consultivo'], [migrar('Inclui o conteúdo do Conselho Consultivo, hoje em página separada.')]),
  coop('codigo-de-conduta', 'Código de Conduta e Ética', 'Princípios que orientam a cooperativa.', '/institucional/a-coprel/codigo-de-conduta-e-etica'),
  coop('manual-do-cooperante', 'Manual do Cooperante', 'Guia do cooperante: participação, assembleias e serviços.', '/institucional/a-coprel/manual-do-cooperante'),
  coop('cooperativismo', 'O cooperativismo', 'O que é uma cooperativa e como ela funciona.', '/institucional/o-cooperativismo'),
  coop('transparencia', 'Transparência e relatórios', 'Balanço social, relatório de sustentabilidade e relatório de transparência salarial.', ['/comunicacao/relatorio-de-transparencia-e-igualdade-salarial-de-mulheres-e-homens', '/institucional/a-coprel/balanco-social', '/comunicacao/relatorio-de-sustentabilidade'], [
    { t: 'table', title: 'Relatórios', cols: ['Documento', 'Ano', 'Arquivo'], rows: [
      ['Balanço Social', '[ano]', 'PDF'], ['Relatório de Sustentabilidade', '[ano]', 'PDF'], ['Relatório de Transparência e Igualdade Salarial', '[ano]', 'PDF'],
    ] },
  ]),
  coop('programas-de-qualidade', 'Programas de qualidade', 'Certificações e programas de gestão.', '/institucional/programas-de-qualidade'),
  coop('memoria', 'Memória Coprel', 'Livros de Olavo Stefanello, Histórias e Dicionário Copreliano.', ['/comunicacao/olavo-stefanello', '/comunicacao/historias-coprelianas', '/comunicacao/dicionario-copreliano'], [migrar('Reúne 3 páginas que hoje ficam soltas em Comunicação.')]),
  coop('mascotes', 'Coprelito e Coprelita', 'Os mascotes da Coprel.', '/institucional/a-coprel/mascotes'),
  coop('posto-amisa', 'Posto Amisa BR', 'Posto de combustíveis da Coprel.', '/institucional/posto-amisa'),
]

/* ---------------- COMUNIDADE ---------------- */

const com = (slug: string, title: string, summary: string, legacy: string, blocks: Block[] = []) =>
  info('comunidade', `/comunidade/${slug}`, title, summary, blocks, { legacy: [L(legacy)] })

export const comunidade: Page[] = [
  com('fundo-mais-energia', 'Fundo Mais Energia', 'Recursos para projetos que desenvolvem as comunidades atendidas.', '/institucional/fundo-mais-energia'),
  com('coprel-na-escola', 'Coprel na Escola', 'Educação sobre energia, segurança e cooperativismo nas escolas.', '/institucional/coprel-na-escola'),
  com('coprel-ecologia', 'Coprel Ecologia', 'Ações ambientais da cooperativa.', '/institucional/coprel-ecologia'),
  com('energia-forte-no-campo', 'Energia Forte no Campo', 'Programa de reforço da rede no meio rural.', '/institucional/energia-forte-no-campo'),
  com('auxilio-peculio', 'Programa Auxílio Pecúlio', 'Apoio às famílias cooperantes.', '/institucional/programa-auxilio-peculio'),
  com('seguranca-e-uso-consciente', 'Segurança e uso consciente', 'Cartilhas e vídeos sobre segurança com a rede elétrica e economia de energia.', '/ (não existe hoje)', [
    { t: 'cards', title: 'Materiais', items: [
      { title: 'Segurança perto da rede', desc: 'Pipas, podas, antenas e obras', href: '#' },
      { title: 'Uso consciente', desc: 'Como economizar energia em casa e no campo', href: '#' },
      { title: 'Chuvas e temporais', desc: 'O que fazer com fios caídos', href: '#' },
    ] },
  ]),
  com('brique', 'Brique Coprel', 'Classificados gratuitos entre cooperantes.', '/brique'),
  com('agenda-social', 'Agenda social', 'Eventos e ações nas comunidades.', '/agenda-social'),
  com('patrocinio', 'Solicitação de patrocínio', 'Envie a proposta de patrocínio do seu evento ou projeto.', 'conteudo.copreltelecom.com.br/patrocinios', [{ t: 'form', form: 'patrocinio' }]),
]
comunidade.find((p) => p.path.endsWith('seguranca-e-uso-consciente'))!.isNew = true
comunidade.find((p) => p.path.endsWith('seguranca-e-uso-consciente'))!.compliance = 'REN 1.000: campanhas educativas acessíveis de forma permanente no site.'

/* ---------------- NOTÍCIAS ---------------- */

export type Noticia = { slug: string; tipo: 'Notícia' | 'Coprel TV' | 'CoprelCast'; tag: string; titulo: string; resumo: string }

export const noticias: Noticia[] = [
  { slug: 'mulheres-que-iluminam', tipo: 'Notícia', tag: 'Comunidade', titulo: 'Mulheres que Iluminam reúne cooperantes em Ibirubá', resumo: '[Resumo da notícia]' },
  { slug: 'reconstrucao-tupancireta', tipo: 'Notícia', tag: 'Operação', titulo: 'Equipes reconstroem a rede após temporal em Tupanciretã', resumo: '[Resumo da notícia]' },
  { slug: 'operacao-2027', tipo: 'Notícia', tag: 'Institucional', titulo: 'Coprel prepara a operação para 2027', resumo: '[Resumo da notícia]' },
  { slug: 'jogos-sitracooper', tipo: 'Notícia', tag: 'Colaboradores', titulo: 'Campeonato Jogos do Sitracooper', resumo: '[Resumo da notícia]' },
  { slug: 'subestacao-cruz-alta-4', tipo: 'Coprel TV', tag: 'Investimento', titulo: 'Reforço da subestação Cruz Alta 4', resumo: 'Investimento de R$ 41 milhões na subestação.' },
  { slug: 'reforco-rede-ibiruba', tipo: 'Coprel TV', tag: 'Investimento', titulo: 'Reforço de rede em Ibirubá', resumo: 'Investimento de R$ 1,77 milhão.' },
  { slug: 'auxilio-peculio-video', tipo: 'Coprel TV', tag: 'Programas', titulo: 'Auxílio Pecúlio', resumo: '[Resumo do vídeo]' },
  { slug: 'dia-do-eletricista', tipo: 'Coprel TV', tag: 'Pessoas', titulo: 'Dia do Eletricista', resumo: '[Resumo do vídeo]' },
  { slug: 'coprelcast-ultimo', tipo: 'CoprelCast', tag: 'Podcast', titulo: '[Episódio mais recente]', resumo: 'Player do Spotify.' },
]

export const noticiasPages: Page[] = [
  info('noticias', '/noticias', 'Notícias', 'Coprel Notícias, Coprel TV, CoprelCast e informativos em um só lugar.', [], { kind: 'hub', legacy: [L('/blog'), L('/noticias-coprel'), L('/coprelcast')] }),
  info('noticias', '/noticias/informativos', 'Informativos', 'Informativo impresso e informativo de rádio.', [migrar()], { legacy: [L('/informativo-coprel'), L('/comunicacao/informativo-radio')] }),
]

/* ---------------- ATENDIMENTO E INSTITUCIONAL ---------------- */

export const atendimento: Page[] = [
  info('atendimento', '/atendimento', 'Atendimento', 'Todos os canais da Coprel e quando usar cada um.', [
    { t: 'table', title: 'Qual canal usar', cols: ['Situação', 'Canal', 'Horário'], rows: [
      ['Falta de energia, fio caído, emergência', `${CONTATOS.emergencia} ou ${CONTATOS.gratuito}`, '24 horas'],
      ['2ª via, cadastro, pedidos de serviço', `Discoprel ou WhatsApp ${CONTATOS.whatsapp}`, '24 horas (online)'],
      ['Dúvidas gerais', `${CONTATOS.gratuito2}`, '[horário]'],
      ['Atendimento presencial', 'Postos de atendimento', 'Ver locais e horários'],
      ['Reclamação não resolvida', 'Ouvidoria', '[horário]'],
    ] },
    { t: 'cards', items: [
      { title: 'Fale conosco', desc: 'Formulário de contato', href: '/atendimento/fale-conosco' },
      { title: 'Locais de atendimento', desc: 'Postos, correspondentes e sindicatos', href: '/atendimento/locais' },
      { title: 'Ouvidoria', desc: 'Quando o atendimento não resolveu', href: '/atendimento/ouvidoria' },
      { title: 'Dúvidas frequentes', desc: 'Respostas rápidas', href: '/atendimento/duvidas-frequentes' },
    ] },
  ], { kind: 'hub' }),
  info('atendimento', '/atendimento/fale-conosco', 'Fale conosco', 'Envie sua mensagem. Respondemos pelo canal que você escolher.', [{ t: 'form', form: 'fale-conosco' }], { legacy: [L('/fale-conosco')] }),
  info('atendimento', '/atendimento/locais', 'Locais de atendimento', 'Postos de atendimento presencial, correspondentes bancários e sindicatos parceiros, com endereço e horário.', [
    { t: 'table', title: 'Postos de atendimento', cols: ['Cidade', 'Endereço', 'Horário'], rows: [
      ['Ibirubá (sede)', 'Av. Brasil, 2530', '[horário]'], ['[Cidade]', '[Endereço]', '[horário]'], ['[Cidade]', '[Endereço]', '[horário]'],
    ], note: 'Proposta: busca por cidade e mapa. Inclui os correspondentes bancários (postos de arrecadação).' },
  ], { legacy: [L('/contato/atendimento-presencial'), L('/contato/correspondentes-bancarios'), L('/contato/sindicatos-parceiros')], compliance: 'REN 1.000: endereço e horário do atendimento presencial e dos postos de arrecadação.' }),
  info('atendimento', '/atendimento/ouvidoria', 'Ouvidoria', 'Canal para quando o atendimento comum não resolveu a sua solicitação.', [
    { t: 'steps', title: 'Como funciona', items: [
      { title: 'Atendimento', desc: 'Registre a solicitação no atendimento e guarde o protocolo.' },
      { title: 'Ouvidoria', desc: 'Sem solução? Procure a Ouvidoria com o número do protocolo.' },
      { title: 'ANEEL', desc: 'Se ainda não resolver, registre reclamação na ANEEL pelo 167.' },
    ] },
    { t: 'form', form: 'ouvidoria' },
  ], { isNew: true, compliance: 'A validar com o regulatório: obrigação de ouvidoria para permissionária.' }),
  info('atendimento', '/atendimento/duvidas-frequentes', 'Dúvidas frequentes', 'Perguntas mais comuns, agrupadas por assunto.', [migrar('Agrupar por: fatura, falta de energia, ligação, geração distribuída.')], { legacy: [L('/duvidas-frequentes')] }),
]

export const institucional: Page[] = [
  info('institucional', '/trabalhe-conosco', 'Trabalhe conosco', 'Vagas abertas e cadastro de currículo.', [
    { t: 'cta', title: 'Vagas e currículo', desc: 'O processo seletivo é feito na plataforma Senior.', actions: [{ label: 'Ver vagas', href: 'https://platform.senior.com.br/hcmrs/hcm/curriculo/?tenant=coprelcombr&tenantdomain=coprel.com.br#!/vacancies/list', kind: 'primary' }] },
  ], { legacy: ['platform.senior.com.br (2 links no menu Contato)'] }),
  info('institucional', '/fornecedores', 'Seja um fornecedor', 'Homologação de fornecedores, materiais e empresas de construção de redes.', [
    { t: 'cards', items: [
      { title: 'Fornecedor geral', desc: 'Homologação para compras em geral', href: '#form' },
      { title: 'Materiais para distribuição', desc: 'Homologação de fornecedores e materiais da rede', href: '#form' },
      { title: 'Construção de redes', desc: 'Homologação de empreiteiras', href: '#form' },
    ] },
    { t: 'form', form: 'fornecedor' },
  ], { legacy: [L('/seja-um-fornecedor/homologacao-de-fornecedor-geral'), L('/seja-um-fornecedor/homologacao-de-fornecedores-e-materiais-para-distribuicao-de-energia'), L('/seja-um-fornecedor/homologacao-de-empresa-para-construcao-de-redes-eletricas')] }),
  info('institucional', '/privacidade', 'Política de privacidade', 'Como a Coprel trata dados pessoais, conforme a LGPD.', [
    { t: 'text', title: 'Encarregado de dados (DPO)', body: '[Nome do encarregado] · [e-mail do encarregado]' },
    migrar('Texto integral da política vigente. Uma única URL (hoje existem duas).'),
  ], { legacy: [L('/politica-de-privacidade'), 'URL alternativa usada no formulário de newsletter'], compliance: 'LGPD: identidade e contato do encarregado divulgados de forma clara.' }),
  info('institucional', '/acessibilidade', 'Acessibilidade', 'Compromisso da Coprel com um site acessível a todas as pessoas.', [
    { t: 'list', title: 'O que este site oferece', items: ['Navegação completa pelo teclado', 'Atalho "Pular para o conteúdo"', 'Tabelas em texto, sem imagens de tabela', 'Contraste mínimo de 4,5:1', 'Formulários com rótulos e mensagens de erro'] },
    { t: 'text', title: 'Referências', body: 'Lei Brasileira de Inclusão (Lei 13.146/2015, art. 63) e ABNT NBR 17225:2025.' },
  ], { isNew: true, compliance: 'LBI art. 63: acessibilidade obrigatória em sites de empresas.' }),
]

/* ---------------- ESTRUTURA ---------------- */

export const allPages: Page[] = [...servicos, ...tarifas, ...empresas, ...cooperativa, ...comunidade, ...noticiasPages, ...atendimento, ...institucional]

export const SECTIONS: { id: SectionId; label: string; path: string; desc: string }[] = [
  { id: 'servicos', label: 'Serviços', path: '/servicos', desc: 'Tudo o que o cooperante faz no dia a dia' },
  { id: 'empresas', label: 'Nossas empresas', path: '/empresas', desc: 'Uma porta clara para cada negócio' },
  { id: 'cooperativa', label: 'A Cooperativa', path: '/cooperativa', desc: 'Quem somos e prestação de contas' },
  { id: 'comunidade', label: 'Comunidade', path: '/comunidade', desc: 'Programas e ações locais' },
  { id: 'noticias', label: 'Notícias', path: '/noticias', desc: 'Notícias, vídeos e podcast' },
]

export const SERVICE_GROUPS = ['Fatura e pagamento', 'Falta de energia', 'Ligação e cadastro', 'Projetos e geração', 'Rede e segurança', 'Tarifas e direitos']

export const EMPRESAS_RESUMO = [
  { nome: 'Distribuição', publico: 'Para o cooperante', desc: 'Sua conta de luz, rede elétrica, tarifas e todos os serviços de energia.', path: '/empresas/distribuicao', cor: '#0B3B6E' },
  { nome: 'Geração', publico: 'Energia renovável', desc: 'Nossas usinas e como funciona a geração distribuída.', path: '/empresas/geracao', cor: '#1F7A2E' },
  { nome: 'Coprel Energia', publico: 'Para empresas', desc: 'Migre para o mercado livre e reduza o custo da energia.', path: '/empresas/coprel-energia', cor: '#B86E00' },
  { nome: 'Coprel Soluções', publico: 'Indústrias e usinas', desc: 'Operação, manutenção e otimização de usinas e instalações.', path: '/empresas/solucoes', cor: '#4F6070' },
  { nome: 'Coprel Telecom', publico: 'Casa e empresa', desc: 'Internet fibra, TV, móvel e telefonia na sua cidade.', path: '/empresas/telecom', cor: '#2B6CB0' },
]

export const TOP_TAREFAS = ['/servicos/segunda-via', '/servicos/falta-de-energia', '/servicos/informar-leitura', '/servicos/nova-ligacao', '/servicos/desligamentos-programados', '/servicos/atualizacao-cadastral']

export const findPage = (path: string) => allPages.find((p) => p.path === path)
