import { useId, useState } from 'react'
import { Link } from 'react-router-dom'
import type { FormId } from '../data/types'

type F = { label: string; type?: 'text' | 'email' | 'tel' | 'select' | 'textarea' | 'file' | 'date' | 'number'; options?: string[]; hint?: string; required?: boolean; full?: boolean }

const pessoa: F[] = [
  { label: 'Nome completo', required: true },
  { label: 'CPF', required: true },
  { label: 'Telefone (WhatsApp)', type: 'tel', required: true },
  { label: 'E-mail', type: 'email' },
]
const empresa: F[] = [
  { label: 'Razão social', required: true },
  { label: 'CNPJ', required: true },
  { label: 'Responsável', required: true },
  { label: 'Telefone (WhatsApp)', type: 'tel', required: true },
  { label: 'E-mail', type: 'email', required: true },
]
const imovel: F[] = [
  { label: 'Cidade', type: 'select', options: ['Selecione', 'Ibirubá', 'Cruz Alta', 'Tupanciretã', '[demais cidades atendidas]'], required: true },
  { label: 'Endereço ou localidade', required: true },
  { label: 'Coordenadas GPS (opcional)', hint: 'Ajuda no meio rural' },
  { label: 'Finalidade', type: 'select', options: ['Residencial', 'Rural', 'Comercial', 'Industrial'], required: true },
]

