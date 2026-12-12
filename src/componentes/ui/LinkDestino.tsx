import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { linkWhatsAppPadrao, whatsappAtivo } from '@/lib/whatsapp'

type LinkDestinoProps = {
  /** '#secao', '/pagina', 'https://...', 'mailto:', 'tel:' ou 'whatsapp'. */
  href: string
  children: ReactNode
  className?: string
  onClick?: () => void
  /** Mensagem do WhatsApp quando href = 'whatsapp'. */
  mensagemWhatsApp?: string
  'aria-label'?: string
}

/**
 * Link que entende os destinos usados na configuração (veja o tipo Link em config/tipos.ts).
 * Âncoras viram navegação para a página inicial; links externos abrem em nova aba.
 */
export function LinkDestino({ href, children, className, onClick, mensagemWhatsApp, ...aria }: LinkDestinoProps) {
  if (href === 'whatsapp') {
    if (!whatsappAtivo) {
      return (
        <Link to={{ pathname: '/', hash: '#contato' }} className={className} onClick={onClick} {...aria}>
          {children}
        </Link>
      )
    }
    return (
      <a
        href={linkWhatsAppPadrao(mensagemWhatsApp)}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
        onClick={onClick}
        {...aria}
      >
        {children}
        <span className="sr-only"> (abre o WhatsApp em nova aba)</span>
      </a>
    )
  }

  if (href.startsWith('#')) {
    return (
      <Link to={{ pathname: '/', hash: href }} className={className} onClick={onClick} {...aria}>
        {children}
      </Link>
    )
  }

  if (href.startsWith('/')) {
    return (
      <Link to={href} className={className} onClick={onClick} {...aria}>
        {children}
      </Link>
    )
  }

  const externo = /^https?:\/\//.test(href)
  return (
    <a
      href={href}
      className={className}
      onClick={onClick}
      {...(externo ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      {...aria}
    >
      {children}
      {externo && <span className="sr-only"> (abre em nova aba)</span>}
    </a>
  )
}
