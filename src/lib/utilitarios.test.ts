import { describe, expect, it } from 'vitest'
import { linkVisivel } from './secoes'
import { formatarTelefone, telefoneValido } from './telefone'
import { extrairUtm } from './utm'
import { linkWhatsApp } from './whatsapp'

describe('telefone', () => {
  it('formata celular e fixo', () => {
    expect(formatarTelefone('11912345678')).toBe('(11) 91234-5678')
    expect(formatarTelefone('1132345678')).toBe('(11) 3234-5678')
    expect(formatarTelefone('119')).toBe('(11) 9')
    expect(formatarTelefone('')).toBe('')
  })

  it('valida a quantidade de dígitos', () => {
    expect(telefoneValido('(11) 91234-5678')).toBe(true)
    expect(telefoneValido('(11) 3234-5678')).toBe(true)
    expect(telefoneValido('91234-5678')).toBe(false)
  })
})

describe('WhatsApp', () => {
  it('monta o link wa.me só com dígitos e mensagem codificada', () => {
    expect(linkWhatsApp('+55 (11) 91234-5678', 'Olá & tudo bem?')).toBe(
      'https://wa.me/5511912345678?text=Ol%C3%A1%20%26%20tudo%20bem%3F',
    )
    expect(linkWhatsApp('5511912345678')).toBe('https://wa.me/5511912345678')
  })
})

describe('links de seções', () => {
  it('esconde âncoras de seções desativadas e mantém os demais links', () => {
    const ativas = ['servicos', 'contato'] as const
    expect(linkVisivel({ texto: 'Serviços', href: '#servicos' }, ativas)).toBe(true)
    expect(linkVisivel({ texto: 'Dúvidas', href: '#faq' }, ativas)).toBe(false)
    expect(linkVisivel({ texto: 'Privacidade', href: '/privacidade' }, ativas)).toBe(true)
    expect(linkVisivel({ texto: 'Topo', href: '#topo' }, ativas)).toBe(true)
  })
})

describe('UTM', () => {
  it('extrai só os parâmetros de campanha', () => {
    expect(extrairUtm('?utm_source=google&utm_campaign=verao&outro=x')).toEqual({
      utm_source: 'google',
      utm_campaign: 'verao',
    })
    expect(extrairUtm('')).toEqual({})
  })
})
