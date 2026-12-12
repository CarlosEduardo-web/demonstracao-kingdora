import { Revelar } from '@/componentes/animacao/Revelar'
import { Cartao } from '@/componentes/ui/Cartao'
import { Icone } from '@/componentes/ui/Icone'
import { Secao } from '@/componentes/ui/Secao'
import type { Conteudo } from '@/config/tipos'
import { cn } from '@/lib/cn'

export function Beneficios({ rotulo, titulo, subtitulo, itens }: Conteudo['beneficios']) {
  return (
    <Secao id="beneficios" rotulo={rotulo} titulo={titulo} subtitulo={subtitulo}>
      <ul className={cn('grid gap-6 sm:grid-cols-2', itens.length % 3 === 0 ? 'lg:grid-cols-3' : 'lg:grid-cols-4')}>
        {itens.map((item, indice) => (
          <li key={item.titulo}>
            <Revelar atraso={indice * 0.08} className="h-full">
              <Cartao>
                <div
                  aria-hidden="true"
                  className="mb-5 inline-flex size-12 items-center justify-center rounded-marca bg-primaria-100 text-primaria-700 transition-colors group-hover:bg-primaria group-hover:text-sobre-primaria dark:bg-slate-800 dark:text-primaria-300"
                >
                  <Icone nome={item.icone} />
                </div>
                <h3 className="text-lg font-semibold">{item.titulo}</h3>
                <p className="mt-2 text-slate-600 dark:text-slate-300">{item.texto}</p>
              </Cartao>
            </Revelar>
          </li>
        ))}
      </ul>
    </Secao>
  )
}
