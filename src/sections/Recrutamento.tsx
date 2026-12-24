import { useEffect, useRef, useState, type FormEvent } from 'react'
import { cla } from '../data/clan'

const vazio = { nick: '', discord: '', idade: '', horas: '', funcao: '', mensagem: '' }
type Dados = typeof vazio
type Campo = keyof Dados
type Erros = Partial<Record<Campo, string>>

const URL_ENVIO = import.meta.env.VITE_INSCRICAO_URL as string | undefined
const RASCUNHO = 'darkside:inscricao'
const FUNCOES = ['Assalto', 'Sniper', 'Batedor', 'Médico', 'Construtor de base', 'Motorista']

const lerRascunho = (): Dados => {
  try {
    return { ...vazio, ...JSON.parse(localStorage.getItem(RASCUNHO) ?? '{}') }
  } catch {
    return vazio
  }
}

function validar(d: Dados): Erros {
  const e: Erros = {}
  if (d.nick.trim().length < 2) e.nick = 'Escreva o nick que você usa no jogo.'
  if (!/^@?[\w.]{2,32}$/.test(d.discord.trim())) e.discord = 'Use seu nome de usuário do Discord, como fulano.dz.'
  if (!d.idade) e.idade = 'Informe sua idade.'
  else if (Number(d.idade) < 18) e.idade = 'A idade mínima é 18 anos.'
  else if (Number(d.idade) > 99) e.idade = 'Confira a idade.'
  if (d.horas === '' || Number(d.horas) < 0) e.horas = 'Informe suas horas de jogo na Steam.'
  else if (Number(d.horas) < 200) e.horas = 'O mínimo são 200 horas.'
  if (!d.funcao) e.funcao = 'Escolha uma função.'
  return e
}

const resumo = (d: Dados) =>
  [
    `Inscrição para o clã ${cla.nome}`,
    `Nick: ${d.nick}`,
    `Discord: ${d.discord}`,
    `Idade: ${d.idade}`,
    `Horas de DayZ: ${d.horas}`,
    `Função: ${d.funcao}`,
    d.mensagem && `Sobre mim: ${d.mensagem}`,
  ].filter(Boolean).join('\n')

export default function Recrutamento() {
  const [dados, setDados] = useState<Dados>(lerRascunho)
  const [erros, setErros] = useState<Erros>({})
  const [estado, setEstado] = useState<'editando' | 'enviando' | 'enviado' | 'pronto' | 'falhou'>('editando')
  const [copia, setCopia] = useState('')
  const form = useRef<HTMLFormElement>(null)
  const aviso = useRef<HTMLDivElement>(null)

  useEffect(() => {
    try { localStorage.setItem(RASCUNHO, JSON.stringify(dados)) } catch { /* sem armazenamento */ }
  }, [dados])

  useEffect(() => {
    if (estado === 'enviado' || estado === 'pronto') aviso.current?.focus()
  }, [estado])

  const mudar = (campo: Campo, valor: string) => {
    setDados((d) => ({ ...d, [campo]: valor }))
    setErros((e) => ({ ...e, [campo]: undefined }))
  }

  const props = (campo: Campo) => ({
    id: campo,
    name: campo,
    value: dados[campo],
    onChange: (e: { target: { value: string } }) => mudar(campo, e.target.value),
    'aria-invalid': !!erros[campo],
    'aria-describedby': erros[campo] ? `${campo}-erro` : undefined,
  })
  const erro = (campo: Campo) =>
    erros[campo] && <span className="erro" id={`${campo}-erro`}>{erros[campo]}</span>

  async function enviar(ev: FormEvent) {
    ev.preventDefault()
    const e = validar(dados)
    setErros(e)
    const primeiro = Object.keys(e)[0]
    if (primeiro) {
      form.current?.querySelector<HTMLElement>(`#${primeiro}`)?.focus()
      return
    }
    // Sem endereço configurado, nada é enviado: a pessoa copia o texto e manda no Discord.
    if (!URL_ENVIO) return setEstado('pronto')
    setEstado('enviando')
    try {
      const r = await fetch(URL_ENVIO, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(dados),
      })
      if (!r.ok) throw new Error(String(r.status))
      setDados(vazio)
      setEstado('enviado')
    } catch {
      setEstado('falhou')
    }
  }

  async function copiar() {
    try {
      await navigator.clipboard.writeText(resumo(dados))
      setCopia('Inscrição copiada.')
    } catch {
      setCopia('Não deu para copiar. Selecione o texto acima.')
    }
  }

  return (
    <section className="recrutamento" id="recrutamento">
      <div className="conteudo recruta">
        <div>
          <h2>Entre para o lado escuro</h2>
          <p>Antes de se inscrever, veja se você atende a tudo:</p>
          <ul className="requisitos">
            {cla.requisitos.map((r) => <li key={r}>{r}</li>)}
          </ul>
        </div>

        {estado === 'enviado' || estado === 'pronto' ? (
          <div className="painel" ref={aviso} tabIndex={-1} role="status">
            {estado === 'enviado' ? (
              <>
                <h3>Inscrição enviada</h3>
                <p>Um recrutador vai chamar você no Discord para marcar a primeira saída.</p>
              </>
            ) : (
              <>
                <h3>Falta um passo</h3>
                <p>Copie sua inscrição e mande para um recrutador no Discord do clã.</p>
                <pre>{resumo(dados)}</pre>
                <div className="acoes">
                  <button className="botao" type="button" onClick={copiar}>Copiar inscrição</button>
                  <button className="botao vazado" type="button" onClick={() => { setCopia(''); setEstado('editando') }}>Editar</button>
                </div>
                <p aria-live="polite">{copia}</p>
              </>
            )}
          </div>
        ) : (
          <form className="painel" ref={form} onSubmit={enviar} noValidate>
            <label htmlFor="nick">Nick no jogo<input {...props('nick')} autoComplete="nickname" />{erro('nick')}</label>
            <label htmlFor="discord">Usuário do Discord<input {...props('discord')} autoComplete="off" />{erro('discord')}</label>
            <label htmlFor="idade">Idade<input {...props('idade')} type="number" inputMode="numeric" min={18} max={99} />{erro('idade')}</label>
            <label htmlFor="horas">Horas de DayZ<input {...props('horas')} type="number" inputMode="numeric" min={0} />{erro('horas')}</label>
            <label className="inteiro" htmlFor="funcao">Função preferida
              <select {...props('funcao')}>
                <option value="">Escolha uma função</option>
                {FUNCOES.map((f) => <option key={f}>{f}</option>)}
              </select>
              {erro('funcao')}
            </label>
            <label className="inteiro" htmlFor="mensagem">Conte como você joga (opcional)<textarea {...props('mensagem')} rows={4} maxLength={600} /></label>
            <div className="inteiro">
              <button className="botao" disabled={estado === 'enviando'}>{estado === 'enviando' ? 'Enviando' : 'Enviar inscrição'}</button>
              {estado === 'falhou' && <p className="erro" role="alert">A inscrição não foi enviada. Confira sua conexão e tente de novo.</p>}
            </div>
          </form>
        )}
      </div>
    </section>
  )
}
