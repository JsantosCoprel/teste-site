import type { Block, Page, SectionId } from './types'

/** Arquivos hospedados no site atual (imagens, PDFs) */
export const U = (p: string) => `https://www.coprel.com.br/${p.replace(/^\/+/, '')}`

export const CONTATOS = {
  emergencia: '116',
  gratuito: '0800 116 0116',
  gratuito2: '0800 051 3196',
  whatsapp: '0800 701 3196',
  whatsappLink: 'https://wa.me/555508007013196',
  discoprel: 'https://discoprel.coprel.com.br/',
  segundaVia: 'https://discoprel.coprel.com.br/login-cliente-uc-debito-segunda-via',
  fixo: '(54) 3199 5800',
  email: 'coprel@coprel.com.br',
  endereco: 'Av. Brasil, 2530, Bairro Hermany, Ibirubá (RS), CEP 98.200-000',
}

const discoprel: Block = {
  t: 'cta',
  title: 'Fale com o Discoprel',
  desc: 'Atendimento gratuito, 24 horas. Tenha em mãos a matrícula, o CPF/CNPJ ou o número do medidor.',
  actions: [
    { label: `WhatsApp ${CONTATOS.whatsapp}`, href: CONTATOS.whatsappLink, kind: 'primary' },
    { label: 'Ligar 116', href: 'tel:116', kind: 'secondary' },
    { label: 'Discoprel online', href: CONTATOS.discoprel, kind: 'secondary' },
    { label: 'Atendimento presencial', href: '/atendimento/locais', kind: 'secondary' },
  ],
}

const migrar = (text?: string): Block => ({ t: 'migrar', text })

type SvcOpts = { group: string; icon: string; legacy?: string[]; isNew?: boolean; compliance?: string; hero?: string; noCta?: boolean }

function svc(slug: string, title: string, summary: string, blocks: Block[], o: SvcOpts): Page {
  const hasForm = blocks.some((b) => b.t === 'form' || b.t === 'cta')
  return { path: `/servicos/${slug}`, title, section: 'servicos', group: o.group, summary, kind: 'service', icon: o.icon, hero: o.hero, legacy: o.legacy, isNew: o.isNew, compliance: o.compliance, blocks: hasForm || o.noCta ? blocks : [...blocks, discoprel] }
}

function info(section: SectionId, path: string, title: string, summary: string, blocks: Block[], extra: Partial<Page> = {}): Page {
  return { path, title, section, summary, kind: 'info', blocks: blocks.length ? blocks : [migrar()], ...extra }
}

const L = (p: string) => `coprel.com.br${p}`
const S = (p: string) => L(`/energia/distribuicao/servicos/${p}`)

/* =========================================================
   SERVIÇOS
   ========================================================= */

