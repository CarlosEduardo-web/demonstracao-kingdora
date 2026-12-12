import { AnimatePresence, motion } from 'motion/react'
import { useId, useState } from 'react'
import { Revelar } from '@/componentes/animacao/Revelar'
import { Icone } from '@/componentes/ui/Icone'
import { Secao } from '@/componentes/ui/Secao'
import type { Conteudo } from '@/config/tipos'
import { cn } from '@/lib/cn'

function ItemFaq({ pergunta, resposta }: { pergunta: string; resposta: string }) {
  const [aberto, setAberto] = useState(false)
  const id = useId()

  return (
    <div className="border-b border-slate-200 dark:border-slate-800">
      <h3>
        <button
          type="button"
          id={`${id}-botao`}
          aria-expanded={aberto}
          aria-controls={`${id}-resposta`}
          onClick={() => setAberto((valor) => !valor)}
          className="flex w-full items-center justify-between gap-6 py-5 text-left text-lg font-semibold transition-colors hover:text-primaria-700 dark:hover:text-primaria-300"
        >
          {pergunta}
          <span
            aria-hidden="true"
            className={cn(
              'inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-primaria-50 text-primaria-700 transition-transform duration-300 ease-suave dark:bg-slate-800 dark:text-primaria-300',
              aberto && 'rotate-45',
            )}
          >
            <Icone nome="mais" className="size-5" />
          </span>
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {aberto && (
          <motion.section
            id={`${id}-resposta`}
            aria-labelledby={`${id}-botao`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <p className="pr-14 pb-5 text-slate-600 dark:text-slate-300">{resposta}</p>
          </motion.section>
        )}
      </AnimatePresence>
    </div>
  )
}

export function Faq({ rotulo, titulo, subtitulo, itens }: Conteudo['faq']) {
  return (
    <Secao id="faq" rotulo={rotulo} titulo={titulo} subtitulo={subtitulo}>
      <Revelar className="mx-auto max-w-3xl border-t border-slate-200 dark:border-slate-800">
        {itens.map((item) => (
          <ItemFaq key={item.pergunta} {...item} />
        ))}
      </Revelar>
    </Secao>
  )
}
