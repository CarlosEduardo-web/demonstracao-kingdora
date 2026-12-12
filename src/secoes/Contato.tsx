import { useId } from 'react'
import { Revelar } from '@/componentes/animacao/Revelar'
import { FormularioLead } from '@/componentes/formularios/FormularioLead'
import { BotaoLink } from '@/componentes/ui/Botao'
import { Container } from '@/componentes/ui/Container'
import { Icone } from '@/componentes/ui/Icone'
import { CabecalhoSecao } from '@/componentes/ui/Secao'
import type { Conteudo } from '@/config/tipos'
import { whatsappAtivo } from '@/lib/whatsapp'

type ContatoProps = Conteudo['contato'] & { empresa: Conteudo['empresa'] }

export function Contato({ rotulo, titulo, subtitulo, formulario, empresa }: ContatoProps) {
  const idTitulo = useId()
  const canais = [
    empresa.telefone && { icone: 'telefone' as const, rotulo: 'Telefone', texto: empresa.telefone, href: `tel:${empresa.telefone.replace(/\D/g, '')}` },
    empresa.email && { icone: 'email' as const, rotulo: 'E-mail', texto: empresa.email, href: `mailto:${empresa.email}` },
    empresa.endereco && { icone: 'local' as const, rotulo: 'Endereço', texto: empresa.endereco },
  ].filter(Boolean) as Array<{ icone: 'telefone' | 'email' | 'local'; rotulo: string; texto: string; href?: string }>

  return (
    <section
      id="contato"
      aria-labelledby={idTitulo}
      tabIndex={-1}
      className="scroll-mt-20 bg-slate-50 py-16 focus:outline-none sm:py-24 dark:bg-slate-900/40"
    >
      <Container className="grid gap-12 lg:grid-cols-5 lg:gap-16">
        <div className="lg:col-span-2">
          <CabecalhoSecao idTitulo={idTitulo} rotulo={rotulo} titulo={titulo} subtitulo={subtitulo} alinhamento="esquerda" />

          <Revelar atraso={0.1}>
            <ul className="mt-10 space-y-5">
              {canais.map((canal) => (
                <li key={canal.rotulo} className="flex items-start gap-4">
                  <span
                    aria-hidden="true"
                    className="inline-flex size-11 shrink-0 items-center justify-center rounded-marca bg-primaria-100 text-primaria-700 dark:bg-slate-800 dark:text-primaria-300"
                  >
                    <Icone nome={canal.icone} className="size-5" />
                  </span>
                  <div>
                    <p className="text-sm text-slate-500 dark:text-slate-400">{canal.rotulo}</p>
                    {canal.href ? (
                      <a href={canal.href} className="font-medium hover:text-primaria-700 hover:underline dark:hover:text-primaria-300">
                        {canal.texto}
                      </a>
                    ) : (
                      <p className="font-medium">{canal.texto}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
            {empresa.horario && <p className="mt-6 text-sm text-slate-500 dark:text-slate-400">{empresa.horario}</p>}
            {whatsappAtivo && (
              <BotaoLink href="whatsapp" variante="whatsapp" className="mt-8">
                <Icone nome="whatsapp" className="size-5" />
                Chamar no WhatsApp
              </BotaoLink>
            )}
          </Revelar>
        </div>

        <Revelar atraso={0.15} className="lg:col-span-3">
          <div className="relative rounded-marca border border-slate-200 bg-white p-6 shadow-marca sm:p-8 dark:border-slate-800 dark:bg-slate-900">
            <FormularioLead configuracao={formulario} />
          </div>
        </Revelar>
      </Container>
    </section>
  )
}
