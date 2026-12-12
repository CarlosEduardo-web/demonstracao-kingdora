import { Revelar } from '@/componentes/animacao/Revelar'
import { BotaoLink } from '@/componentes/ui/Botao'
import { Container } from '@/componentes/ui/Container'
import { Icone } from '@/componentes/ui/Icone'
import type { Conteudo } from '@/config/tipos'
import { whatsappAtivo } from '@/lib/whatsapp'

/** Faixa de conversão com fundo na cor primária. */
export function Chamada({ titulo, texto, cta }: Conteudo['chamada']) {
  return (
    <section aria-labelledby="chamada-titulo" className="py-16 sm:py-24">
      <Container>
        <Revelar className="relative isolate overflow-hidden rounded-marca bg-primaria px-6 py-14 text-center text-sobre-primaria shadow-marca sm:px-12 sm:py-20">
          <div aria-hidden="true" className="absolute -top-24 -right-24 -z-10 size-72 rounded-full bg-white/10 blur-2xl" />
          <div aria-hidden="true" className="absolute -bottom-24 -left-24 -z-10 size-72 rounded-full bg-destaque/30 blur-2xl" />
          <h2 id="chamada-titulo" className="mx-auto max-w-2xl text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            {titulo}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg opacity-90">{texto}</p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <BotaoLink href={cta.href} variante="claro" tamanho="lg">
              {cta.texto}
            </BotaoLink>
            {whatsappAtivo && cta.href !== 'whatsapp' && (
              <BotaoLink href="whatsapp" variante="whatsapp" tamanho="lg">
                <Icone nome="whatsapp" className="size-5" />
                WhatsApp
              </BotaoLink>
            )}
          </div>
        </Revelar>
      </Container>
    </section>
  )
}
