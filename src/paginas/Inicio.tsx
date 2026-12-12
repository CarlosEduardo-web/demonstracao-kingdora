import { Fragment, type ReactNode } from 'react'
import { Seo } from '@/componentes/seo/Seo'
import { conteudo } from '@/config/conteudo'
import type { IdSecao } from '@/config/tipos'
import { Beneficios } from '@/secoes/Beneficios'
import { Chamada } from '@/secoes/Chamada'
import { Contato } from '@/secoes/Contato'
import { Depoimentos } from '@/secoes/Depoimentos'
import { Faq } from '@/secoes/Faq'
import { Hero } from '@/secoes/Hero'
import { Servicos } from '@/secoes/Servicos'
import { Sobre } from '@/secoes/Sobre'

// Cada id de conteudo.secoes vira um componente. Para criar uma seção nova:
// 1) crie o componente em src/secoes, 2) adicione o id em IdSecao (config/tipos.ts),
// 3) registre aqui e 4) inclua o id na lista conteudo.secoes.
const secoes: Record<IdSecao, () => ReactNode> = {
  beneficios: () => <Beneficios {...conteudo.beneficios} />,
  servicos: () => <Servicos {...conteudo.servicos} />,
  sobre: () => <Sobre {...conteudo.sobre} />,
  depoimentos: () => <Depoimentos {...conteudo.depoimentos} />,
  chamada: () => <Chamada {...conteudo.chamada} />,
  faq: () => <Faq {...conteudo.faq} />,
  contato: () => <Contato {...conteudo.contato} empresa={conteudo.empresa} />,
}

export default function Inicio() {
  return (
    <>
      <Seo />
      <Hero {...conteudo.hero} sobCabecalho={conteudo.cabecalho.transparenteNoTopo} />
      {conteudo.secoes.map((id) => (
        <Fragment key={id}>{secoes[id]()}</Fragment>
      ))}
    </>
  )
}