export const servicos: Page[] = [
  svc('segunda-via', '2ª via da fatura', 'Emita a segunda via da conta de energia pelo Discoprel online ou peça pelo WhatsApp.', [
    { t: 'list', title: 'Você vai precisar de', items: ['Matrícula (código da unidade consumidora), CPF/CNPJ ou número do medidor', 'Para usar o Discoprel online com login, faça o cadastro uma única vez'] },
    { t: 'text', title: 'Onde pagar', body: 'Em agências bancárias, correspondentes bancários e lotéricas parceiras, ou por débito automático em conta.' },
    { t: 'cta', title: 'Emitir agora', desc: 'Sem precisar de login: basta a matrícula e o documento do titular.', actions: [
      { label: 'Emitir 2ª via no Discoprel', href: CONTATOS.segundaVia, kind: 'primary' },
      { label: 'Pedir pelo WhatsApp', href: CONTATOS.whatsappLink, kind: 'secondary' },
      { label: 'Onde pagar', href: '/atendimento/locais', kind: 'secondary' },
    ] },
  ], { group: 'Fatura e pagamento', icon: 'fatura', legacy: [L('/ (atalho "Solicite sua fatura")'), 'discoprel.coprel.com.br/login-cliente-uc-debito-segunda-via'] }),

  svc('debito-automatico', 'Débito automático', 'Pague a fatura de energia automaticamente na sua conta corrente, sem se preocupar com o vencimento.', [
    { t: 'steps', title: 'Como cadastrar', items: [
      { title: 'Vá ao seu banco', desc: 'Em qualquer agência do país, com a fatura do mês já paga.' },
      { title: 'Informe o código da UC', desc: 'O Código da Unidade Consumidora está impresso na fatura.' },
      { title: 'Pronto', desc: 'Pedidos feitos até o dia 17 valem já para a próxima conta.' },
    ] },
    { t: 'notice', tone: 'info', text: 'O débito acontece na data de vencimento e só é efetivado se houver saldo na conta.' },
    { t: 'list', title: 'Bancos conveniados', items: ['Banco do Brasil', 'Banrisul', 'Bradesco', 'Caixa Econômica Federal', 'Cresol', 'Sicoob', 'Sicredi'] },
  ], { group: 'Fatura e pagamento', icon: 'banco', legacy: [S('debito-automatico')] }),

  svc('entenda-sua-conta', 'Entenda sua conta', 'Veja o modelo da fatura de energia da Coprel, frente e verso, e o que significa cada campo.', [
    { t: 'gallery', title: 'Fatura padrão', items: [
      { src: U('_uploads/Conteudo/171122_C_fatura-energia_19%2C5cm_preenchida_1(1).webp'), alt: 'Frente da fatura de energia padrão da Coprel', caption: 'Frente' },
      { src: U('_uploads/Conteudo/171122_C_fatura-energia_19%2C5cm_preenchida_2.webp'), alt: 'Verso da fatura de energia padrão da Coprel', caption: 'Verso' },
    ] },
    { t: 'gallery', title: 'Fatura com leitura e impressão simultânea (LIES)', items: [
      { src: U('_uploads/Conteudo/221122_C_fatura-energia_LIES_preenchida_1.webp'), alt: 'Frente da fatura LIES', caption: 'Frente' },
      { src: U('_uploads/Conteudo/221122_C_fatura-energia_LIES_preenchida_2(3).webp'), alt: 'Verso da fatura LIES', caption: 'Verso' },
    ] },
    { t: 'notice', tone: 'info', text: 'Proposta: descrever cada campo da fatura em texto (hoje a explicação está só na imagem), para leitores de tela.' },
  ], { group: 'Fatura e pagamento', icon: 'ajuda', legacy: [S('entenda-sua-conta')] }),

  svc('simulador-de-consumo', 'Simulador de consumo', 'Escolha os aparelhos, a quantidade e o tempo de uso para estimar quanto você gasta por mês.', [
    { t: 'list', title: 'Aparelhos disponíveis no simulador', items: [
      'Limpeza: aspirador de pó, cortador de grama, enceradeira',
      'Uso residencial: chuveiro, computador, televisão, ferro de passar, liquidificador, ventilador e outros',
      'Ar-condicionado: 7.500, 9.000, 12.000 e 18.000 BTUs',
      'Lâmpadas fluorescentes e incandescentes',
      'Lavadoras e secadoras',
      'Motores elétricos de 1/2 CV a 50 CV',
      'Refrigeração e forno: geladeira, freezer, micro-ondas, forno elétrico',
    ] },
    { t: 'cta', title: 'Simular meu consumo', desc: 'O simulador atual é mantido, com novo visual.', actions: [{ label: 'Abrir simulador', href: U('energia/simulador-de-consumo'), kind: 'primary' }] },
  ], { group: 'Fatura e pagamento', icon: 'calc', legacy: [L('/energia/simulador-de-consumo')] }),

  svc('falta-de-energia', 'Estou sem energia', 'Antes de chamar, confira os disjuntores. Se não for na sua instalação, avise a Coprel: o atendimento é 24 horas.', [
    { t: 'notice', tone: 'warn', text: 'Fio caído, faíscas ou fogo? Não se aproxime e ligue 116 imediatamente.' },
    { t: 'steps', title: 'O que fazer', items: [
      { title: 'Confira os disjuntores', desc: 'Veja o disjuntor interno e o da caixa de medição.' },
      { title: 'Olhe a rede', desc: 'Veja se os vizinhos também estão sem energia ou se há risco na rede.' },
      { title: 'Avise a Coprel', desc: 'Ligue 116 ou chame no WhatsApp com sua matrícula em mãos.' },
    ] },
    { t: 'cta', title: 'Avisar a Coprel', desc: 'Atendimento gratuito, 24 horas.', actions: [
      { label: 'Ligar 116', href: 'tel:116', kind: 'primary' },
      { label: `WhatsApp ${CONTATOS.whatsapp}`, href: CONTATOS.whatsappLink, kind: 'secondary' },
      { label: 'Desligamentos programados', href: '/servicos/desligamentos-programados', kind: 'secondary' },
    ] },
  ], { group: 'Falta de energia', icon: 'raio', isNew: true, legacy: [L('/ (atalho "Consultar interrupções")')] }),

  svc('desligamentos-programados', 'Desligamentos programados', 'Consulte por município e data as manutenções com desligamento já agendadas na rede.', [
    { t: 'table', title: 'Exemplo da agenda (02/10/2026)', cols: ['Município', 'Localidades', 'Horário', 'Motivo'], rows: [
      ['Mato Castelhano', 'Campina dos Novelos, Rincão da Esperança, Tijuco Preto', '11h30 às 16h30', 'Investimentos no sistema elétrico'],
      ['Água Santa', 'Campo do Meio, N. Sra. de Fátima, São Miguel', '11h30 às 16h30', 'Investimentos no sistema elétrico'],
      ['Passo Fundo', 'Bela Vista', '11h às 16h', 'Investimentos no sistema elétrico'],
      ['Charrua', 'Linha Perondi, São Roque', '9h às 12h', 'Manutenção preventiva (poda perto da rede)'],
      ['Ibirubá', 'Rincão Seco', '11h às 17h', 'Melhorias gerais para aumentar a capacidade da rede'],
    ], note: 'Na versão final a tabela é alimentada pela agenda atual, com filtro por município e por data.' },
    { t: 'cta', title: 'Receber avisos', desc: 'Proposta: alerta por WhatsApp para a unidade cadastrada.', actions: [{ label: 'Quero receber avisos', href: CONTATOS.whatsappLink, kind: 'primary' }] },
  ], { group: 'Falta de energia', icon: 'agenda', legacy: [L('/agenda-desligamentos')] }),

  svc('religar-energia', 'Religar energia', 'Peça a religação da sua unidade depois de quitar os débitos.', [
    { t: 'list', title: 'Importante', items: ['Somente o titular da conta pode pedir religação ou desligamento', 'Quite os débitos antes e informe a matrícula e os valores pagos', 'Mudou para um imóvel com instalação desativada? Peça a ligação ao proprietário ou faça a transferência de titularidade'] },
  ], { group: 'Falta de energia', icon: 'religar', legacy: [S('religar-energia')] }),

  svc('nova-ligacao', 'Nova ligação de energia', 'Peça a ligação de energia para casa, propriedade rural ou empresa sem sair de casa.', [
    { t: 'list', title: 'Antes de começar', items: ['Estar em dia com a Coprel', 'CPF ou CNPJ válidos', 'Instalação dentro do RIC (Regulamento de Instalações Consumidoras)'] },
    { t: 'steps', title: 'Como funciona', items: [
      { title: 'Separe os documentos', desc: 'Pessoa física: RG e CPF (ou CNH, carteira de trabalho, passaporte) e comprovante de posse do imóvel. Pessoa jurídica: CNPJ, contrato social, documentos do representante e comprovante de posse.' },
      { title: 'Abra o pedido', desc: 'Pelo WhatsApp 0800 701 3196, pelo 116 ou no Discoprel online. Anote o número do pedido.' },
      { title: 'Envie a proposta', desc: 'Com o número do pedido, preencha a Proposta do Cooperante e anexe os documentos.' },
      { title: 'Assine', desc: 'Você recebe por e-mail um link para assinar a proposta.' },
    ] },
    { t: 'list', title: 'Dados que vamos pedir', items: [
      'Matrícula, se já for cooperante (ou CPF, RG, nome e data de nascimento)',
      'Endereço da nova ligação e a unidade ativa mais próxima como referência',
      'Finalidade: residência, poço artesiano, ordenha etc.',
      'Tipo de ligação: monofásica, bifásica ou trifásica',
      'Medição já instalada, se a distância até a rede for de até 60 m',
      'Declaração de carga: os equipamentos que serão ligados',
    ] },
    { t: 'cards', title: 'Normas técnicas', items: [
      { title: 'RIC BT', desc: 'Instalações em baixa tensão', href: '/servicos/normas-tecnicas', img: U('_uploads/Conteudo/ric%20bt%202024.png') },
      { title: 'RIC MT', desc: 'Instalações em média tensão', href: '/servicos/normas-tecnicas', img: U('_uploads/Conteudo/_thumbs/imagensrevitalizacao/imagens%20webp/RIC-MT.webp') },
    ] },
    { t: 'form', form: 'nova-ligacao-pf' },
  ], { group: 'Ligação e cadastro', icon: 'mais', compliance: 'REN 1.000: etapas, formulários e documentos de conexão publicados.', legacy: [S('nova-ligacao'), L('/energia/nova-ligacao-de-energia-pf'), L('/energia/nova-ligacao-de-energia-pj')] }),

  svc('atualizacao-cadastral', 'Atualização de cadastro', 'Mantenha seus dados em dia e escolha a melhor data de vencimento da fatura.', [
    { t: 'list', title: 'O que você pode atualizar', items: ['Nome completo', 'Endereço residencial e endereço da unidade', 'CPF/CNPJ', 'Telefones e e-mail', 'Responsável e complemento da unidade'] },
    { t: 'steps', title: 'Mudar a data de vencimento', items: [
      { title: 'Informe a matrícula', desc: 'Ao Discoprel, por telefone, WhatsApp ou online.' },
      { title: 'Escolha a nova data', desc: 'Entre as datas de vencimento disponíveis.' },
      { title: 'Pronto', desc: 'A troca pode ser feita uma vez a cada 365 dias.' },
    ] },
  ], { group: 'Ligação e cadastro', icon: 'pessoa', legacy: [S('atualizacao-de-cadastro')] }),

  svc('transferencia-de-titularidade', 'Transferência de titularidade', 'Passe a conta de luz para o nome de outra pessoa, em caso de compra, venda, locação ou falecimento.', [
    { t: 'list', title: 'Documentos', items: ['Documentos pessoais de quem transfere e de quem recebe (PJ: contrato social)', 'Última fatura de energia paga, do mês da transferência', 'Comprovante de posse do imóvel', 'Por falecimento: certidão de óbito e certidão de casamento atualizada'] },
    { t: 'notice', tone: 'info', text: 'A matrícula não pode ter pendências. Hoje a transferência é feita no Sindicato dos Trabalhadores Rurais ou no Sindicato Rural mais próximo. Proposta: permitir também pelo Discoprel online.' },
    { t: 'cta', title: 'Onde fazer', desc: 'Encontre o sindicato parceiro mais perto de você.', actions: [{ label: 'Ver locais de atendimento', href: '/atendimento/locais', kind: 'primary' }] },
  ], { group: 'Ligação e cadastro', icon: 'troca', legacy: [S('transferencia-de-titularidade')] }),

  svc('desligar-energia', 'Desligar energia', 'Peça o desligamento da energia de uma casa ou empresa, por exemplo ao deixar um imóvel.', [
    { t: 'list', title: 'Importante', items: ['Somente o titular da conta pode pedir o desligamento', 'Saindo de um imóvel alugado? Fale antes com o proprietário'] },
  ], { group: 'Ligação e cadastro', icon: 'desligar', legacy: [S('desligar-energia')] }),

  svc('informar-leitura', 'Informar leitura', 'Informe a leitura do medidor, por foto ou digitando os números, quando a leitura não for feita no local.', [
    { t: 'notice', tone: 'warn', text: 'Prazo: do dia 1 ao dia 17 de cada mês. Depois disso a leitura não é registrada.' },
    { t: 'text', title: 'Por que informar', body: 'A leitura é feita a cada 27 a 33 dias. Sem leitura, o consumo é faturado pela média dos 12 últimos meses.' },
    { t: 'text', title: 'Leitura e impressão simultânea', body: 'Na área urbana, o eletricista lê o medidor e entrega a fatura na hora. Deixe o acesso ao medidor livre e um local para a fatura, como a caixa de correio.' },
    { t: 'form', form: 'leitura' },
  ], { group: 'Ligação e cadastro', icon: 'camera', legacy: [S('registro-de-leitura'), L('/ (banner "Leitura de Energia por Foto")')] }),

  svc('troca-de-disjuntor', 'Troca de disjuntor', 'A Coprel troca gratuitamente o disjuntor da caixa de medição. Você só precisa ter o disjuntor novo.', [
    { t: 'steps', title: 'Como pedir', items: [
      { title: 'Compre o disjuntor', desc: 'Novo e com a mesma amperagem do atual.' },
      { title: 'Ligue 116', desc: 'Peça a troca com antecedência para registrar a ocorrência.' },
    ] },
    { t: 'notice', tone: 'info', text: 'Dica: tenha sempre um disjuntor reserva. O disjuntor interno é responsabilidade do cooperante: contrate um eletricista de confiança e desligue a energia na caixa de medição antes da troca.' },
  ], { group: 'Ligação e cadastro', icon: 'chave', legacy: [S('troca-de-disjuntor')] }),

  svc('projetos-particulares', 'Projetos particulares', 'Área restrita para responsáveis técnicos protocolarem projetos de redes, geração distribuída e compartilhamento.', [
    { t: 'list', title: 'Cadastro do responsável técnico', items: ['Nome, CPF, e-mail e telefone', 'Conselho de classe: CAU, CREA ou CFT, com tipo, número, UF e validade do registro', 'Foto do documento de registro profissional'] },
    { t: 'table', title: 'Contatos por tipo de projeto', cols: ['Assunto', 'E-mail'], rows: [['Projetos de rede', 'projetos@coprel.com.br'], ['Geração distribuída', 'projetosgd@coprel.com.br'], ['Compartilhamento de infraestrutura', 'compartilhamento@coprel.com.br']] },
    { t: 'cta', title: 'Área restrita do técnico', desc: 'Entre com CPF ou e-mail e senha. Primeiro acesso: faça o cadastro.', actions: [{ label: 'Acessar área restrita', href: U('servicos/projetos-particulares'), kind: 'primary' }] },
  ], { group: 'Projetos e geração', icon: 'projeto', legacy: [L('/servicos/projetos-particulares')] }),

  svc('geracao-distribuida', 'Geração distribuída (solar e outras)', 'Conecte sua micro ou minigeração à rede da Coprel e compense a energia gerada na sua conta.', [
    { t: 'text', title: 'Quem pode gerar', body: 'Pessoas físicas ou jurídicas, com usinas fotovoltaicas, pequenas centrais hidrelétricas e outras fontes. Microgeração: até 75 kW. Minigeração: de 75 kW a 5 MW.' },
    { t: 'list', title: 'Documentos', items: ['Formulário padronizado de solicitação de orçamento de conexão (modelo ANEEL)', 'Formulário com as informações da micro ou minigeração (modelo ANEEL)', 'Somente os documentos indicados nos formulários: a Coprel não pede documentos adicionais', 'Termo de responsabilidade de geração própria (modelo Coprel)'] },
    { t: 'steps', title: 'Etapas da conexão', items: [
      { title: 'Credenciamento do RT', desc: 'O responsável técnico se cadastra na área de Projetos particulares.' },
      { title: 'Solicitação', desc: 'Envio dos formulários ANEEL pelo Portal de Projetos.' },
      { title: 'Análise', desc: 'Triagem do Discoprel e análise de fluxo reverso pela engenharia.' },
      { title: 'Parecer de acesso', desc: 'Resultado do estudo de conexão enviado ao RT.' },
      { title: 'Vistoria e conexão', desc: 'Instalação da medição e início da compensação.' },
    ] },
    { t: 'files', title: 'Documentos e normas', items: [
      { label: 'Termo de responsabilidade: geração própria (modelo)', href: U('_uploads/0babf23a-92f7-4a38-ae82-1bfa121bd3d5.docx'), meta: 'DOCX' },
      { label: 'Resolução Normativa ANEEL 1.000/2021', href: 'https://www2.aneel.gov.br/cedoc/ren20211000.html', meta: 'ANEEL' },
      { label: 'Todos os documentos de conexão de micro e minigeração', href: '/servicos/normas-tecnicas', meta: 'Biblioteca' },
    ] },
    { t: 'form', form: 'geracao-distribuida' },
  ], { group: 'Projetos e geração', icon: 'sol', isNew: true, compliance: 'REN 1.000 (red. REN 1.059/2023): formulários padronizados ANEEL, sem exigir documentos adicionais.', legacy: [L('/energia/geracao/geracao-distribuida')] }),

  svc('normas-tecnicas', 'Normas técnicas e documentos', 'RIC, editais, modelos de requerimento, contratos e demais documentos da Coprel em um só lugar.', [
    { t: 'text', title: 'RIC Coprel', body: 'As especificações para novas ligações em baixa tensão (RIC BT) e média tensão (RIC MT) seguem as normas ABNT e a legislação em vigor. Seguir o RIC é indispensável para a segurança da sua instalação.' },
    { t: 'files', title: 'Documentos recentes', items: [
      { label: 'Edital de leilão para contratação de energia nº 003/2026', href: U('_uploads/7962b88f-3be2-4ea7-b89c-ea37a445ad7f.pdf'), meta: 'Editais' },
      { label: 'Edital da Assembleia Geral Extraordinária 2026', href: U('_uploads/b110a47c-e559-413b-8404-f65c2eb26235.pdf'), meta: 'Editais' },
      { label: 'Termo de responsabilidade do projetista (construtora)', href: U('_uploads/7b0be84b-278d-48c4-91ee-355f7b9346ad.pdf'), meta: 'Projetos' },
      { label: 'Regulamento para incorporação de redes em loteamentos', href: U('_uploads/d3c3f54a-efb8-4673-bfc4-c54b08b1d24e.pdf'), meta: 'Loteamentos' },
      { label: 'Lista de fornecedores homologados', href: U('_uploads/2d524de2-baec-4d5a-b21b-c07069098457.pdf'), meta: 'Fornecedores' },
      { label: 'Procuração (modelo)', href: U('_uploads/fa5c60e0-0618-46e1-bf01-6c196475cb4f.docx'), meta: 'Modelos' },
      { label: 'Carta de opção tarifária (modelo)', href: U('_uploads/ec4f32e7-a8b4-4107-bd1f-c0c4fda968a5.docx'), meta: 'Modelos' },
      { label: 'Requerimento (modelo)', href: U('_uploads/68e7dddc-66d1-430c-b184-e6ab14ed754f.docx'), meta: 'Modelos' },
      { label: 'OTD 006.02: rede convencional, estruturas básicas', href: U('_uploads/4d96fe36-cbfe-41b5-96c7-32c1fb544fd5.pdf'), meta: 'Estruturas' },
    ] },
    { t: 'list', title: 'Categorias da biblioteca', items: ['RIC BT e RIC MT', 'Conexão de micro e minigeração', 'Contratos Grupo A e de micro/minigeradoras', 'Compartilhamento de infraestrutura', 'Editais, regulamentos e legislação', 'Demonstrações contábeis, balanço social e relatório de sustentabilidade', 'Tabela de PRC e monitoramento prudencial CCEE'] },
    { t: 'cta', title: 'Biblioteca completa', desc: 'Busca por categoria e por termo, com todas as páginas de documentos.', actions: [{ label: 'Abrir biblioteca atual', href: U('energia/documentos'), kind: 'primary' }] },
  ], { group: 'Projetos e geração', icon: 'doc', noCta: true, compliance: 'REN 1.000: normas e padrões técnicos publicados.', legacy: [S('regulamentacao-das-instalacoes-consumidoras'), L('/energia/documentos'), L('/energia/documentos?categoria=ric-bt'), L('/energia/documentos?categoria=ric-mt')] }),

  svc('sistema-de-medicao', 'Sistema de medição (Grupo A)', 'Monitoramento contínuo de geração e consumo para unidades do Grupo A.', [
    { t: 'text', title: 'Quem pode usar', body: 'Unidades conectadas em tensão igual ou maior que 2,3 kV, ou atendidas por sistema subterrâneo abaixo de 2,3 kV. O login e a senha são fornecidos pelo departamento comercial.' },
    { t: 'notice', tone: 'warn', text: 'Proposta: o acesso atual é por http, sem HTTPS, na porta 9596. Migrar para HTTPS ou para dentro do Discoprel.' },
    { t: 'cta', title: 'Acessar o sistema', desc: 'Dúvidas: Discoprel pelo 116 ou 0800 051 3196.', actions: [{ label: 'Entrar no sistema de medição', href: 'http://smf.coprel.com.br:9596/hemera/hemera_sgc.jsp', kind: 'primary' }] },
  ], { group: 'Projetos e geração', icon: 'grafico', legacy: [S('sistema-de-medicao'), 'smf.coprel.com.br:9596 (http)'] }),

  svc('iluminacao-publica', 'Iluminação pública', 'Entenda a contribuição de iluminação pública (CIP) e como as prefeituras pedem novas luminárias.', [
    { t: 'text', title: 'O que é a CIP', body: 'É uma cobrança criada por lei municipal e incluída na fatura onde há rede de iluminação pública. A Coprel só arrecada e repassa 100% do valor à prefeitura: não define, não calcula e não fica com a contribuição.' },
    { t: 'table', title: 'Com quem falar', cols: ['Assunto', 'Responsável'], rows: [
      ['Lâmpada queimada, poste apagado, qualidade da iluminação', 'Prefeitura do seu município'],
      ['Valor da CIP e isenções', 'Prefeitura (lei municipal)'],
      ['Lançamento da CIP na fatura', 'Coprel: WhatsApp 0800 701 3196'],
    ] },
    { t: 'steps', title: 'Para prefeituras: ligar novas luminárias', items: [
      { title: 'Envie o ofício', desc: 'Para comercial@coprel.com.br, assinado pelo prefeito, vice ou secretário, com endereço, tipo, quantidade e potência das lâmpadas.' },
      { title: 'Análise', desc: 'A Coprel analisa e responde ao solicitante.' },
      { title: 'Instalação e ligação', desc: 'Os eletricistas da prefeitura instalam; a Coprel liga as luminárias à rede.' },
    ] },
    { t: 'files', title: 'Modelo', items: [{ label: 'Modelo de ofício para iluminação pública', href: U('_uploads/Conteudo/_thumbs/imagensrevitalizacao/ANEXO%201%20-%20OF%C3%8DCIO%20ILUMINA%C3%87%C3%83O%20P%C3%9ABLICA.docx'), meta: 'DOCX' }] },
  ], { group: 'Rede e segurança', icon: 'lampada', legacy: [S('iluminacao-publica'), L('/energia/distribuicao/iluminacao-publica')] }),

  svc('poda-de-arvores', 'Poda de árvores', 'A Coprel poda gratuitamente árvores que encostam ou estão muito perto da rede elétrica.', [
    { t: 'list', title: 'Informe ao pedir', items: ['Distância das árvores até a rede', 'Se encostam na rede ou oferecem risco à vida', 'Espécie e quantidade de árvores', 'Se é poda ou derrubada'] },
    { t: 'notice', tone: 'warn', text: 'Não faça podas perto da rede por conta própria. O serviço só é feito quando há risco para a rede e precisa da sua autorização.' },
  ], { group: 'Rede e segurança', icon: 'arvore', legacy: [S('podas-de-arvores')] }),

  svc('ressarcimento-de-danos', 'Ressarcimento de danos elétricos', 'Peça reparação de aparelhos danificados por perturbação no fornecimento de energia.', [
    { t: 'notice', tone: 'warn', text: 'Prazo: até 90 dias corridos entre o dano e o pedido. Não conserte o aparelho antes da vistoria ou da liberação da Coprel.' },
    { t: 'list', title: 'Informações necessárias', items: ['Matrícula e número da unidade onde ocorreu o dano', 'Nome do titular ou responsável e endereço completo', 'Data e horário da ocorrência', 'Relato do problema e marca, tipo e modelo do aparelho', 'Telefones para contato'] },
    { t: 'steps', title: 'Depois do pedido', items: [
      { title: 'Vistoria', desc: 'Agendada em até 10 dias. Para geladeira e freezer, em 1 dia útil.' },
      { title: 'Aparelho disponível', desc: 'Deixe o equipamento acessível até a vistoria.' },
      { title: 'Análise', desc: 'A vistoria não garante a indenização: o pedido é analisado conforme a regulação da ANEEL.' },
    ] },
  ], { group: 'Rede e segurança', icon: 'escudo', legacy: [S('danos-eletricos')] }),

  svc('denuncia-de-irregularidade', 'Denúncia de irregularidade', 'Gato é crime e todos os cooperantes pagam o pato. A denúncia é anônima.', [
    { t: 'list', title: 'Exemplos de irregularidade', items: ['Ligação direta ou clandestina na rede', 'Medidor adulterado', 'Fase desconectada'] },
    { t: 'form', form: 'denuncia' },
  ], { group: 'Rede e segurança', icon: 'alerta', legacy: [S('denuncia-irregularidade')] }),
]

