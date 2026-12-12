import { Container } from '@/componentes/ui/Container'
import { Icone } from '@/componentes/ui/Icone'
import { LinkDestino } from '@/componentes/ui/LinkDestino'
import { Logo } from '@/componentes/ui/Logo'
import { conteudo } from '@/config/conteudo'
import type { RedeSocial } from '@/config/tipos'
import { linkVisivel } from '@/lib/secoes'

const ano = new Date().getFullYear()

const nomesRedes: Record<RedeSocial, string> = {
  instagram: 'Instagram',
  facebook: 'Facebook',
  linkedin: 'LinkedIn',
  youtube: 'YouTube',
  tiktok: 'TikTok',
  x: 'X (Twitter)',
}

const estiloLink =
  'text-slate-600 underline-offset-4 transition-colors hover:text-primaria-700 hover:underline dark:text-slate-400 dark:hover:text-primaria-300'

/** Rodapé configurável em conteudo.ts > rodape, empresa e redesSociais. */
export function Rodape() {
  const { empresa, rodape, redesSociais } = conteudo
  const contatos = [
    empresa.telefone && { icone: 'telefone' as const, texto: empresa.telefone, href: `tel:${empresa.telefone.replace(/\D/g, '')}` },
    empresa.email && { icone: 'email' as const, texto: empresa.email, href: `mailto:${empresa.email}` },
    empresa.endereco && { icone: 'local' as const, texto: empresa.endereco },
  ].filter(Boolean) as Array<{ icone: 'telefone' | 'email' | 'local'; texto: string; href?: string }>

  return (
    <footer className="border-t border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900/50">
      <Container className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Logo />
          {rodape.descricao && (
            <p className="mt-4 max-w-xs text-sm text-slate-600 dark:text-slate-400">{rodape.descricao}</p>
          )}
          {redesSociais.length > 0 && (
            <ul className="mt-6 flex gap-2" aria-label="Redes sociais">
              {redesSociais.map((rede) => (
                <li key={rede.rede}>
                  <a
                    href={rede.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${nomesRedes[rede.rede]} (abre em nova aba)`}
                    className="inline-flex size-10 items-center justify-center rounded-botao border border-slate-200 text-slate-600 transition-colors hover:border-primaria-300 hover:bg-primaria-50 hover:text-primaria-700 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                  >
                    <Icone nome={rede.rede} className="size-5" />
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        {rodape.colunas.map((coluna) => (
          <nav key={coluna.titulo} aria-label={coluna.titulo} className="lg:col-span-2">
            <h2 className="text-sm font-semibold">{coluna.titulo}</h2>
            <ul className="mt-4 space-y-3 text-sm">
              {coluna.links.filter((link) => linkVisivel(link)).map((link) => (
                <li key={`${link.texto}-${link.href}`}>
                  <LinkDestino href={link.href} className={estiloLink}>
                    {link.texto}
                  </LinkDestino>
                </li>
              ))}
            </ul>
          </nav>
        ))}

        {contatos.length > 0 && (
          <div className="lg:col-span-4">
            <h2 className="text-sm font-semibold">Contato</h2>
            <address className="mt-4 space-y-3 text-sm not-italic">
              {contatos.map((item) => (
                <p key={item.texto} className="flex items-start gap-2 text-slate-600 dark:text-slate-400">
                  <Icone nome={item.icone} className="mt-0.5 size-4 shrink-0" />
                  {item.href ? (
                    <a href={item.href} className={estiloLink}>
                      {item.texto}
                    </a>
                  ) : (
                    <span>{item.texto}</span>
                  )}
                </p>
              ))}
              {empresa.horario && <p className="text-slate-600 dark:text-slate-400">{empresa.horario}</p>}
            </address>
          </div>
        )}
      </Container>

      <div className="border-t border-slate-200 dark:border-slate-800">
        {/* Espaço extra no celular para o botão flutuante do WhatsApp não cobrir o texto */}
        <Container className="flex flex-col gap-2 pt-6 pb-24 text-xs sm:pb-6 text-slate-500 sm:flex-row sm:items-center sm:justify-between dark:text-slate-400">
          <p>
            © {ano} {empresa.razaoSocial || empresa.nome}
            {empresa.documento && ` · ${empresa.documento}`}. Todos os direitos reservados.
          </p>
          {rodape.credito && (
            <p>
              <LinkDestino href={rodape.credito.href} className={estiloLink}>
                {rodape.credito.texto}
              </LinkDestino>
            </p>
          )}
        </Container>
      </div>
    </footer>
  )
}