const FORMS: Record<FormId, { title: string; desc: string; fields: F[]; submit: string; variants?: { id: string; label: string; fields: F[] }[] }> = {
  'nova-ligacao-pf': {
    title: 'Solicitar nova ligação', desc: 'Envie o pedido e os documentos. Você recebe o protocolo por WhatsApp e e-mail.', submit: 'Enviar solicitação', fields: [],
    variants: [
      { id: 'pf', label: 'Pessoa física', fields: [...pessoa, ...imovel, { label: 'Documentos (RG/CPF, comprovante do imóvel)', type: 'file', full: true }] },
      { id: 'pj', label: 'Pessoa jurídica', fields: [...empresa, ...imovel, { label: 'Documentos (contrato social, comprovante do imóvel)', type: 'file', full: true }] },
    ],
  },
  'nova-ligacao-pj': { title: 'Solicitar nova ligação (PJ)', desc: '', submit: 'Enviar solicitação', fields: [...empresa, ...imovel] },
  'geracao-distribuida': {
    title: 'Solicitar conexão de micro ou minigeração', desc: 'Envie os formulários padronizados da ANEEL preenchidos. Não pedimos documentos além dos indicados neles.', submit: 'Enviar solicitação',
    fields: [
      { label: 'Código da UC', required: true },
      { label: 'Titular (nome ou razão social)', required: true },
      { label: 'Responsável técnico', required: true },
      { label: 'Registro profissional do RT (CREA/CFT)', required: true },
      { label: 'Fonte', type: 'select', options: ['Solar fotovoltaica', 'Hídrica', 'Eólica', 'Biomassa', 'Outra'], required: true },
      { label: 'Potência instalada (kW)', type: 'number', required: true, hint: 'Micro: até 75 kW · Mini: acima de 75 kW até 5 MW' },
      { label: 'Formulário ANEEL de solicitação de orçamento de conexão', type: 'file', required: true, full: true },
      { label: 'Formulário ANEEL com as informações da geração', type: 'file', required: true, full: true },
    ],
  },
  solucoes: {
    title: 'Contrate a Coprel Soluções', desc: 'Conte o que você precisa e um especialista retorna.', submit: 'Enviar mensagem',
    fields: [{ label: 'Nome', required: true }, { label: 'Cidade', required: true }, { label: 'Telefone', type: 'tel', required: true }, { label: 'E-mail', type: 'email', required: true }, { label: 'Interesse', type: 'select', options: ['O&M de usinas', 'Instalações industriais'], required: true }, { label: 'Área', required: true }, { label: 'Mensagem', type: 'textarea', required: true, full: true }],
  },
  'fale-conosco': {
    title: 'Envie sua mensagem', desc: 'A Coprel pode confirmar sua identidade antes de responder.', submit: 'Enviar mensagem',
    fields: [
      { label: 'Nome', required: true }, { label: 'Número da matrícula' }, { label: 'E-mail', type: 'email', required: true }, { label: 'Telefone', type: 'tel', required: true },
      { label: 'Cidade', required: true }, { label: 'Endereço', required: true },
      { label: 'Motivo do contato', type: 'select', required: true, options: ['Selecione', 'Elogio', 'Financeiro', 'Fornecedores (cadastro)', 'Fornecedores (ofertas de compra e venda)', 'Imprensa e Marketing', 'Informação', 'Reclamação', 'Solicitação ou pedido de serviço', 'Solicitações relacionadas aos meus dados pessoais', 'Sugestão'] },
      { label: 'Assunto', required: true }, { label: 'Mensagem', type: 'textarea', required: true, full: true },
    ],
  },
  comercializacao: {
    title: 'Fale com a Coprel Comercialização', desc: 'Conte sobre a sua empresa e receba uma análise para migrar ao mercado livre.', submit: 'Quero uma análise',
    fields: [{ label: 'Nome', required: true }, { label: 'Empresa', required: true }, { label: 'Cidade', required: true }, { label: 'Telefone', type: 'tel', required: true }, { label: 'E-mail', type: 'email', required: true }, { label: 'Valor médio mensal da fatura (R$)', type: 'number' }],
  },
  historias: {
    title: 'Conte a sua história com a Coprel', desc: 'Relatos, fotos e documentos ajudam a preservar a memória da cooperativa.', submit: 'Enviar história',
    fields: [{ label: 'Nome', required: true }, { label: 'Cidade', required: true }, { label: 'Telefone ou e-mail', required: true }, { label: 'Sua história', type: 'textarea', required: true, full: true }, { label: 'Fotos ou documentos (opcional)', type: 'file', full: true }],
  },
  ouvidoria: {
    title: 'Registrar na Ouvidoria', desc: 'Informe o protocolo do atendimento anterior.', submit: 'Registrar',
    fields: [...pessoa, { label: 'Protocolo do atendimento anterior', required: true }, { label: 'Tipo', type: 'select', options: ['Reclamação', 'Denúncia', 'Sugestão', 'Elogio'], required: true }, { label: 'Relato', type: 'textarea', required: true, full: true }],
  },
  patrocinio: {
    title: 'Enviar proposta de patrocínio', desc: 'Propostas analisadas pela Comunicação.', submit: 'Enviar proposta',
    fields: [{ label: 'Entidade ou organizador', required: true }, { label: 'CNPJ (se houver)' }, { label: 'Responsável', required: true }, { label: 'Telefone', type: 'tel', required: true }, { label: 'Nome do evento ou projeto', required: true }, { label: 'Data', type: 'date' }, { label: 'Cidade', required: true }, { label: 'Proposta (PDF)', type: 'file', full: true }],
  },
  fornecedor: {
    title: 'Solicitar homologação', desc: 'Escolha o tipo de homologação.', submit: 'Enviar',
    fields: [...empresa, { label: 'Tipo de homologação', type: 'select', options: ['Fornecedor geral', 'Materiais para distribuição de energia', 'Construção de redes elétricas'], required: true }, { label: 'Documentos', type: 'file', full: true }],
  },
  denuncia: {
    title: 'Fazer denúncia', desc: 'A identificação é opcional.', submit: 'Enviar denúncia',
    fields: [{ label: 'Cidade', required: true }, { label: 'Endereço ou ponto de referência', required: true }, { label: 'O que está acontecendo', type: 'textarea', required: true, full: true }, { label: 'Foto (opcional)', type: 'file' }],
  },
  leitura: {
    title: 'Registrar leitura', desc: 'Envie apenas os dados necessários. Não envie dados sensíveis (LGPD).', submit: 'Enviar leitura',
    fields: [{ label: 'CPF, matrícula ou número do medidor', required: true }, { label: 'Tipo de unidade', type: 'select', options: ['Residência', 'Galpão', 'Oficina', 'Tambo de leite', 'Outro'], required: true }, { label: 'Leitura do medidor', type: 'number', required: true }, { label: 'Foto do medidor (opcional)', type: 'file' }],
  },
}

