import { Revelar } from '@/componentes/animacao/Revelar'
import { BotaoLink } from '@/componentes/ui/Botao'
import { Cartao } from '@/componentes/ui/Cartao'
import { Icone } from '@/componentes/ui/Icone'
import { Secao } from '@/componentes/ui/Secao'
import type { Conteudo } from '@/config/tipos'
import { whatsappAtivo } from '@/lib/whatsapp'

export function Servicos({ rotulo, titulo, subtitulo, itens }: Conteudo['servicos']) {
  return (
    <Secao id="servicos" rotulo={rotulo} titulo={titulo} subtitulo={subtitulo} className="bg-slate-50 dark:bg-slate-900/40">
      <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {itens.map((servico, indice) => (
          <li key={servico.titulo}>
            <Revelar atraso={indice * 0.08} className="h-full">
              <Cartao como="article" realcado={Boolean(servico.selo)} className="flex flex-col">
                {servico.selo && (
                  <p className="absolute -top-3 left-6 rounded-botao bg-primaria px-3 py-1 text-xs font-semibold text-sobre-primaria">
                    {servico.selo}
                  </p>
                )}
                <h3 className="text-xl font-bold">{servico.titulo}</h3>
                <p className="mt-3 text-slate-600 dark:text-slate-300">{servico.descricao}</p>

                {servico.itens && servico.itens.length > 0 && (
                  <ul className="mt-6 space-y-3">
                    {servico.itens.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-sm">
                        <Icone nome="check" className="mt-0.5 size-5 shrink-0 text-primaria-700 dark:text-primaria-300" />
                        {item}
                      </li>
                    ))}
                  </ul>
                )}

                {/* Leva ao WhatsApp já citando o serviço; sem WhatsApp, vai ao formulário */}
                <div className="mt-auto pt-8">
                  <BotaoLink
                    href={whatsappAtivo ? 'whatsapp' : '#contato'}
                    mensagemWhatsApp={`Olá! Tenho interesse em: ${servico.titulo}.`}
                    variante={servico.selo ? 'primario' : 'secundario'}
                    className="w-full"
                  >
                    {servico.textoBotao ?? 'Saiba mais'}
                  </BotaoLink>
                </div>
              </Cartao>
            </Revelar>
          </li>
        ))}
      </ul>
    </Secao>
  )
}
