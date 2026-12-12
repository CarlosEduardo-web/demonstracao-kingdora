import { useState, type ChangeEvent, type FormEvent } from 'react'
import { Link } from 'react-router'
import { Botao, BotaoLink } from '@/componentes/ui/Botao'
import { AreaTexto, CaixaSelecao, CampoTexto } from '@/componentes/ui/Campo'
import { Icone } from '@/componentes/ui/Icone'
import type { Conteudo } from '@/config/tipos'
import { cn } from '@/lib/cn'
import { formatarTelefone, telefoneValido } from '@/lib/telefone'
import { whatsappAtivo } from '@/lib/whatsapp'
import { enviarLead } from '@/servicos/leads'

type Configuracao = Conteudo['contato']['formulario']
type Campo = 'nome' | 'email' | 'telefone' | 'mensagem' | 'consentimento'
type Erros = Partial<Record<Campo, string>>
type Estado =
  | { tipo: 'parado' }
  | { tipo: 'enviando' }
  | { tipo: 'sucesso' }
  | { tipo: 'aviso' | 'erro'; mensagem: string }

const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/** Formulário de conversão: valida, protege contra robôs e grava no Supabase. */
export function FormularioLead({ configuracao }: { configuracao: Configuracao }) {
  const [erros, setErros] = useState<Erros>({})
  const [estado, setEstado] = useState<Estado>({ tipo: 'parado' })
  const [telefone, setTelefone] = useState('')

  async function aoEnviar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault()
    const formulario = evento.currentTarget
    const campos = new FormData(formulario)
    const texto = (nome: string) => String(campos.get(nome) ?? '').trim()

    // Campo invisível para pessoas: se vier preenchido, é robô. Finge sucesso e descarta.
    if (texto('site')) {
      setEstado({ tipo: 'sucesso' })
      return
    }

    const dados = {
      nome: texto('nome'),
      email: texto('email'),
      telefone: texto('telefone'),
      mensagem: texto('mensagem'),
    }

    const novosErros: Erros = {}
    if (dados.nome.length < 2) novosErros.nome = 'Informe seu nome.'
    if (!emailValido.test(dados.email)) novosErros.email = 'Informe um e-mail válido, como nome@empresa.com.'
    if (configuracao.telefone === 'obrigatorio' && !telefoneValido(dados.telefone)) {
      novosErros.telefone = 'Informe um telefone com DDD, como (11) 91234-5678.'
    } else if (configuracao.telefone === 'opcional' && dados.telefone && !telefoneValido(dados.telefone)) {
      novosErros.telefone = 'Confira o telefone: use DDD e número.'
    }
    if (configuracao.mensagem === 'obrigatorio' && dados.mensagem.length < 5) {
      novosErros.mensagem = 'Escreva uma mensagem.'
    }
    if (!campos.get('consentimento')) novosErros.consentimento = 'É preciso concordar para enviarmos o retorno.'

    setErros(novosErros)
    const primeiroInvalido = Object.keys(novosErros)[0]
    if (primeiroInvalido) {
      formulario.querySelector<HTMLElement>(`[name="${primeiroInvalido}"]`)?.focus()
      return
    }

    setEstado({ tipo: 'enviando' })
    const resultado = await enviarLead({
      nome: dados.nome,
      email: dados.email,
      telefone: configuracao.telefone === 'oculto' ? undefined : dados.telefone,
      mensagem: configuracao.mensagem === 'oculto' ? undefined : dados.mensagem,
    })

    if (resultado.ok) {
      setEstado({ tipo: 'sucesso' })
      formulario.reset()
      setTelefone('')
    } else {
      setEstado({ tipo: resultado.motivo === 'nao-configurado' ? 'aviso' : 'erro', mensagem: resultado.mensagem })
    }
  }

  const enviando = estado.tipo === 'enviando'
  const mostrarWhatsApp = whatsappAtivo && estado.tipo !== 'parado' && estado.tipo !== 'enviando'

  return (
    <form onSubmit={aoEnviar} noValidate className="space-y-5">
      <CampoTexto rotulo="Nome" name="nome" autoComplete="name" required erro={erros.nome} />
      <CampoTexto
        rotulo="E-mail"
        name="email"
        type="email"
        inputMode="email"
        autoComplete="email"
        required
        erro={erros.email}
      />
      {configuracao.telefone !== 'oculto' && (
        <CampoTexto
          rotulo="Telefone ou WhatsApp"
          name="telefone"
          type="tel"
          inputMode="tel"
          autoComplete="tel-national"
          placeholder="(00) 00000-0000"
          required={configuracao.telefone === 'obrigatorio'}
          value={telefone}
          onChange={(e: ChangeEvent<HTMLInputElement>) => setTelefone(formatarTelefone(e.target.value))}
          erro={erros.telefone}
        />
      )}
      {configuracao.mensagem !== 'oculto' && (
        <AreaTexto
          rotulo="Mensagem"
          name="mensagem"
          required={configuracao.mensagem === 'obrigatorio'}
          erro={erros.mensagem}
        />
      )}

      {/* Armadilha anti-spam: invisível para pessoas e leitores de tela */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="campo-site">Não preencha este campo</label>
        <input id="campo-site" type="text" name="site" tabIndex={-1} autoComplete="off" />
      </div>

      <CaixaSelecao name="consentimento" erro={erros.consentimento}>
        {configuracao.textoConsentimento}{' '}
        <Link to="/privacidade" className="font-medium text-primaria-700 underline underline-offset-4 dark:text-primaria-300">
          Ler a política de privacidade
        </Link>
        .
      </CaixaSelecao>

      <Botao type="submit" tamanho="lg" disabled={enviando} className="w-full">
        {enviando ? 'Enviando…' : configuracao.textoBotao}
      </Botao>

      {/* Região anunciada por leitores de tela */}
      <output aria-live="polite" className="block">
        {estado.tipo === 'sucesso' && (
          <span className="block rounded-marca bg-green-50 p-4 text-sm font-medium text-green-800 dark:bg-green-950/50 dark:text-green-200">
            {configuracao.mensagemSucesso}
          </span>
        )}
        {(estado.tipo === 'aviso' || estado.tipo === 'erro') && (
          <span
            className={cn(
              'block rounded-marca p-4 text-sm font-medium',
              estado.tipo === 'aviso'
                ? 'bg-amber-50 text-amber-900 dark:bg-amber-950/50 dark:text-amber-200'
                : 'bg-red-50 text-red-800 dark:bg-red-950/50 dark:text-red-200',
            )}
          >
            {estado.mensagem}
          </span>
        )}
      </output>

      {mostrarWhatsApp && (
        <BotaoLink href="whatsapp" variante="whatsapp" className="w-full">
          <Icone nome="whatsapp" className="size-5" />
          {estado.tipo === 'sucesso' ? 'Quer agilizar? Fale no WhatsApp' : 'Fale com a gente no WhatsApp'}
        </BotaoLink>
      )}
    </form>
  )
}