/** Preenchimento automático e teclado certo no celular */
function hints(f: F): Record<string, string> {
  const l = f.label.toLowerCase()
  if (f.type === 'email') return { autoComplete: 'email', inputMode: 'email' }
  if (f.type === 'tel') return { autoComplete: 'tel', inputMode: 'tel' }
  if (f.type === 'number') return { inputMode: 'decimal' }
  if (/^nome/.test(l)) return { autoComplete: 'name', autoCapitalize: 'words' }
  if (/^cidade|munic/.test(l)) return { autoComplete: 'address-level2' }
  if (/endere/.test(l)) return { autoComplete: 'street-address' }
  if (/cep/.test(l)) return { autoComplete: 'postal-code', inputMode: 'numeric' }
  if (/cpf|cnpj|matr[ií]cula|c[oó]digo|unidade consumidora|leitura/.test(l)) return { inputMode: 'numeric' }
  return {}
}

function Field({ f }: { f: F }) {
  const id = useId()
  const req = f.required ? <span aria-hidden="true" style={{ color: 'var(--red)' }}> *</span> : null
  const common = { id, name: f.label, required: f.required, 'aria-describedby': f.hint ? id + '-h' : undefined, ...hints(f) }
  return (
    <div className="field" style={f.full ? { gridColumn: '1 / -1' } : undefined}>
      <label htmlFor={id}>{f.label}{req}</label>
      {f.type === 'select' ? <select {...common}>{f.options!.map((o) => <option key={o}>{o}</option>)}</select>
        : f.type === 'textarea' ? <textarea {...common} />
        : <input {...common} type={f.type ?? 'text'} />}
      {f.hint && <span className="hint" id={id + '-h'}>{f.hint}</span>}
    </div>
  )
}

export function Form({ id }: { id: FormId }) {
  const def = FORMS[id]
  const [variant, setVariant] = useState(def.variants?.[0].id)
  const [sent, setSent] = useState(false)
  const fields = def.variants ? def.variants.find((v) => v.id === variant)!.fields : def.fields
  if (sent) return <div className="ok-msg" role="status"><strong>Protótipo:</strong> no site real, aqui aparece o número do protocolo e o envio vai para o Discoprel ou para o CRM (Atendare).</div>
  return (
    <form className="form" id="form" onSubmit={(e) => { e.preventDefault(); setSent(true) }} aria-labelledby={`t-${id}`}>
      <div>
        <h2 id={`t-${id}`} style={{ fontSize: 22 }}>{def.title}</h2>
        {def.desc && <p style={{ color: 'var(--muted)', marginTop: 6 }}>{def.desc}</p>}
      </div>
      {def.variants && (
        <div className="seg" role="group" aria-label="Tipo de solicitante">
          {def.variants.map((v) => <button type="button" key={v.id} aria-pressed={variant === v.id} onClick={() => setVariant(v.id)}>{v.label}</button>)}
        </div>
      )}
      <div className="fgrid">{fields.map((f) => <Field key={variant + f.label} f={f} />)}</div>
      <label className="check"><input type="checkbox" required /> <span>Li e concordo com a <Link to="/privacidade">Política de Privacidade</Link>. Meus dados serão usados apenas para atender esta solicitação.</span></label>
      <div><button className="btn btn-primary" type="submit">{def.submit}</button></div>
    </form>
  )
}
