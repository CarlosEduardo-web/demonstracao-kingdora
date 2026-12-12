import { describe, expect, it } from 'vitest'
import {
  contraste,
  corDeTexto,
  gerarCssMarca,
  gerarHead,
  normalizarHex,
  urlGoogleFonts,
  verificarConfiguracao,
} from './aplicar-marca'
import { conteudo } from './conteudo'
import { marca } from './marca'
import type { Conteudo, Marca } from './tipos'

const outraMarca: Marca = {
  ...marca,
  nome: 'Clínica "Sorriso" & Cia',
  cores: { primaria: '#0f766e', destaque: '#facc15', textoSobrePrimaria: 'auto', textoSobreDestaque: 'auto' },
  fontes: { titulos: { nome: 'Playfair Display', pesos: [700] }, texto: { nome: 'Inter', pesos: [400, 600] } },
  estilo: { arredondamento: 'reto', botoes: 'suave', sombras: 'nenhuma', tema: 'escuro' },
}

describe('cores', () => {
  it('valida e expande hexadecimais', () => {
    expect(normalizarHex('#ABC')).toBe('#aabbcc')
    expect(() => normalizarHex('azul')).toThrow(/Cor inválida/)
  })

  it('escolhe texto legível automaticamente (WCAG 4.5:1)', () => {
    expect(corDeTexto('#0f766e', 'auto')).toBe('#ffffff')
    expect(corDeTexto('#facc15', 'auto')).toBe('#0f172a')
    expect(corDeTexto('#facc15', '#000')).toBe('#000000')
    expect(contraste('#ffffff', '#000000')).toBeCloseTo(21, 0)
  })
})

describe('CSS da marca', () => {
  it('gera as variáveis a partir da configuração', () => {
    const css = gerarCssMarca(outraMarca)
    expect(css).toContain('--marca-primaria:#0f766e')
    expect(css).toContain('--marca-texto-sobre-destaque:#0f172a')
    expect(css).toContain('--marca-raio:0.25rem')
    expect(css).toContain('--marca-raio-botao:0.75rem')
    expect(css).toContain('--marca-sombra:none')
    expect(css).toContain('--marca-fonte-titulos:"Playfair Display"')
  })

  it('só usa Google Fonts quando configurado', () => {
    // Marca só com fontes do sistema (independe da fonte escolhida pelo cliente)
    const fontesDoSistema: Marca = {
      ...marca,
      fontes: { titulos: { nome: null, pesos: [700] }, texto: { nome: null, pesos: [400] } },
    }
    expect(urlGoogleFonts(fontesDoSistema)).toBeNull()
    expect(urlGoogleFonts(outraMarca)).toBe(
      'https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=Inter:wght@400;600&display=swap',
    )
  })
})

describe('head gerado', () => {
  it('inclui SEO, canonical, dados estruturados e escapa textos', () => {
    const conteudoTeste: Conteudo = {
      ...conteudo,
      seo: { ...conteudo.seo, titulo: 'Título "com aspas" </title>', imagemSocial: '/og.png' },
      faq: { ...conteudo.faq, itens: [{ pergunta: 'Pode </script>?', resposta: 'Sim' }] },
    }
    const head = gerarHead(outraMarca, conteudoTeste, 'https://www.cliente.com.br')

    expect(head).toContain('<title>Título &quot;com aspas&quot; &lt;/title&gt;</title>')
    expect(head).toContain('<link rel="canonical" href="https://www.cliente.com.br/" />')
    expect(head).toContain('content="https://www.cliente.com.br/og.png"')
    expect(head).toContain('fonts.googleapis.com/css2')
    expect(head).toContain('"@type":"FAQPage"')
    expect(head).not.toContain('Pode </script>')
    expect(head).toContain('<meta name="color-scheme" content="dark" />')
  })

  it('omite canonical e FAQ quando não se aplicam', () => {
    const semFaq: Conteudo = { ...conteudo, secoes: conteudo.secoes.filter((s) => s !== 'faq') }
    const head = gerarHead(marca, semFaq, '')
    expect(head).not.toContain('rel="canonical"')
    expect(head).not.toContain('FAQPage')
  })
})

describe('verificação da configuração', () => {
  it('avisa sobre o WhatsApp de exemplo', () => {
    expect(verificarConfiguracao(marca, conteudo)).toContain(
      'WhatsApp ainda com o número de exemplo (conteudo.ts > whatsapp.numero).',
    )
  })

  it('não avisa quando o número é real', () => {
    const avisos = verificarConfiguracao(marca, { ...conteudo, whatsapp: { ...conteudo.whatsapp, numero: '5511912345678' } })
    expect(avisos.some((aviso) => aviso.startsWith('WhatsApp'))).toBe(false)
  })
})