/* =========================================================
   TARIFAS E DIREITOS
   ========================================================= */

export const tarifas: Page[] = [
  info('servicos', '/servicos/tarifas', 'Tarifas de energia', 'Valores homologados pela ANEEL para cada classe e modalidade tarifária.', [
    { t: 'notice', tone: 'ok', text: 'As tarifas da Coprel foram estabelecidas pela Resolução Homologatória ANEEL nº 3.499, de 22 de julho de 2025.' },
    { t: 'text', title: 'Como ler a tarifa', body: 'A tarifa é o preço da energia (R$/kWh) ou da demanda (R$/kW) e varia conforme a modalidade tarifária. Para chegar ao valor da fatura, acrescente ICMS e considere os descontos que se aplicam.' },
    { t: 'table', title: 'Grupo B (baixa tensão): tarifas 2026', cols: ['Classe', 'TUSD (R$/kWh)', 'TE (R$/kWh)', 'Total sem impostos'], rows: [
      ['B1 Residencial', '[valor]', '[valor]', '[valor]'],
      ['B1 Residencial Baixa Renda', '[valor]', '[valor]', '[valor]'],
      ['B2 Rural', '[valor]', '[valor]', '[valor]'],
      ['B3 Demais classes', '[valor]', '[valor]', '[valor]'],
      ['B4 Iluminação pública', '[valor]', '[valor]', '[valor]'],
    ], note: 'Hoje as tabelas estão em imagem. Na nova versão ficam em texto, com a data de vigência.' },
    { t: 'cards', title: 'Relacionados', items: [
      { title: 'Bandeiras tarifárias', desc: 'O que cada cor acrescenta na conta', href: '/servicos/tarifas/bandeiras' },
      { title: 'Tarifa Social', desc: 'Desconto automático para quem está no CadÚnico', href: '/servicos/tarifas/tarifa-social' },
      { title: 'Entenda sua conta', desc: 'Modelo da fatura, frente e verso', href: '/servicos/entenda-sua-conta' },
    ] },
  ], { group: 'Tarifas e direitos', icon: 'tarifa', legacy: [L('/energia/distribuicao/tarifas-de-energia')], compliance: 'REN 1.000: tarifas vigentes com número e data da resolução homologatória.' }),

  info('servicos', '/servicos/tarifas/bandeiras', 'Bandeiras tarifárias', 'O sinal mensal do custo de geração de energia e quanto cada bandeira acrescenta na conta.', [
    { t: 'gallery', items: [
      { src: U('_uploads/Conteudo/_thumbs/imagensrevitalizacao/imagens%20webp/bandeira%20verde.webp'), alt: 'Bandeira verde', caption: 'Verde: sem acréscimo' },
      { src: U('_uploads/Conteudo/_thumbs/imagensrevitalizacao/imagens%20webp/bandeira%20amarela.webp'), alt: 'Bandeira amarela', caption: 'Amarela' },
      { src: U('_uploads/Conteudo/_thumbs/imagensrevitalizacao/imagens%20webp/f721c_bandeira%20vermelha.webp'), alt: 'Bandeira vermelha', caption: 'Vermelha' },
    ] },
    { t: 'table', title: 'Acréscimo por kWh', cols: ['Bandeira', 'Acréscimo', 'Quando'], rows: [
      ['Verde', 'Sem acréscimo', 'Condições favoráveis de geração'],
      ['Amarela', 'R$ 0,01885/kWh', 'Condições menos favoráveis'],
      ['Vermelha, patamar 1', 'R$ 0,04463/kWh', 'Geração mais cara'],
      ['Vermelha, patamar 2', 'R$ 0,07877/kWh', 'Geração ainda mais cara'],
    ], note: 'Mais impostos. A ANEEL divulga a bandeira do mês seguinte no fim de cada mês; a Coprel informa em até dois dias úteis.' },
    { t: 'list', title: 'Bom saber', items: ['O sistema de bandeiras está em vigor desde 2015 (REN ANEEL 547/2013)', 'A bandeira vale para todos, inclusive quem consome menos de 100 kWh', 'Na baixa renda, os descontos também incidem sobre os adicionais'] },
  ], { group: 'Tarifas e direitos', icon: 'bandeira', legacy: [L('/energia/distribuicao/bandeiras-tarifarias')] }),

  info('servicos', '/servicos/tarifas/tarifa-social', 'Tarifa Social de Energia (Luz do Povo)', 'O desconto entra automaticamente na fatura de quem está no CadÚnico e se enquadra. Não precisa pedir.', [
    { t: 'table', title: 'Quem tem direito', cols: ['Grupo', 'Requisito', 'Benefício'], rows: [
      ['Famílias de baixa renda', 'CadÚnico, até ½ salário mínimo por pessoa', 'Isenção até 80 kWh/mês'],
      ['Beneficiários do BPC', 'Idosos 65+ e pessoas com deficiência', 'Isenção até 80 kWh/mês'],
      ['Uso de equipamento médico', 'CadÚnico, até 3 salários mínimos', 'Isenção até 80 kWh/mês'],
      ['Indígenas e quilombolas', 'CadÚnico, até ½ salário mínimo por pessoa', 'Desconto parcial até 120 kWh/mês'],
      ['Desconto Social (desde jan/2026)', 'CadÚnico, entre ½ e 1 salário mínimo por pessoa', 'Isenção da CDE até 120 kWh/mês'],
    ], note: 'Programa da Lei Federal nº 15.235/2025, regulamentado pela ANEEL. ICMS, iluminação pública e Auxílio Pecúlio continuam sendo cobrados.' },
    { t: 'list', title: 'Requisitos', items: ['CadÚnico atualizado nos últimos 2 anos (no CRAS do município)', 'Mesmo endereço no CadÚnico e na conta de energia', 'Conta em nome de alguém da família ou do beneficiário do BPC', 'Uma unidade consumidora por família'] },
    { t: 'steps', title: 'O desconto não apareceu?', items: [
      { title: 'Confira no CRAS', desc: 'Se o CadÚnico está atualizado e com o endereço certo.' },
      { title: 'Fale com a Coprel', desc: 'Com RG, CPF e NIS para vincular o NIS à sua instalação.' },
      { title: 'Aguarde', desc: 'O desconto pode levar até 2 meses para aparecer.' },
    ] },
  ], { group: 'Tarifas e direitos', icon: 'coracao', legacy: [L('/energia/distribuicao/tarifa-social-de-energia')] }),

  info('servicos', '/servicos/novo-codigo-uc', 'Novo código da unidade consumidora', 'Desde 1º de julho de 2026, todas as unidades têm um novo código de 15 dígitos, por exigência da ANEEL.', [
    { t: 'image', src: U('_uploads/Conteudo/mudancaUCok.png'), alt: 'Mudança no código da unidade consumidora' },
    { t: 'list', title: 'O que muda', items: ['O novo código tem 15 números, sem pontos ou barras', 'Aparece automaticamente nas faturas desde julho de 2026', 'Você não precisa fazer nada: a conta e o fornecimento não mudam', 'Guarde o novo número: ele é a principal chave de atendimento'] },
    { t: 'text', title: 'Por que mudou', body: 'É uma padronização nacional do setor elétrico para melhorar os cadastros e integrar as informações entre distribuidoras. Ao falar com a Coprel, tenha em mãos também o CPF ou CNPJ.' },
  ], { group: 'Tarifas e direitos', icon: 'doc', legacy: [L('/energia/distribuicao/novo-codigo-uc')] }),

  info('servicos', '/servicos/direitos-e-deveres', 'Direitos e deveres do cooperante', 'Resumo dos principais direitos e deveres previstos na Resolução Normativa ANEEL 1.000/2021.', [
    { t: 'list', title: 'Alguns direitos', items: ['Compensação quando os padrões de qualidade não forem cumpridos', 'Inspeção do medidor', 'Devolução de cobranças indevidas'] },
    { t: 'list', title: 'Alguns deveres', items: ['Manter o cadastro atualizado', 'Pagar a fatura até o vencimento', 'Manter as instalações internas seguras'] },
    { t: 'cta', title: 'Não ficou satisfeito com o atendimento?', desc: 'Procure a Ouvidoria. Se ainda não resolver, você pode registrar reclamação na ANEEL.', actions: [
      { label: 'Ouvidoria Coprel', href: '/atendimento/ouvidoria', kind: 'primary' },
      { label: 'Reclamar na ANEEL (167)', href: 'https://www.gov.br/aneel/pt-br/canais_atendimento', kind: 'secondary' },
      { label: 'REN 1.000 completa', href: 'https://www2.aneel.gov.br/cedoc/ren20211000.html', kind: 'secondary' },
    ] },
  ], { group: 'Tarifas e direitos', icon: 'balanca', legacy: [L('/energia/distribuicao/direitos-e-deveres-do-cooperante')], compliance: 'REN 1.000: material de direitos e deveres na internet.' }),
]

/* =========================================================
   EMPRESAS
   ========================================================= */

