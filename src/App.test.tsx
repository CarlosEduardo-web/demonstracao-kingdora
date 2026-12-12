import { render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { afterEach, describe, expect, it, vi } from 'vitest'
import App from './App'
import { conteudo } from './config/conteudo'

// Supabase falso: os testes nunca gravam no banco real, mesmo com .env.local preenchido.
const mocks = vi.hoisted(() => {
  const insert = vi.fn(async () => ({ error: null }))
  return { insert, cliente: null as null | { from: (tabela: string) => { insert: typeof insert } } }
})
vi.mock('@/lib/supabase', () => ({
  get supabase() {
    return mocks.cliente
  },
  get supabaseConfigurado() {
    return mocks.cliente !== null
  },
}))

afterEach(() => {
  mocks.cliente = null
  mocks.insert.mockClear()
  sessionStorage.clear()
})

function renderizar(rota = '/') {
  return render(
    <MemoryRouter initialEntries={[rota]}>
      <App />
    </MemoryRouter>,
  )
}

async function preencherFormulario(usuario: ReturnType<typeof userEvent.setup>) {
  await usuario.type(screen.getByRole('textbox', { name: /^Nome/ }), 'Maria Silva')
  await usuario.type(screen.getByRole('textbox', { name: /^E-mail/ }), 'maria@exemplo.com')
  await usuario.type(screen.getByRole('textbox', { name: /^Telefone/ }), '11912345678')
  await usuario.click(screen.getByRole('checkbox'))
}

describe('Landing page', () => {
  it('monta o hero e todas as seções configuradas, na ordem', () => {
    renderizar('/')

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(conteudo.hero.titulo)
    const titulos = screen.getAllByRole('heading', { level: 2 }).map((h) => h.textContent)
    const esperados = [
      conteudo.beneficios.titulo,
      conteudo.servicos.titulo,
      conteudo.sobre.titulo,
      conteudo.depoimentos.titulo,
      conteudo.chamada.titulo,
      conteudo.faq.titulo,
      conteudo.contato.titulo,
    ]
    expect(titulos.slice(0, esperados.length)).toEqual(esperados)
    expect(screen.getByRole('link', { name: 'Pular para o conteúdo' })).toHaveAttribute('href', '#conteudo')
  })

  it('usa os links do cabeçalho definidos na configuração', () => {
    renderizar('/')
    const navegacao = screen.getByRole('navigation', { name: 'Principal' })
    const textos = within(navegacao).getAllByRole('link').map((link) => link.textContent)
    expect(textos).toEqual(conteudo.cabecalho.links.map((link) => link.texto))
    // Usa o primeiro link da configuração (o teste vale para qualquer cliente)
    const primeiro = conteudo.cabecalho.links[0]!
    expect(within(navegacao).getByRole('link', { name: primeiro.texto })).toHaveAttribute('href', `/${primeiro.href}`)
  })

  it('gera os links de WhatsApp com número e mensagem', () => {
    renderizar('/')
    const flutuante = screen.getByRole('link', { name: 'Conversar no WhatsApp (abre em nova aba)' })
    const esperado = `https://wa.me/${conteudo.whatsapp.numero}?text=${encodeURIComponent(conteudo.whatsapp.mensagemPadrao)}`
    expect(flutuante).toHaveAttribute('href', esperado)
    expect(flutuante).toHaveAttribute('rel', 'noopener noreferrer')

    const servico = conteudo.servicos.itens[0]!
    const botaoServico = screen.getByRole('link', { name: new RegExp(`^${servico.textoBotao}`) })
    expect(botaoServico.getAttribute('href')).toContain(encodeURIComponent(`Tenho interesse em: ${servico.titulo}`))
  })

  it('abre e fecha as perguntas frequentes', async () => {
    const usuario = userEvent.setup()
    renderizar('/')
    const pergunta = conteudo.faq.itens[0]!
    const botao = screen.getByRole('button', { name: pergunta.pergunta })

    expect(botao).toHaveAttribute('aria-expanded', 'false')
    expect(screen.queryByText(pergunta.resposta)).not.toBeInTheDocument()

    await usuario.click(botao)
    expect(botao).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByRole('region', { name: pergunta.pergunta })).toHaveTextContent(pergunta.resposta)
  })

  it('abre o menu do celular e fecha com Esc', async () => {
    const usuario = userEvent.setup()
    renderizar('/')
    const botao = screen.getByRole('button', { name: 'Abrir menu' })

    await usuario.click(botao)
    expect(botao).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByRole('navigation', { name: 'Menu do celular' })).toBeInTheDocument()

    await usuario.keyboard('{Escape}')
    expect(botao).toHaveAttribute('aria-expanded', 'false')
    expect(botao).toHaveFocus()
  })

  it('valida o formulário e foca o primeiro erro', async () => {
    const usuario = userEvent.setup()
    renderizar('/')

    await usuario.click(screen.getByRole('button', { name: conteudo.contato.formulario.textoBotao }))

    const nome = screen.getByRole('textbox', { name: /^Nome/ })
    expect(nome).toHaveAttribute('aria-invalid', 'true')
    expect(nome).toHaveAccessibleDescription('Informe seu nome.')
    expect(nome).toHaveFocus()
    expect(screen.getByRole('textbox', { name: /^Telefone/ })).toHaveAttribute('aria-invalid', 'true')
    expect(screen.getByRole('checkbox')).toHaveAccessibleDescription('É preciso concordar para enviarmos o retorno.')
    expect(mocks.insert).not.toHaveBeenCalled()
  })

  it('formata o telefone enquanto digita', async () => {
    const usuario = userEvent.setup()
    renderizar('/')
    const telefone = screen.getByRole('textbox', { name: /^Telefone/ })
    await usuario.type(telefone, '11912345678')
    expect(telefone).toHaveValue('(11) 91234-5678')
  })

  it('sem Supabase, avisa e oferece o WhatsApp', async () => {
    const usuario = userEvent.setup()
    renderizar('/')
    await preencherFormulario(usuario)
    await usuario.click(screen.getByRole('button', { name: conteudo.contato.formulario.textoBotao }))

    expect(await screen.findByText(/ainda não está ativo/)).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /Fale com a gente no WhatsApp/ })).toBeInTheDocument()
  })

  it('com Supabase, grava o lead com telefone e origem da campanha', async () => {
    mocks.cliente = { from: () => ({ insert: mocks.insert }) }
    sessionStorage.setItem('landing:utm', JSON.stringify({ utm_source: 'instagram', utm_campaign: 'lancamento' }))
    const usuario = userEvent.setup()
    renderizar('/')

    await preencherFormulario(usuario)
    await usuario.click(screen.getByRole('button', { name: conteudo.contato.formulario.textoBotao }))

    expect(await screen.findByText(conteudo.contato.formulario.mensagemSucesso)).toBeInTheDocument()
    expect(mocks.insert).toHaveBeenCalledWith(
      expect.objectContaining({
        nome: 'Maria Silva',
        email: 'maria@exemplo.com',
        telefone: '11912345678',
        utm_source: 'instagram',
        utm_campaign: 'lancamento',
      }),
    )
  })

  it('descarta envios de robôs (campo armadilha preenchido)', async () => {
    mocks.cliente = { from: () => ({ insert: mocks.insert }) }
    const usuario = userEvent.setup()
    const { container } = renderizar('/')

    await preencherFormulario(usuario)
    const armadilha = container.querySelector<HTMLInputElement>('input[name="site"]')!
    await usuario.type(armadilha, 'spam')
    await usuario.click(screen.getByRole('button', { name: conteudo.contato.formulario.textoBotao }))

    expect(await screen.findByText(conteudo.contato.formulario.mensagemSucesso)).toBeInTheDocument()
    expect(mocks.insert).not.toHaveBeenCalled()
  })

  it('mostra a política de privacidade', async () => {
    renderizar('/privacidade')
    expect(await screen.findByRole('heading', { level: 1, name: 'Política de privacidade' })).toBeInTheDocument()
  })

  it('mostra a 404 e pede para não indexar', async () => {
    renderizar('/nao-existe')
    expect(await screen.findByRole('heading', { level: 1, name: 'Página não encontrada' })).toBeInTheDocument()
    await waitFor(() =>
      expect(document.head.querySelector('meta[name="robots"]')).toHaveAttribute('content', 'noindex, nofollow'),
    )
  })
})
