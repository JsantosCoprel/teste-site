export type Action = { label: string; href: string; kind?: 'primary' | 'secondary' }

export type Block =
  | { t: 'text'; title?: string; body: string }
  | { t: 'list'; title: string; items: string[] }
  | { t: 'steps'; title: string; items: { title: string; desc: string }[] }
  | { t: 'cta'; title: string; desc: string; actions: Action[] }
  | { t: 'form'; form: FormId }
  | { t: 'table'; title: string; cols: string[]; rows: string[][]; note?: string }
  | { t: 'cards'; title?: string; items: { title: string; desc: string; href: string }[] }
  | { t: 'notice'; tone: 'info' | 'warn' | 'ok'; text: string }
  | { t: 'migrar'; text?: string }

export type FormId =
  | 'nova-ligacao-pf'
  | 'nova-ligacao-pj'
  | 'geracao-distribuida'
  | 'solucoes'
  | 'fale-conosco'
  | 'ouvidoria'
  | 'patrocinio'
  | 'fornecedor'
  | 'denuncia'
  | 'leitura'

export type SectionId = 'servicos' | 'empresas' | 'cooperativa' | 'comunidade' | 'noticias' | 'atendimento' | 'institucional'

export type Page = {
  path: string
  title: string
  section: SectionId
  group?: string
  summary: string
  kind: 'service' | 'info' | 'hub'
  icon?: string
  legacy?: string[]
  isNew?: boolean
  compliance?: string
  blocks: Block[]
}
