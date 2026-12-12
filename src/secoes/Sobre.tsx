import { useId } from 'react'
import { Revelar } from '@/componentes/animacao/Revelar'
import { Container } from '@/componentes/ui/Container'
import { CabecalhoSecao } from '@/componentes/ui/Secao'
import type { Conteudo } from '@/config/tipos'
import { cn } from '@/lib/cn'

export function Sobre({ rotulo, titulo, subtitulo, paragrafos, imagem, numeros }: Conteudo['sobre']) {
  const idTitulo = useId()

  return (
    <section id="sobre" aria-labelledby={idTitulo} tabIndex={-1} className="scroll-mt-20 py-16 focus:outline-none sm:py-24">
      <Container className={cn('grid items-center gap-12 lg:gap-16', imagem && 'lg:grid-cols-2')}>
        {imagem && (
          <Revelar className="order-last lg:order-first">
            <img
              src={imagem.src}
              alt={imagem.alt}
              width={imagem.largura}
              height={imagem.altura}
              loading="lazy"
              className="h-auto w-full rounded-marca shadow-marca"
            />
          </Revelar>
        )}

        <div>
          <CabecalhoSecao idTitulo={idTitulo} rotulo={rotulo} titulo={titulo} subtitulo={subtitulo} alinhamento="esquerda" />

          <Revelar atraso={0.1} className="mt-6 space-y-4 text-lg text-slate-600 dark:text-slate-300">
            {paragrafos.map((paragrafo) => (
              <p key={paragrafo}>{paragrafo}</p>
            ))}
          </Revelar>

          {numeros.length > 0 && (
            <dl className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-3">
              {numeros.map((numero, indice) => (
                <Revelar
                  key={numero.rotulo}
                  atraso={0.15 + indice * 0.08}
                  // justify-end: na coluna invertida, alinha o número no topo mesmo com rótulos de 2 linhas
                  className="flex flex-col-reverse justify-end border-l-4 border-primaria pl-4"
                >
                  <dt className="mt-1 text-sm text-slate-600 dark:text-slate-400">{numero.rotulo}</dt>
                  <dd className="font-titulo text-3xl font-extrabold tracking-tight text-primaria-700 dark:text-primaria-300">
                    {numero.valor}
                  </dd>
                </Revelar>
              ))}
            </dl>
          )}
        </div>
      </Container>
    </section>
  )
}