export const empresas: Page[] = [
  info('empresas', '/empresas/coprel-energia', 'Coprel Energia', 'Energia que liga você ao futuro. Desde 1968 em residências, propriedades rurais, empresas, indústrias, escolas, hospitais e vias públicas.', [
    { t: 'cards', title: 'Três frentes', items: [
      { title: 'Distribuição', desc: 'Redes, postes e subestações, novas tecnologias, ligações e atendimento aos cooperantes.', href: '/empresas/distribuicao', img: U('Assets/img/Paginas-Fixas/Energia/energia_distribuicao_01.webp') },
      { title: 'Geração', desc: 'Usinas de energia limpa e renovável, com baixo impacto ambiental.', href: '/empresas/geracao', img: U('Assets/img/Paginas-Fixas/Energia/energia_geracao_01.webp') },
      { title: 'Comercialização', desc: 'Compra de energia no mercado livre para empresas, com planejamento e segurança.', href: '/empresas/comercializacao', img: U('Assets/img/Paginas-Fixas/Energia/energia_comercializacao_01.webp') },
    ] },
  ], { legacy: [L('/energia')], hero: U('Assets/img/Paginas-Fixas/Energia/energia_distribuicao_01.webp') }),

  info('empresas', '/empresas/distribuicao', 'Distribuição', 'Distribuir energia é impulsionar o desenvolvimento e melhorar a qualidade de vida de todos.', [
    { t: 'text', body: 'A Coprel cresceu e, com ela, a demanda de atender muitos municípios e suas áreas rurais. As equipes foram reorganizadas para dar atenção a cada região, com mais qualidade.' },
    { t: 'list', title: 'O que a Distribuição faz', items: ['Gestão e manutenção de redes, postes e subestações', 'Novas tecnologias no sistema elétrico', 'Ligações, desligamentos, novos contratos e cobrança do consumo', 'Atendimento a quedas e interrupções de fornecimento'] },
    { t: 'cards', title: 'Acesse', items: [
      { title: 'Todos os serviços', desc: 'Fatura, ligação, falta de energia e mais', href: '/servicos' },
      { title: 'Subestações', desc: '7 subestações próprias', href: '/empresas/distribuicao/subestacoes' },
      { title: 'Tarifas', desc: 'Valores homologados pela ANEEL', href: '/servicos/tarifas' },
    ] },
  ], { legacy: [L('/distribuicao-de-energia')], hero: U('Assets/img/Paginas-Fixas/Energia/energia_distribuicao_01.webp') }),

  info('empresas', '/empresas/distribuicao/subestacoes', 'Subestações', 'Quinze anos construindo infraestrutura própria para fortalecer o sistema elétrico.', [
    { t: 'stats', items: [{ n: '7', label: 'subestações próprias' }, { n: '6', label: 'concluídas' }, { n: '1', label: 'em construção' }, { n: '15', label: 'anos de expansão' }] },
    { t: 'table', title: 'Portfólio', cols: ['Subestação', 'Município', 'Ano', 'Capacidade'], rows: [
      ['SE Passo Fundo 2', 'Passo Fundo', '2011', 'Primeira subestação própria'],
      ['SE Ibirubá 2', 'Ibirubá', '2012 (ampliada em 2019)', '50 MVA (2 × 25), 69/13,8 kV'],
      ['SE Tapejara 3', 'Tapejara', '2016', '[a informar]'],
      ['SE Marau 2', 'Marau', '2020', '30 MVA, 4 alimentadores em 23 kV, R$ 14 milhões'],
      ['SE Tio Hugo', 'Tio Hugo', '2023', '30 MVA, 4 alimentadores em 13,8 kV, telecomandada'],
      ['SE Não-Me-Toque 2', 'Não-Me-Toque', '2026', '50 MVA, 4 alimentadores em 13,8 kV, R$ 27 milhões'],
      ['SE CAL 4', 'Cruz Alta', 'Em construção (2026)', '[a informar]'],
    ] },
  ], { legacy: [L('/energia/distribuicao/subestacoes')] }),

  info('empresas', '/empresas/geracao', 'Coprel Geração', 'Geramos mais que energia. Geramos oportunidades.', [
    { t: 'text', body: 'A Geração cuida da gestão e da manutenção das usinas da cooperativa e busca novos parceiros, tecnologias e fontes renováveis. Tem conselho de administração e fiscal próprios, mantém o Programa Auxílio Pecúlio e administra os contratos com a BME Energia nas usinas parceiras.' },
    { t: 'stats', items: [{ n: '10', label: 'usinas' }, { n: '5', label: 'próprias' }, { n: '5', label: 'em parceria' }, { n: '70+ MW', label: 'instalados' }] },
    { t: 'cards', title: 'Acesse', items: [
      { title: 'Nossas usinas', desc: 'PCHs e CGHs da Coprel', href: '/empresas/geracao/usinas' },
      { title: 'Geração distribuída', desc: 'Conecte sua usina solar', href: '/servicos/geracao-distribuida' },
    ] },
    { t: 'files', title: 'Documentos', items: [{ label: 'Fator de alavancagem para monitoramento prudencial CCEE', href: U('_uploads/62e1cf5b-092f-491a-89fc-46496b3a00bb.pdf'), meta: 'PDF' }] },
  ], { legacy: [L('/geracao-de-energia')], hero: U('Assets/img/Paginas-Fixas/Energia/energia_geracao_01.webp') }),

  info('empresas', '/empresas/geracao/usinas', 'Usinas Coprel', 'Energia limpa e renovável de pequenas centrais hidrelétricas (PCH) e centrais geradoras (CGH).', [
    { t: 'stats', items: [{ n: '10', label: 'usinas' }, { n: '5', label: 'próprias' }, { n: '5', label: 'em parceria' }, { n: '70+ MW', label: 'instalados' }] },
    { t: 'table', title: 'Portfólio', cols: ['Usina', 'Tipo', 'Local', 'Potência', 'Início', 'Coprel'], rows: [
      ['Cascata do Pinheirinho', 'CGH', 'Ibirubá (Rio Pinheirinho)', '0,88 MW', '1991', '100%'],
      ['Cotovelo do Jacuí', 'PCH', 'Victor Graeff (Rio Jacuí)', '3,34 MW', '2000', '100%'],
      ['Tio Hugo', 'PCH', 'Tio Hugo e Ibirapuitã (Rio Jacuí)', '10,1 MW', '2023', '100%'],
      ['Santo Antônio do Jacuí', 'PCH', 'Victor Graeff e Mormaço (Rio Jacuí)', '5,2 MW', '2026', '100%'],
      ['Usina do Posto', 'CGH', 'Lagoa Vermelha', '[a informar]', '1996', '100%'],
      ['Ernesto Jorge Dreher', 'PCH', 'Salto do Jacuí', '17,1 MW', '2009', '27,37%'],
      ['Henrique Kotzian', 'PCH', 'Júlio de Castilhos', '13 MW', '2011', '27,37%'],
      ['Forquilha IV Luciano Barancelli', 'PCH', 'Maximiliano de Almeida e Machadinho', '13 MW', '2021', '40%'],
      ['CGH Mirim', 'CGH', 'Carazinho e Santa Bárbara do Sul', '1,45 MW', '2022', '60%'],
      ['Rio do Sapo', 'PCH', 'Tangará da Serra (MT)', '5,76 MW', '2016', '2,75%'],
    ] },
    { t: 'gallery', title: 'Fotos', items: [
      { src: U('_uploads/Conteudo/pchtiohugook.png'), alt: 'PCH Tio Hugo', caption: 'PCH Tio Hugo' },
      { src: U('_uploads/Conteudo/pchdreherok.png'), alt: 'PCH Ernesto Jorge Dreher', caption: 'PCH Ernesto Jorge Dreher' },
      { src: U('_uploads/Conteudo/pchstoantoniook.png'), alt: 'PCH Santo Antônio do Jacuí', caption: 'PCH Santo Antônio do Jacuí' },
      { src: U('_uploads/Conteudo/pchcotovelook.png'), alt: 'PCH Cotovelo do Jacuí', caption: 'PCH Cotovelo do Jacuí' },
      { src: U('_uploads/Conteudo/pchforquilhaok.png'), alt: 'PCH Forquilha IV', caption: 'PCH Forquilha IV' },
      { src: U('_uploads/Conteudo/cghpinheirinhook.png'), alt: 'CGH Cascata do Pinheirinho', caption: 'CGH Pinheirinho' },
    ] },
  ], { legacy: [L('/energia/geracao/usinas')] }),

  info('empresas', '/empresas/comercializacao', 'Coprel Comercialização', 'Energia que liga sua empresa ao futuro: compra de energia no mercado livre com economia e segurança.', [
    { t: 'text', body: 'Com mais de 56 anos em geração e distribuição, a Coprel assessora empresas no planejamento e na compra de energia no mercado livre, incluindo energia limpa de hidrelétricas e PCHs. Agente com selo de Operador do Mercado da CCEE.' },
    { t: 'list', title: 'Serviços', items: ['Assessoria especializada', 'Energia limpa de fontes renováveis', 'Equipe de especialistas', 'Análise do seu negócio', 'Contratos sob medida'] },
    { t: 'list', title: 'Vantagens de migrar', items: ['Segurança e transparência', 'Redução de custos e de riscos', 'Previsibilidade e visão estratégica', 'Alinhamento a ESG'] },
    { t: 'files', title: 'Documentos', items: [
      { label: 'PRC e condições gerais de contratação', href: U('_uploads/0256b85f-6d04-486f-836c-6e33d6e73ee4.pdf'), meta: 'PDF' },
      { label: 'Fator de alavancagem (CCEE)', href: U('_uploads/65b4bc70-f79f-42d9-87c9-e83fdd36f27c.pdf'), meta: 'PDF' },
      { label: 'Validar selo CCEE', href: 'https://ccee.org.br/o/validar-certificado?ca=COM-951fee1b530b', meta: 'CCEE' },
    ] },
    { t: 'form', form: 'comercializacao' },
  ], { legacy: [L('/comercializacao')], hero: U('Assets/img/Paginas-Fixas/Energia/energia_comercializacao_02.webp') }),

  info('empresas', '/empresas/solucoes', 'Coprel Soluções', 'Soluções que ligam seu negócio ao futuro: operação e manutenção de usinas, subestações e instalações industriais.', [
    { t: 'stats', items: [{ n: '58', label: 'anos de experiência' }, { n: '26', label: 'usinas sob O&M' }, { n: '24/7', label: 'centro de operações' }] },
    { t: 'cards', title: 'Serviços', items: [
      { title: 'Operação e manutenção de usinas', desc: 'Operação remota ou local, manutenção e engenharia do proprietário.', href: '/empresas/solucoes/operacao-e-manutencao-de-usinas' },
      { title: 'Manutenção industrial', desc: 'Subestações, linhas, medidores e relés para a sua indústria.', href: '/empresas/solucoes/manutencao-industrial' },
      { title: 'Clientes', desc: 'Empresas que confiam na Coprel Soluções', href: '/empresas/solucoes/clientes' },
      { title: 'Usinas atendidas', desc: 'Portfólio de O&M', href: '/empresas/solucoes/usinas-atendidas' },
    ] },
    { t: 'list', title: 'Diferenciais', items: ['Estrutura completa e dedicada', 'Relatórios mensais', 'Centro de Operações compartilhado', 'Especialistas experientes e perto de você', 'Confiabilidade da marca Coprel', 'Experiência em normas ambientais'] },
    { t: 'form', form: 'solucoes' },
  ], { legacy: [L('/solucoes/coprel-solucoes')] }),

  info('empresas', '/empresas/solucoes/operacao-e-manutencao-de-usinas', 'Operação e manutenção de usinas', 'Segurança, confiabilidade e produção contínua para hidrelétricas e usinas fotovoltaicas.', [
    { t: 'cards', title: 'Serviços', items: [
      { title: 'Operação em tempo real', desc: 'Centro de Operação 24/7/365 com operação remota.', href: '#form' },
      { title: 'Operação local', desc: 'Acompanhamento presencial da geração, subestação e bay de conexão, de segunda a sábado.', href: '#form' },
      { title: 'Manutenção preditiva e preventiva', desc: 'Usinas, subestações e linhas, com planejamento anual, software de gestão e relatórios.', href: '#form' },
      { title: 'Engenharia do proprietário', desc: 'Apoio técnico ao empreendedor na gestão contratual das obras.', href: '#form' },
    ] },
    { t: 'list', title: 'Benefícios', items: ['Monitoramento 24h e equipes para emergências', 'Previsibilidade de geração e informações em tempo real por app', 'Conexão com agentes de geração e transmissão, incluindo o ONS'] },
    { t: 'form', form: 'solucoes' },
  ], { legacy: [L('/solucoes/operacao-manutencao-usinas')] }),

  info('empresas', '/empresas/solucoes/manutencao-industrial', 'Manutenção e otimização de instalações industriais', 'Prevenção, economia e segurança para a sua empresa produzir mais e melhor.', [
    { t: 'list', title: 'Serviços', items: ['Manutenção preditiva de subestações e linhas', 'Manutenção preventiva de subestações e linhas', 'Calibração de medidores', 'Calibração e certificação de relés'] },
    { t: 'list', title: 'Por que a Coprel Soluções', items: ['Mais vida útil para os equipamentos', 'Menos manutenção corretiva não planejada', 'Economia na troca de peças', 'Mais segurança para as equipes', 'Menos tempo de máquina parada'] },
    { t: 'form', form: 'solucoes' },
  ], { legacy: [L('/solucoes/manutencao-otimizacao-empresas-industrias')] }),

  info('empresas', '/empresas/solucoes/clientes', 'Clientes Coprel Soluções', 'Empresas que confiam na Coprel Soluções.', [
    { t: 'list', title: 'Alguns clientes', items: ['3 Tentos', 'AGCO', 'Aurora', 'BME', 'Cerbranorte', 'Cotriba', 'Indutar', 'Italac', 'Predilecta', 'Stara', 'Vence Tudo'] },
    migrar('Grade com os logos dos clientes.'),
  ], { legacy: [L('/solucoes/clientes')] }),

  info('empresas', '/empresas/solucoes/usinas-atendidas', 'Usinas atendidas pela O&M', '26 usinas sob operação e manutenção da Coprel Soluções, no RS, SC e PR.', [
    { t: 'stats', items: [{ n: '4', label: 'usinas próprias' }, { n: '22', label: 'usinas de terceiros' }, { n: '26', label: 'no total' }] },
    { t: 'list', title: 'Usinas de terceiros (exemplos)', items: ['PCH Cavernoso e Cavernoso II', 'PCH Capivari (São Martinho/SC)', 'PCH Kotzian e PCH Forquilha IV', 'PCH Colorado (Tapera/RS)', 'CGH Mirim, Chopim I, Marumbi, Melissa, Pitangui, Salto do Vau', 'PCH Chaminé, Apucaraninha, Rincão, Buriti, Mata Cobra, São Jorge'] },
  ], { legacy: [L('/solucoes/usinas')] }),

  info('empresas', '/empresas/telecom', 'Coprel Telecom', 'Conexão que liga você ao futuro: internet fibra, TV, móvel, telefone fixo e câmeras para casa e empresa.', [
    { t: 'cta', title: 'Contrate ou seja atendido', desc: 'A Coprel Telecom tem site próprio, com planos por cidade.', actions: [{ label: 'Ir para copreltelecom.com.br', href: 'https://www.copreltelecom.com.br', kind: 'primary' }, { label: 'Telecom: 0800 039 0039', href: 'tel:08000390039', kind: 'secondary' }] },
  ], { legacy: [L('/coprel-telecom')] }),
]

