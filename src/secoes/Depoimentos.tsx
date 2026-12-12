import { Revelar } from '@/componentes/animacao/Revelar'
import { Cartao } from '@/componentes/ui/Cartao'
import { Icone } from '@/componentes/ui/Icone'
import { Secao } from '@/componentes/ui/Secao'
import type { Conteudo } from '@/config/tipos'

function iniciais(nome: string) {
  return nome
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((parte) => parte[0]?.toUpperCase())
    .join('')
}

export function Depoimentos({ rotulo, titulo, subtitulo, itens }: Conteudo['depoimentos']) {
  return (
    <Secao id="depoimentos" rotulo={rotulo} titulo={titulo} subtitulo={subtitulo} className="bg-slate-50 dark:bg-slate-900/40">
      <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {itens.map((depoimento, indice) => (
          <li key={depoimento.nome + indice}>
            <Revelar atraso={indice * 0.08} className="h-full">
              <Cartao como="article" className="flex flex-col">
                {depoimento.nota && (
                  <p className="text-amber-600">
                    <span className="sr-only">Avaliação: {depoimento.nota} de 5 estrelas</span>
                    <span aria-hidden="true" className="flex gap-0.5">
                      {Array.from({ length: 5 }, (_, i) => (
                        <Icone key={i} nome={i < (depoimento.nota ?? 0) ? 'estrela-cheia' : 'estrela'} className="size-5" />
                      ))}
                    </span>
                  </p>
                )}
                <blockquote className="mt-4 flex-1 text-slate-700 dark:text-slate-200">
                  <p>“{depoimento.texto}”</p>
                </blockquote>
                <footer className="mt-6 flex items-center gap-3">
                  {depoimento.foto ? (
                    <img src={depoimento.foto} alt="" width={48} height={48} loading="lazy" className="size-12 rounded-full object-cover" />
                  ) : (
                    <span
                      aria-hidden="true"
                      className="inline-flex size-12 items-center justify-center rounded-full bg-primaria-100 font-semibold text-primaria-800 dark:bg-slate-800 dark:text-primaria-200"
                    >
                      {iniciais(depoimento.nome)}
                    </span>
                  )}
                  <div>
                    <p className="font-semibold">{depoimento.nome}</p>
                    {depoimento.cargo && <p className="text-sm text-slate-500 dark:text-slate-400">{depoimento.cargo}</p>}
                  </div>
                </footer>
              </Cartao>
            </Revelar>
          </li>
        ))}
      </ul>
    </Secao>
  )
}