/* =========================================================
   COOPERATIVA
   ========================================================= */

const coop = (slug: string, title: string, summary: string, legacy: string | string[], blocks: Block[] = [], extra: Partial<Page> = {}) =>
  info('cooperativa', `/cooperativa/${slug}`, title, summary, blocks, { legacy: (Array.isArray(legacy) ? legacy : [legacy]).map(L), ...extra })

export const cooperativa: Page[] = [
  coop('quem-somos', 'Quem somos', 'A Coprel leva energia às comunidades rurais desde 1968, com base nos princípios do cooperativismo.', '/institucional/a-coprel/coprel-cooperativa', [
    { t: 'stats', items: [{ n: '1968', label: 'fundação' }, { n: '58', label: 'anos de história' }, { n: '7', label: 'regiões de representação' }] },
    { t: 'table', title: 'Princípios norteadores', cols: ['Princípio', 'Definição'], rows: [['Missão', 'Estar presente.'], ['Visão', 'Ser a preferida no Sul do Brasil.'], ['Propósito', 'Estar presente para entregar o melhor.'], ['Valores', 'Presença, respeito, sustentabilidade, cooperação, segurança e inovação.']] },
    { t: 'list', title: 'Onde atuamos', items: ['Distribuição, geração e comercialização de energia', 'Manutenção e gestão de usinas, subestações e instalações industriais', 'Internet pela Coprel Telecom, com foco em inclusão digital'] },
    { t: 'text', title: 'Governança', body: 'O planejamento estratégico é construído com os cooperantes, em pesquisas e reuniões nos municípios onde a Coprel atua.' },
  ]),
  coop('nossa-historia', 'Nossa história', 'De 1968 até hoje: os marcos que construíram a Coprel.', '/linha-do-tempo', [
    { t: 'timeline', title: 'Linha do tempo', items: [
      { year: '1968', text: 'Nasce a Coprel; as primeiras redes são instaladas dois meses depois.' },
      { year: '1970', text: 'Expansão para municípios do Alto Jacuí e do Planalto Médio.' },
      { year: '1984', text: 'Primeira edição do Informativo Coprel.' },
      { year: '1991', text: 'Entrada na geração com a CGH Pinheirinho.' },
      { year: '1998', text: 'Chegam a primeira internet, o Discoprel e o Centro de Operações.' },
      { year: '1999', text: 'Criação do Auxílio Pecúlio.' },
      { year: '2000', text: 'PCH Cotovelo do Jacuí, primeira usina construída pela Coprel.' },
      { year: '2004', text: 'Lançamento do Coprel na Escola e do Coprel Ecologia.' },
      { year: '2010', text: 'Criação da Coprel Telecom e da primeira rede de fibra ótica.' },
      { year: '2011', text: 'Primeira subestação própria: SE Passo Fundo 2.' },
      { year: '2018', text: 'A Coprel completa 50 anos.' },
      { year: '2019', text: 'Primeira permissionária a comprar energia no mercado livre.' },
      { year: '2022', text: 'ANEEL autoriza a Coprel Comercialização; nova marca apresentada em novembro.' },
      { year: '2024', text: 'PCH Tio Hugo autorizada para operação comercial.' },
      { year: '2025', text: 'Coprel Soluções assume a O&M de 11 usinas no Paraná.' },
      { year: '2026', text: 'SE Não-Me-Toque 2 concluída e início das obras da SE CAL 4, em Cruz Alta.' },
    ] },
  ]),
  coop('mensagem-da-presidencia', 'Mensagem da Presidência', 'Energia, tecnologia e desenvolvimento regional, com gestão integrada e visão de longo prazo.', '/institucional/a-coprel/mensagem-da-presidencia', [
    { t: 'text', body: ['Na Assembleia Geral Ordinária de março, os cooperantes aprovaram uma mudança na governança: Mateus Stefanello assume a presidência da Coprel Cooperativa de Geração de Energia e Desenvolvimento, e Jânio Vital Stefanello segue na presidência da Coprel Cooperativa de Energia.', 'A distribuição continua sendo a base do relacionamento com os cooperantes, enquanto geração, telecomunicações e novos negócios ampliam as oportunidades. A gestão segue integrada, com foco em desenvolvimento, qualidade de vida e nos princípios do cooperativismo.'] },
    migrar('Texto integral da mensagem e fotos dos presidentes.'),
  ]),
  coop('governanca', 'Governança e conselhos', 'Conselhos de Administração, Fiscal e Consultivo das duas cooperativas.', ['/institucional/a-coprel/conselhos', '/institucional/a-coprel/conselho-consultivo'], [
    { t: 'table', title: 'Coprel Cooperativa de Energia: Conselho de Administração (mandato de 4 anos)', cols: ['Nome', 'Cargo'], rows: [['Jânio Vital Stefanello', 'Presidente'], ['Elso Scariot', 'Vice-presidente'], ['Décio Floss', 'Secretário'], ['Juarez José Fachinello, Nadir Maldaner Hammes, Leodomar Francisco Colombo, Cláudia Camera Amaral, Eliane Maria Schnell, Ricardo Luiz Montagner, Gilberto Francisco Gheller, Lindomar Treviso', 'Conselheiros']] },
    { t: 'table', title: 'Coprel Cooperativa de Geração e Desenvolvimento: Conselho de Administração', cols: ['Nome', 'Cargo'], rows: [['Mateus Stefanello', 'Presidente'], ['Sílvio Borghetti', 'Vice-presidente'], ['Décio Floss', 'Secretário'], ['Jorge Ademir Hubner, Sandra Provensi Corazza, Marciel Bressa, Dacir Carneiro Gonzáles, Maria Elaine Moreira Solagna, Claudimar Jacob Mascarena, Wagner de Loreno, Osmar Paulo Bernardi', 'Conselheiros']] },
    { t: 'text', title: 'Conselhos Fiscais (eleição anual)', body: 'Energia: Pedro Leomadir R. Barbosa, Hilário Luiz Ludwig, Alberto da Rosa Seidler, Valmor Cerezoli, Leocir Scherner e Mário Malacarne. Geração: Claudir Kuhn, Janir José Bonini, Rudilar Paulo Brunetto, Fernanda Borela, Guido Scheffelmeyer e Carlos Airton Serafin.' },
    { t: 'text', title: 'Conselho Consultivo', body: 'É o elo entre a Administração e os cooperantes de cada município. Assessora o Conselho de Administração no planejamento estratégico e no processo eleitoral. Municípios com mais de 280 cooperantes ativos têm 2 titulares e 1 suplente, eleitos a cada 4 anos.' },
    { t: 'table', title: 'Regiões de representação', cols: ['Região', 'Municípios'], rows: [
      ['01', 'Colorado, Ibirubá, Lagoa dos Três Cantos, Quinze de Novembro, Saldanha Marinho, Selbach, Tapera'],
      ['02', 'Alto Alegre, Boa Vista do Incra, Campos Borges, Espumoso, Fortaleza dos Valos, Jacuizinho, Salto do Jacuí, Tunas'],
      ['03', 'Condor, Cruz Alta, Jari, Jóia, Panambi, Pejuçara, Tupanciretã'],
      ['04', 'Coxilha, Mato Castelhano, Nicolau Vergueiro, Passo Fundo, Pontão, Ronda Alta, Tio Hugo'],
      ['05', 'Água Santa, Charrua, Ibiaçá, Santa Cecília do Sul, Sertão, Tapejara, Vila Lângaro'],
      ['06', 'Ernestina, Ibirapuitã, Lagoão, Mormaço, Não-Me-Toque, Santa Bárbara do Sul, Soledade, Victor Graeff'],
      ['07', 'Camargo, Ciríaco, David Canabarro, Gentil, Marau, Muliterno, Vila Maria'],
    ] },
  ]),
  coop('codigo-de-conduta', 'Código de Conduta e Ética', 'Os princípios que orientam a atuação de todos na Coprel.', '/institucional/a-coprel/codigo-de-conduta-e-etica', [
    { t: 'files', title: 'Documento', items: [{ label: 'Código de Conduta e Ética da Coprel', href: U('_uploads/Conteudo/C%C3%B3digo%20de%20Conduta%20e%20%C3%89tica%20_Coprel.pdf'), meta: 'PDF' }] },
    { t: 'notice', tone: 'info', text: 'Proposta: publicar também o canal de ética e denúncias, que hoje não aparece na página.' },
  ]),
  coop('manual-do-cooperante', 'Manual do Cooperante', 'Tudo o que o cooperante precisa saber sobre a participação na Coprel.', '/institucional/a-coprel/manual-do-cooperante', [
    { t: 'files', title: 'Documento', items: [{ label: 'Manual do Cooperante 2023', href: U('_uploads/Conteudo/Manual%20do%20cooperante%202023(1).pdf'), meta: 'PDF' }] },
  ]),
  coop('cooperativismo', 'O cooperativismo', 'Um modelo baseado em solidariedade, autogestão e corresponsabilidade, que orienta como a Coprel decide e age.', '/institucional/o-cooperativismo', [
    { t: 'list', title: 'Os 7 princípios', items: ['Adesão livre e voluntária', 'Gestão democrática: um voto por cooperado', 'Participação econômica, com sobras reinvestidas ou distribuídas', 'Autonomia e independência', 'Educação, formação e informação', 'Intercooperação', 'Interesse pela comunidade'] },
    { t: 'text', title: 'A Coprel no cooperativismo', body: 'A Coprel faz parte do ramo infraestrutura, levando energia elétrica, internet e telecomunicações, sobretudo às áreas rurais. É representada por OCB, OCERGS, INFRACOOP e Fecoergs, além do Sistema SESCOOP.' },
  ]),
  coop('transparencia', 'Transparência e relatórios', 'Balanço social, relatório de sustentabilidade e relatório de transparência salarial.', ['/comunicacao/relatorio-de-transparencia-e-igualdade-salarial-de-mulheres-e-homens', '/institucional/a-coprel/balanco-social', '/comunicacao/relatorio-de-sustentabilidade'], [
    { t: 'files', title: 'Relatórios', items: [
      { label: 'Balanço Social (última edição)', href: U('_uploads/Conteudo/DIGITAL-FEV26-Coprel-Balanc%CC%A7o_Social.pdf'), meta: 'PDF' },
      { label: 'Relatório de Sustentabilidade (português)', href: U('_uploads/Conteudo/Relat%C3%B3rio%20de%20Sustentabilidade_Coprel_PT.pdf'), meta: 'PDF' },
      { label: 'Sustainability Report (English)', href: U('_uploads/Conteudo/Relat%C3%B3rio%20de%20Sustentabilidade_Coprel_EN.pdf'), meta: 'PDF' },
      { label: 'Relatório de Transparência e Igualdade Salarial (2º semestre de 2025)', href: U('_uploads/Conteudo/Captura%20de%20tela%202025-09-29%20163800.png'), meta: 'Lei 14.611/2023' },
    ] },
    { t: 'text', title: 'Balanço Social', body: 'Publicado todo ano com os principais investimentos e resultados do ano anterior e entregue aos cooperantes na Assembleia Geral Ordinária.' },
    { t: 'text', title: 'Relatório de Sustentabilidade', body: 'O primeiro relatório da Coprel mostra como as práticas ESG fazem parte da estratégia, da gestão e da cultura da cooperativa.' },
  ]),
  coop('programas-de-qualidade', 'Programas de qualidade', 'Gestão da Resolutividade e certificação ISO 9001:2015.', '/institucional/programas-de-qualidade', [
    { t: 'list', title: 'Política de Gestão da Resolutividade', items: ['Energia com agilidade, efetividade e segurança', 'Satisfação dos cooperantes', 'Capacitação dos colaboradores', 'Investimento em tecnologia e melhoria contínua', 'Cumprimento da permissão de distribuição, das regras da ANEEL e do estatuto', 'Sustentabilidade econômica e responsabilidade socioambiental'] },
    { t: 'text', title: 'Certificação', body: 'NBR ISO 9001:2015, abrangendo os indicadores de continuidade individuais e coletivos e os indicadores de qualidade comercial.' },
  ]),
  coop('memoria', 'Memória Coprel', 'Livros de Olavo Stefanello, Histórias Coprelianas e Dicionário Copreliano.', ['/comunicacao/olavo-stefanello', '/comunicacao/historias-coprelianas', '/comunicacao/dicionario-copreliano'], [
    { t: 'files', title: 'Livros de Olavo Stefanello', items: [
      { label: 'Esmeraldas cá na terra, estrelas lá no céu', href: U('_uploads/Conteudo/Livro%20esmeraldas%20C%C3%A1%20na%20Terra%2C%20Estrelas%20L%C3%A1%20no%20C%C3%A9u.pdf'), meta: 'PDF' },
      { label: 'Moitas de rosas, loiros trigais', href: U('_uploads/Conteudo/Livro%20Moitas%20de%20Rosas%2C%20Loiros%20Trigais.pdf'), meta: 'PDF' },
    ] },
    { t: 'text', title: 'Sobre o autor', body: 'Olavo Stefanello (in memoriam) foi um dos fundadores da Coprel, presidente da cooperativa e prefeito de Ibirubá. Em suas memórias, conta a própria trajetória e a da cooperativa.' },
    { t: 'text', title: 'Histórias Coprelianas', body: 'Em 58 anos, a Coprel construiu relações de confiança e pertencimento. Queremos reunir relatos, fotos, documentos e depoimentos que contam essa trajetória. Você também pode entregar materiais na sede, em Ibirubá.' },
    { t: 'form', form: 'historias' },
    { t: 'list', title: 'Dicionário Copreliano (alguns verbetes)', items: ['Acolhimento', 'Comprometimento', 'Cooperação', 'Cooperante', 'Copreliano', 'Coprelito', 'Discoprel', 'Empatia'] },
  ]),
  coop('mascotes', 'Coprelito e Coprelita', 'Os mascotes que representam a segurança e o cuidado da Coprel.', '/institucional/a-coprel/mascotes', [
    { t: 'image', src: U('_uploads/Conteudo/V3-Coprelitos.png'), alt: 'Coprelito e Coprelita, mascotes da Coprel' },
    { t: 'text', title: 'Coprelito', body: 'Mascote de longa data, usa o uniforme dos eletricistas e representa a segurança no trabalho e a qualidade dos serviços. O nome nasceu nos anos 70, quando o público chamava de "Coprelitos" os eletricistas que trabalhavam no alto dos postes.' },
    { t: 'text', title: 'Coprelita', body: 'Criada a partir de 2019, inspirada nas mulheres que lideram negócios no campo, nas empresas e na política. Foi apresentada na Assembleia Geral de março de 2022.' },
  ]),
  coop('posto-amisa', 'Posto Amisa BR', 'Onde cada abastecimento faz a diferença.', '/institucional/posto-amisa', [
    { t: 'list', title: 'Serviços', items: ['Combustíveis Petrobras, incluindo Gasolina Podium (exclusiva em Ibirubá)', 'Centro de lubrificação Lubrax+', 'Loja de conveniência BR Mania', 'Programa de fidelidade Petrobras Premmia'] },
    { t: 'text', title: 'Onde fica', body: 'Ibirubá (RS). [Confirmar endereço e horário de funcionamento.]' },
  ]),
]

/* =========================================================
   COMUNIDADE
   ========================================================= */

const com = (slug: string, title: string, summary: string, legacy: string | undefined, blocks: Block[] = [], extra: Partial<Page> = {}) =>
  info('comunidade', `/comunidade/${slug}`, title, summary, blocks, { legacy: legacy ? [legacy.startsWith('/') ? L(legacy) : legacy] : undefined, ...extra })

export const comunidade: Page[] = [
  com('fundo-mais-energia', 'Fundo Mais Energia', 'Apoio e agilidade para aumentos de carga nas propriedades rurais.', '/institucional/fundo-mais-energia', [
    { t: 'stats', items: [{ n: '2 mil+', label: 'famílias beneficiadas' }, { n: 'R$ 19,4 mi', label: 'investidos pela Coprel' }, { n: '60%', label: 'pagos pela Coprel' }] },
    { t: 'text', body: 'O fundo ajuda o cooperante que precisa ampliar a potência da rede, passar de monofásico para bifásico ou chegar ao trifásico nos casos mais simples. Os recursos vêm das sobras da Coprel, destinadas em assembleia.' },
    { t: 'table', title: 'Condições', cols: ['Item', 'Condição'], rows: [
      ['Participação da Coprel', 'Até 60% da parte do cooperante, com limite de R$ 30 mil por projeto'],
      ['Saldo', 'À vista ou financiado em até 48 meses, a 0,70% ao mês, na conta de energia (limite de R$ 50 mil)'],
      ['Condição', 'Sem instalar sistema fotovoltaico na unidade por 5 anos'],
    ] },
    { t: 'image', src: U('_uploads/Conteudo/MAIS%20ENERGIA%201.png'), alt: 'Fundo Mais Energia' },
    { t: 'cta', title: 'Quero participar', desc: 'A Coprel faz o projeto preliminar sem custo e define os valores conforme as normas da ANEEL.', actions: [{ label: `WhatsApp ${CONTATOS.whatsapp}`, href: CONTATOS.whatsappLink, kind: 'primary' }, { label: 'Ligar 116', href: 'tel:116', kind: 'secondary' }] },
  ]),
  com('energia-forte-no-campo', 'Energia Forte no Campo', 'Redes trifásicas no meio rural, em parceria com o Estado, as prefeituras e os produtores.', '/institucional/energia-forte-no-campo', [
    { t: 'stats', items: [{ n: '172', label: 'projetos executados' }, { n: '6 mil+', label: 'cooperantes beneficiados' }, { n: '49', label: 'municípios' }, { n: '550 km', label: 'de rede trifásica' }] },
    { t: 'table', title: 'Quem investe', cols: ['Parte', 'Aporte'], rows: [['Governo do Estado', '35%'], ['Municípios', '10%'], ['Coprel e cooperantes', '55%']] },
    { t: 'text', body: 'A Coprel subsidia até R$ 20 mil por família. A parte do cooperante pode ser parcelada em até 48 vezes, a 0,7% ao mês, na conta de energia (limite de R$ 50 mil por família). Mais de R$ 3,8 milhões já foram destinados pelo fundo.' },
  ]),
  com('auxilio-peculio', 'Programa Auxílio Pecúlio', 'Cooperação em um momento difícil: apoio financeiro à família do cooperante em caso de falecimento.', '/institucional/programa-auxilio-peculio', [
    { t: 'table', title: 'Valores', cols: ['Item', 'Valor'], rows: [['Morte natural', 'R$ 4.750,00'], ['Morte acidental', 'R$ 9.500,00'], ['Contribuição', 'R$ 3,37 por mês na fatura (UC desativada: boleto anual de R$ 41,00)']] },
    { t: 'list', title: 'Quem tem direito', items: ['Cooperante titular', 'Cônjuge', 'Filhos de até 21 anos'] },
    { t: 'text', title: 'Como solicitar', body: 'A família ou o responsável legal pede o benefício no Sindicato dos Trabalhadores Rurais do município, em até 12 meses após o óbito. Criado em 1999 por decisão dos cooperantes em assembleia.' },
  ]),
  com('coprel-na-escola', 'Coprel na Escola', 'Educação sobre energia, segurança e cooperação, com teatro e o Coprelito e a Coprelita.', '/institucional/coprel-na-escola', [
    { t: 'stats', items: [{ n: '20', label: 'anos em 2024' }, { n: '80 mil+', label: 'crianças participantes' }] },
    { t: 'text', body: 'A peça "A Luz e a Escuridão" conta a história da energia elétrica, do fogo aos postes. Os alunos recebem caderno e mochila. O projeto tem apoio do Sistema Ocergs-Sescoop/RS e, em 2023, recebeu o prêmio Top Cidadania da ABRH-RS.' },
    { t: 'notice', tone: 'info', text: 'Proposta: incluir um formulário para as escolas pedirem uma apresentação.' },
  ]),
  com('coprel-ecologia', 'Coprel Ecologia', 'Desde 2004, recuperando áreas de preservação permanente com prefeituras e agricultores.', '/institucional/coprel-ecologia', [
    { t: 'stats', items: [{ n: '588 ha', label: 'de APPs recuperados' }, { n: '655 mil', label: 'mudas plantadas' }, { n: '30', label: 'municípios' }, { n: '95%', label: 'de sobrevivência das mudas' }] },
    { t: 'text', body: 'A Coprel fornece mudas nativas, estacas e orientação técnica, e uma equipe de engenharia florestal acompanha o manejo por cinco anos.' },
  ]),
  com('seguranca-e-uso-consciente', 'Segurança e uso consciente', 'Cuidados perto da rede elétrica e dicas para economizar energia.', undefined, [
    { t: 'list', title: 'Segurança perto da rede', items: ['Não faça podas perto da rede: peça à Coprel', 'Fio caído, faísca ou fogo: não se aproxime e ligue 116', 'Pipas, antenas e obras longe dos fios', 'Troca de disjuntor interno só com eletricista e com a energia desligada'] },
    { t: 'cards', title: 'Materiais', items: [
      { title: 'Simulador de consumo', desc: 'Veja quanto gastam seus aparelhos', href: '/servicos/simulador-de-consumo' },
      { title: 'Coprel na Escola', desc: 'Educação sobre energia para as crianças', href: '/comunidade/coprel-na-escola' },
      { title: 'Vídeos da Coprel TV', desc: 'Dicas e reportagens', href: '/noticias' },
    ] },
  ], { isNew: true, compliance: 'REN 1.000: campanhas educativas acessíveis de forma permanente no site.' }),
  com('brique', 'Brique Coprel', 'Classificados gratuitos para cooperantes comprarem e venderem produtos e serviços.', '/brique', [
    { t: 'list', title: 'Categorias', items: ['Animais', 'Área de terra', 'Emprego', 'Grãos', 'Implementos agrícolas', 'Produtos coloniais', 'Outros'] },
    { t: 'table', title: 'Anúncios recentes', cols: ['Anúncio', 'Cidade', 'Tipo'], rows: [['Sementes de trigo, 10 toneladas', 'Selbach', 'Venda'], ['Fardos de tifton pré-secado e feno', 'Santa Bárbara do Sul', 'Venda'], ['Três vacas holandesas', 'Quinze de Novembro', 'Venda']] },
    { t: 'cta', title: 'Anunciar no Brique', desc: 'Ligue para o Discoprel com sua matrícula. A Coprel não intermedeia as negociações.', actions: [{ label: 'Ligar 116', href: 'tel:116', kind: 'primary' }, { label: 'Ver todos os anúncios', href: U('brique'), kind: 'secondary' }] },
  ]),
  com('agenda-social', 'Agenda social', 'Eventos e ações da Coprel nas comunidades.', '/agenda-social', [{ t: 'notice', tone: 'info', text: 'Não há eventos agendados no momento.' }]),
  com('patrocinio', 'Solicitação de patrocínio', 'Envie a proposta de patrocínio do seu evento ou projeto.', 'conteudo.copreltelecom.com.br/patrocinios', [{ t: 'form', form: 'patrocinio' }]),
]

/* =========================================================
   NOTÍCIAS
   ========================================================= */

export type Noticia = { slug: string; tipo: 'Notícia' | 'Coprel TV' | 'CoprelCast'; tag: string; titulo: string; href: string; thumb?: string }

const yt = (id: string) => `https://img.youtube.com/vi/${id}/hqdefault.jpg`

export const noticias: Noticia[] = [
  { slug: 'mulheres-que-iluminam', tipo: 'Notícia', tag: 'Comunidade', titulo: 'Mulheres que Iluminam reúne 400 mulheres em uma tarde de inspiração e protagonismo feminino', href: U('blog') },
  { slug: 'tupancireta', tipo: 'Notícia', tag: 'Operação', titulo: 'Nove cooperativas se unem para reconstruir rede elétrica após temporal em Tupanciretã', href: U('blog/nove-cooperativas-se-unem-para-reconstruir-rede-eletrica-apos-temporal-em-tupancireta') },
  { slug: 'operacao-2027', tipo: 'Notícia', tag: 'Coprel Soluções', titulo: 'Sua operação já está preparada para 2027?', href: U('blog/sua-operacao-ja-esta-preparada-para-2027') },
  { slug: 'sitracooper', tipo: 'Notícia', tag: 'Colaboradores', titulo: 'Coprel é campeã geral dos Jogos do Sitracooper pelo segundo ano seguido', href: U('blog') },
  { slug: 'cal4', tipo: 'Coprel TV', tag: 'Investimento', titulo: 'Subestação Cruz Alta 4 avança e vai beneficiar mais de 2,5 mil famílias de oito municípios', href: 'https://youtu.be/IMYGf0Osrn4', thumb: yt('IMYGf0Osrn4') },
  { slug: 'peculio', tipo: 'Coprel TV', tag: 'Programas', titulo: 'Auxílio Pecúlio: apoio às famílias cooperantes nos momentos mais difíceis', href: 'https://youtu.be/ZY6Sf-6W3lk', thumb: yt('ZY6Sf-6W3lk') },
  { slug: 'ibiruba', tipo: 'Coprel TV', tag: 'Rede', titulo: 'Coprel reforça a rede elétrica para atender o interior de Ibirubá', href: 'https://youtu.be/7TryGek8HIk', thumb: yt('7TryGek8HIk') },
  { slug: 'sipat', tipo: 'Coprel TV', tag: 'Segurança', titulo: 'SIPAT com foco na segurança e no cuidado com as pessoas', href: 'https://youtu.be/j4CyVmoysSs', thumb: yt('j4CyVmoysSs') },
  { slug: 'eletricistas', tipo: 'Coprel TV', tag: 'Pessoas', titulo: 'Eles trabalham na rede. O resultado está na sua vida. Feliz dia, eletricistas!', href: 'https://youtu.be/FAvtHV9BfTQ', thumb: yt('FAvtHV9BfTQ') },
  { slug: 'coprelcast', tipo: 'CoprelCast', tag: 'Podcast', titulo: 'CoprelCast: ouça os episódios no Spotify', href: 'https://open.spotify.com/search/coprelcast' },
]

export const noticiasPages: Page[] = [
  info('noticias', '/noticias', 'Notícias', 'Coprel Notícias, Coprel TV, CoprelCast e informativos em um só lugar.', [], { kind: 'hub', legacy: [L('/blog'), L('/noticias-coprel'), L('/coprelcast')] }),
  info('noticias', '/noticias/informativos', 'Informativos', 'Informativo Coprel impresso e Informativo Coprel Rádio.', [
    { t: 'text', title: 'Informativo impresso', body: 'Publicado desde 1984, com tiragem de 10.200 exemplares, disponível nos locais de pagamento da fatura.' },
    { t: 'files', title: 'Últimas edições', items: [
      { label: 'Edição 204: abril, maio e junho de 2026', href: U('_uploads/c1456cb4-63aa-4bc8-8be3-bb714e199945.pdf'), meta: 'PDF' },
      { label: 'Edição 203: janeiro, fevereiro e março de 2026', href: U('_uploads/e9770043-8123-4751-80cb-20de9b0e917c.pdf'), meta: 'PDF' },
      { label: 'Edição 202: novembro e dezembro', href: U('_uploads/f840eb66-2d53-4cd3-a488-08bed85e62c9.pdf'), meta: 'PDF' },
      { label: 'Edição 201: setembro e outubro', href: U('_uploads/226a40e2-20f5-4c1c-a72f-753ca9ceb829.pdf'), meta: 'PDF' },
    ] },
    { t: 'text', title: 'Informativo Coprel Rádio', body: 'Programa em mais de 50 rádios da região, com avisos de desligamento, reuniões, entrevistas, spots e jingles.' },
    migrar('Lista de rádios parceiras e horários (hoje em imagem).'),
  ], { legacy: [L('/informativo-coprel'), L('/comunicacao/informativo-radio')] }),
]

/* =========================================================
   ATENDIMENTO E INSTITUCIONAL
   ========================================================= */

export const PRESENCIAL: string[][] = [
  ['Ibirubá', 'Sede Administrativa da Coprel', 'Av. Brasil, 2530, Bairro Hermany', '(54) 3199-5800'],
  ['Alto Alegre', 'STR', 'Rua Orester Pedrassini, 292, Centro', '(54) 3382-1170'],
  ['Boa Vista do Incra', 'STR', 'Rua Heraclides de Lima Gomes, s/n, Centro', '(55) 3613-1144'],
  ['Campos Borges', 'STR', 'Rua Goiás, 199, Centro', '(54) 3326-1018'],
  ['Espumoso', 'STR', 'Rua Dom Pedro I, 5, Centro', '(54) 3383-1282'],
  ['Jacuizinho', 'STR', 'Rua Dom Pedro, 5, Centro', '(55) 9 9601-9425'],
  ['Jari', 'STR', 'Av. Rio Branco, 336, Centro', '(54) 3272-9135'],
  ['Marau', 'STR', 'Rua Votorio Tessaro, 680, sala 02, Centro', '(54) 3342-1379'],
  ['Marau', 'Sindicato Rural', 'Rua Duque de Caxias, 26, Centro', '(54) 3342-1008'],
  ['Mato Castelhano', 'Farmácia do Flavio', 'Rua Silvino Manfroi, s/n, Centro', '(54) 3615-0136'],
  ['Muliterno', 'STR', 'Av. Santos Dumont, 380, Centro', '(54) 9 9944-9052'],
  ['Não-Me-Toque', 'STR', 'Rua Coronel Alberto Schimidt, 881, Centro', '(54) 3332-1304'],
  ['Nicolau Vergueiro', 'Lotérica Aliança', 'Av. 20 de Março, 836, sala 01, Centro', '(54) 9 9192-7787'],
  ['Passo Fundo', 'STR', 'Rua Comandante Kraemer, 12, Bairro Popular', '(54) 3313-2081'],
  ['Passo Fundo', 'Sindicato Rural', 'Av. Brasil Oeste, 1185, Centro', '(54) 3312-1222'],
  ['Pontão', 'STR', 'Rua José Antônio Lapido, 7308, Centro', '(54) 3616-3096'],
  ['Santa Cecília do Sul', 'Dalprá e Venâncio', 'Rua Maximiliano de Almeida, s/n, sala 02', '(54) 9 9200-5183'],
  ['Tio Hugo', 'Farmácia Giaretta', 'Rua Paraná, 1861, sala 1, Centro', '(54) 3338-9088'],
  ['Tunas', 'STR', 'Rua Francisco Santoni, 135, Centro', '(51) 3767-1072'],
  ['Vila Lângaro', 'STR', 'Rua Alfredo Bruno Segler, 59, Centro', '(54) 3616-0019'],
]

export const atendimento: Page[] = [
  info('atendimento', '/atendimento', 'Atendimento', 'Todos os canais da Coprel e quando usar cada um.', [
    { t: 'table', title: 'Qual canal usar', cols: ['Situação', 'Canal', 'Horário'], rows: [
      ['Falta de energia, fio caído, emergência', `${CONTATOS.emergencia} ou ${CONTATOS.gratuito}`, '24 horas'],
      ['2ª via, leitura, cadastro, pedidos de serviço', `WhatsApp ${CONTATOS.whatsapp} ou Discoprel online`, '24 horas'],
      ['Denúncias e Brique', `${CONTATOS.gratuito2}`, '24 horas'],
      ['Informações gerais', `Fale conosco ou ${CONTATOS.email}`, 'Dias úteis, horário comercial'],
      ['Atendimento presencial', 'Sede e sindicatos parceiros', 'Ver locais'],
      ['Reclamação não resolvida', 'Ouvidoria', '[horário]'],
    ] },
    { t: 'cards', items: [
      { title: 'Fale conosco', desc: 'Formulário de contato', href: '/atendimento/fale-conosco' },
      { title: 'Locais de atendimento', desc: 'Sede, sindicatos e correspondentes', href: '/atendimento/locais' },
      { title: 'Ouvidoria', desc: 'Quando o atendimento não resolveu', href: '/atendimento/ouvidoria' },
      { title: 'Dúvidas frequentes', desc: 'Respostas rápidas', href: '/atendimento/duvidas-frequentes' },
    ] },
  ], { kind: 'hub' }),
  info('atendimento', '/atendimento/fale-conosco', 'Fale conosco', 'Informações gerais, elogios, sugestões e pedidos. Respondemos em dias úteis, em horário comercial.', [
    { t: 'notice', tone: 'warn', text: 'Emergência? Ligue 116. Não envie dados sensíveis pelo formulário (LGPD).' },
    { t: 'form', form: 'fale-conosco' },
  ], { legacy: [L('/fale-conosco')] }),
  info('atendimento', '/atendimento/locais', 'Locais de atendimento', 'Sede da Coprel, sindicatos parceiros e correspondentes bancários para pagar a fatura.', [{ t: 'migrar' }], { legacy: [L('/contato/atendimento-presencial'), L('/contato/correspondentes-bancarios'), L('/contato/sindicatos-parceiros')], compliance: 'REN 1.000: endereço e horário do atendimento presencial e dos postos de arrecadação.' }),
  info('atendimento', '/atendimento/ouvidoria', 'Ouvidoria', 'Canal para quando o atendimento comum não resolveu a sua solicitação.', [
    { t: 'steps', title: 'Como funciona', items: [
      { title: 'Atendimento', desc: 'Registre a solicitação no Discoprel e guarde o protocolo.' },
      { title: 'Ouvidoria', desc: 'Sem solução? Procure a Ouvidoria com o número do protocolo.' },
      { title: 'ANEEL', desc: 'Se ainda não resolver, registre reclamação na ANEEL pelo 167.' },
    ] },
    { t: 'form', form: 'ouvidoria' },
  ], { isNew: true, compliance: 'A validar com o regulatório: obrigação de ouvidoria para permissionária.' }),
  info('atendimento', '/atendimento/duvidas-frequentes', 'Dúvidas frequentes', 'As perguntas mais comuns dos cooperantes, por assunto.', [
    { t: 'faq', title: 'Falta de energia e rede', items: [
      { q: 'O que fazer quando faltar energia?', a: 'Confira os disjuntores internos e da caixa de medição. Se não for na sua instalação, ligue para o Discoprel pelo 116.' },
      { q: 'Galhos estão encostando na rede. O que faço?', a: 'Avise o Discoprel. Uma equipe faz a vistoria e a poda.' },
      { q: 'Como trocar o disjuntor da caixa de medição?', a: 'Compre um disjuntor novo da mesma amperagem e peça a troca ao Discoprel. O disjuntor interno é responsabilidade do cooperante.' },
      { q: 'Como pedir a religação?', a: 'Quite os débitos e ligue para o Discoprel com a matrícula e os valores pagos.' },
    ] },
    { t: 'faq', title: 'Fatura e pagamento', items: [
      { q: 'Como é calculada a tarifa?', a: 'Soma os custos de geração, transmissão e distribuição, mais encargos, divididos pelo mercado da cooperativa. Podem incidir PIS, COFINS e ICMS.' },
      { q: 'Como tiro a 2ª via?', a: 'Pelo Discoprel online, pelo WhatsApp 0800 701 3196 ou pelo 116, com a matrícula.' },
      { q: 'Paguei em duplicidade. Recebo de volta?', a: 'Sim, o valor volta na conta seguinte à constatação.' },
      { q: 'Quando a conta é pela média?', a: 'Quando não é possível ler o medidor: usa-se a média dos 12 últimos meses.' },
      { q: 'Por que minha conta é mais cara que a do vizinho?', a: 'Potência e modelo dos aparelhos, hábitos de uso e número de moradores mudam o consumo.' },
    ] },
    { t: 'faq', title: 'Cadastro e ligação', items: [
      { q: 'Onde faço a transferência de titularidade?', a: 'Em um sindicato parceiro, com os documentos de quem transfere e de quem recebe.' },
      { q: 'Como mudo a data de vencimento?', a: 'Pelo Discoprel, com a matrícula. A troca pode ser feita uma vez por ano.' },
      { q: 'O que é o padrão de entrada?', a: 'O conjunto de caixa de medição, aterramento e condutores exigido para a ligação, conforme o RIC Coprel.' },
    ] },
  ], { legacy: [L('/duvidas-frequentes')] }),
]

export const institucional: Page[] = [
  info('institucional', '/trabalhe-conosco', 'Trabalhe conosco', 'Vagas abertas e cadastro de currículo na Coprel.', [
    { t: 'cta', title: 'Faça parte da Coprel', desc: 'O processo seletivo é feito na plataforma Senior.', actions: [
      { label: 'Ver vagas abertas', href: 'https://platform.senior.com.br/hcmrs/hcm/curriculo/?tenant=coprelcombr&tenantdomain=coprel.com.br#!/vacancies/list', kind: 'primary' },
      { label: 'Cadastrar currículo', href: 'https://platform.senior.com.br/hcmrs/hcm/curriculo/?tenant=coprelcombr&tenantdomain=coprel.com.br#!/login/register', kind: 'secondary' },
    ] },
  ], { legacy: ['platform.senior.com.br (2 links no menu Contato)'] }),
  info('institucional', '/fornecedores', 'Seja um fornecedor', 'Escolha o tipo de homologação que corresponde ao objetivo da sua empresa.', [
    { t: 'table', title: 'Tipos de homologação', cols: ['Tipo', 'Para quem', 'Contato'], rows: [
      ['Fornecedor geral', 'Revendas com estoque: material de escritório e limpeza, uniformes, EPIs e EPCs, ferramentas, telecom, instrumentação', 'Suprimentos: compras@coprel.com.br · (54) 93505-0791'],
      ['Materiais para distribuição', 'Fabricantes de materiais estratégicos: transformadores, postes, cabos, medidores, religadores, isoladores, cruzetas', 'Engenharia: homologacao@coprel.com.br · (54) 93505-1208'],
      ['Construção de redes elétricas', 'Empreiteiras com CNPJ regular, CREA e responsável técnico, equipe com NR-10 e NR-35', 'Engenharia de Obras: obras@coprel.com.br · (54) 93505-9075'],
    ] },
    { t: 'files', title: 'Manuais e cadastro', items: [
      { label: 'Manual de homologação de fornecedores', href: U('_uploads/Conteudo/Manual%20Homologa%C3%A7%C3%A3o%20de%20Fornecedor.pdf'), meta: 'PDF' },
      { label: 'Manual de homologação de materiais', href: U('_uploads/Conteudo/Manual%20Homologa%C3%A7%C3%A3o%20de%20Materiais(1).pdf'), meta: 'PDF' },
      { label: 'Cadastro: fornecedor geral', href: 'https://3s.coprel.com.br/homologacao?tipo=HFR', meta: 'Portal 3S' },
      { label: 'Cadastro: materiais para distribuição', href: 'https://3s.coprel.com.br/homologacao?tipo=MCH', meta: 'Portal 3S' },
      { label: 'Cadastro: construção de redes elétricas', href: 'https://3s.coprel.com.br/homologacao?tipo=HPS', meta: 'Portal 3S' },
      { label: 'Lista de fornecedores homologados', href: U('_uploads/2d524de2-baec-4d5a-b21b-c07069098457.pdf'), meta: 'PDF' },
    ] },
  ], { legacy: [L('/seja-um-fornecedor/homologacao-de-fornecedor-geral'), L('/seja-um-fornecedor/homologacao-de-fornecedores-e-materiais-para-distribuicao-de-energia'), L('/seja-um-fornecedor/homologacao-de-empresa-para-construcao-de-redes-eletricas')] }),
  info('institucional', '/privacidade', 'Política de privacidade', 'Como a Coprel trata dados pessoais, conforme a LGPD.', [
    { t: 'list', title: 'O que a política explica', items: ['Quem somos', 'O que é tratamento de dados pessoais', 'Como funciona o tratamento no site e os cookies', 'Como a Coprel trata os dados pessoais', 'Por quanto tempo os dados ficam guardados', 'Medidas de segurança', 'Seus direitos como titular'] },
    { t: 'table', title: 'Encarregado de Proteção de Dados (DPO)', cols: ['Item', 'Informação'], rows: [['Nome', '[Nome do encarregado]'], ['E-mail', 'privacidade@coprel.com.br'], ['Correspondência', 'Av. Brasil, 2530, Ibirubá (RS), CEP 98.200-000, aos cuidados do Encarregado']] },
    migrar('Texto integral da política vigente. Uma única URL (hoje existem duas).'),
  ], { legacy: [L('/politica-de-privacidade'), L('/institucional/a-coprel/politica-de-privacidade')], compliance: 'LGPD: identidade e contato do encarregado divulgados de forma clara.' }),
  info('institucional', '/acessibilidade', 'Acessibilidade', 'Compromisso da Coprel com um site que todas as pessoas consigam usar.', [
    { t: 'list', title: 'O que este site oferece', items: ['Navegação completa pelo teclado', 'Atalho "Pular para o conteúdo"', 'Tabelas em texto, sem imagens de tabela', 'Contraste mínimo de 4,5:1', 'Formulários com rótulos e mensagens claras'] },
    { t: 'text', title: 'Referências', body: 'Lei Brasileira de Inclusão (Lei 13.146/2015, art. 63) e ABNT NBR 17225:2025.' },
  ], { isNew: true, compliance: 'LBI art. 63: acessibilidade obrigatória em sites de empresas.' }),
]

/* =========================================================
   ESTRUTURA
   ========================================================= */

export const allPages: Page[] = [...servicos, ...tarifas, ...empresas, ...cooperativa, ...comunidade, ...noticiasPages, ...atendimento, ...institucional]

export const SECTIONS: { id: SectionId; label: string; path: string; desc: string }[] = [
  { id: 'servicos', label: 'Serviços', path: '/servicos', desc: 'Tudo o que o cooperante resolve no dia a dia' },
  { id: 'empresas', label: 'Nossas empresas', path: '/empresas', desc: 'Energia, Soluções e Telecom' },
  { id: 'cooperativa', label: 'A Cooperativa', path: '/cooperativa', desc: 'Quem somos e prestação de contas' },
  { id: 'comunidade', label: 'Comunidade', path: '/comunidade', desc: 'Programas e ações nos municípios' },
  { id: 'noticias', label: 'Notícias', path: '/noticias', desc: 'Notícias, Coprel TV e CoprelCast' },
]

export const SERVICE_GROUPS = ['Estou sem energia', 'Minha fatura', 'Vou me mudar', 'Meu cadastro', 'Projetos e geração', 'Segurança e rede']

export const EMPRESAS_RESUMO = [
  { nome: 'Coprel Energia', publico: 'Distribuição, geração e comercialização', desc: 'Energia que liga você ao futuro, desde 1968.', path: '/empresas/coprel-energia', logo: U('Assets/css/logotipia/logo-coprel-energia-padrao.svg'), cor: '#1B1464' },
  { nome: 'Comercialização', publico: 'Para empresas', desc: 'Migre para o mercado livre de energia com segurança.', path: '/empresas/comercializacao', cor: '#1B1464' },
  { nome: 'Coprel Soluções', publico: 'Indústrias e usinas', desc: 'Operação e manutenção de usinas, subestações e instalações.', path: '/empresas/solucoes', logo: U('Assets/css/logotipia/logo-coprel-solucoes.svg'), cor: '#1B1464' },
  { nome: 'Coprel Telecom', publico: 'Casa e empresa', desc: 'Internet fibra, TV, móvel e telefone na sua cidade.', path: '/empresas/telecom', logo: U('Assets/css/logotipia/logo-telecom.svg'), cor: '#00B5BD' },
]

export const TOP_TAREFAS = ['/servicos/segunda-via', '/servicos/falta-de-energia', '/servicos/informar-leitura', '/servicos/nova-ligacao', '/servicos/desligamentos-programados', '/servicos/atualizacao-cadastral']

export const BANNERS = [
  { src: U('_uploads/ad41b62d-4392-4dfb-9d47-cb6a27142664.jpeg'), alt: 'Registre a leitura de energia com uma foto pelo WhatsApp', href: CONTATOS.whatsappLink },
  { src: U('_uploads/c09fb205-dddb-49fa-9ca7-72256ba29ec8.jpeg'), alt: 'Natal Coprel', href: 'https://www.youtube.com/user/coprel' },
]

/** Foto padrão do banner de cada seção (arquivos do site atual) */
export const SECTION_BG: Record<SectionId, string> = {
  servicos: '',
  empresas: U('Assets/img/Paginas-Fixas/Energia/energia_geracao_01.webp'),
  cooperativa: U('Assets/img/Paginas-Fixas/Energia/energia_comercializacao_02.webp'),
  comunidade: U('_uploads/Conteudo/MAIS%20ENERGIA%201.png'),
  noticias: U('Assets/img/Paginas-Fixas/Energia/energia_comercializacao_01.webp'),
  atendimento: '',
  institucional: '',
}

/** Fotos específicas por página */
const HERO: Record<string, string> = {
  '/empresas/geracao/usinas': U('_uploads/Conteudo/pchtiohugook.png'),
  '/empresas/solucoes': U('_uploads/Conteudo/pchdreherok.png'),
  '/empresas/solucoes/operacao-e-manutencao-de-usinas': U('_uploads/Conteudo/pchforquilhaok.png'),
  '/empresas/solucoes/usinas-atendidas': U('_uploads/Conteudo/pchstoantoniook.png'),
  '/empresas/distribuicao/subestacoes': U('Assets/img/Paginas-Fixas/Energia/energia_distribuicao_01.webp'),
  '/comunidade/fundo-mais-energia': U('_uploads/Conteudo/MAIS%20ENERGIA%201.png'),
  '/cooperativa/mascotes': U('_uploads/Conteudo/V3-Coprelitos.png'),
  '/cooperativa/nossa-historia': U('_uploads/Conteudo/cghpinheirinhook.png'),
}
for (const p of allPages) {
  if (p.section === 'servicos' || p.section === 'atendimento' || p.section === 'institucional') p.hero = undefined
  else if (!p.hero) p.hero = HERO[p.path] ?? (SECTION_BG[p.section] || undefined)
}

/* Grupos de serviço pela situação do cooperante (padrão inspirado em boas práticas do setor) */
export const SERVICE_GROUPS_INFO: { name: string; icon: string; desc: string; paths: string[] }[] = [
  { name: 'Estou sem energia', icon: 'raio', desc: 'Falta de luz, desligamentos e religação', paths: ['/servicos/falta-de-energia', '/servicos/desligamentos-programados', '/servicos/religar-energia', '/servicos/troca-de-disjuntor', '/servicos/ressarcimento-de-danos'] },
  { name: 'Minha fatura', icon: 'fatura', desc: '2ª via, pagamento, tarifas e descontos', paths: ['/servicos/segunda-via', '/servicos/debito-automatico', '/servicos/entenda-sua-conta', '/servicos/tarifas', '/servicos/tarifas/bandeiras', '/servicos/tarifas/tarifa-social', '/servicos/simulador-de-consumo'] },
  { name: 'Vou me mudar', icon: 'troca', desc: 'Ligação nova, troca de titular e desligamento', paths: ['/servicos/nova-ligacao', '/servicos/transferencia-de-titularidade', '/servicos/desligar-energia'] },
  { name: 'Meu cadastro', icon: 'pessoa', desc: 'Dados, leitura, código da UC e direitos', paths: ['/servicos/atualizacao-cadastral', '/servicos/informar-leitura', '/servicos/novo-codigo-uc', '/servicos/direitos-e-deveres'] },
  { name: 'Projetos e geração', icon: 'sol', desc: 'Geração distribuída, projetos e normas', paths: ['/servicos/geracao-distribuida', '/servicos/projetos-particulares', '/servicos/normas-tecnicas', '/servicos/sistema-de-medicao'] },
  { name: 'Segurança e rede', icon: 'escudo', desc: 'Iluminação pública, podas e denúncias', paths: ['/servicos/iluminacao-publica', '/servicos/poda-de-arvores', '/servicos/denuncia-de-irregularidade'] },
]
for (const g of SERVICE_GROUPS_INFO) for (const path of g.paths) { const pg = allPages.find((p) => p.path === path); if (pg) pg.group = g.name }

/* Para sua empresa */
export const EMPRESA_ATALHOS = [
  { title: 'Mercado livre de energia', desc: 'Reduza custos com a Coprel Comercialização', href: '/empresas/comercializacao', icon: 'tarifa' },
  { title: 'Sistema de medição (Grupo A)', desc: 'Acompanhe geração e consumo', href: '/servicos/sistema-de-medicao', icon: 'grafico' },
  { title: 'O&M de usinas e subestações', desc: 'Coprel Soluções 24/7', href: '/empresas/solucoes', icon: 'chave' },
  { title: 'Geração distribuída', desc: 'Conecte sua usina solar', href: '/servicos/geracao-distribuida', icon: 'sol' },
  { title: 'Projetos e normas técnicas', desc: 'RIC, editais e área do RT', href: '/servicos/normas-tecnicas', icon: 'projeto' },
  { title: 'Seja um fornecedor', desc: 'Homologação de empresas e materiais', href: '/fornecedores', icon: 'doc' },
  { title: 'Internet para empresas', desc: 'Coprel Telecom', href: '/empresas/telecom', icon: 'grafico' },
]

export const MARCAS = [
  { nome: 'Coprel', href: '/' },
  { nome: 'Coprel Energia', href: '/empresas/coprel-energia' },
  { nome: 'Coprel Soluções', href: '/empresas/solucoes' },
  { nome: 'Coprel Telecom', href: 'https://www.copreltelecom.com.br' },
]

export const findPage = (path: string) => allPages.find((p) => p.path === path)
