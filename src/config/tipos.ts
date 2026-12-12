// Tipos da configuração da landing page.
// Arquivo puro (sem APIs do navegador): também é lido pelo vite.config.ts.

/** Cor em hexadecimal: #1a2b3c ou #abc */
export type CorHex = `#${string}`

export type Fonte = {
  /** Nome exato da família no Google Fonts (ex.: 'Inter'). null = fonte do sistema, sem download. */
  nome: string | null
  /** Pesos a carregar (ex.: [400, 600, 700]). Ignorado quando nome é null. */
  pesos: number[]
}

export type Imagem = {
  /** Caminho em /public (ex.: '/imagens/hero.webp') ou URL absoluta. */
  src: string
  /** Descrição para leitores de tela. Use '' só se a imagem for puramente decorativa. */
  alt: string
  largura: number
  altura: number
}

export type Marca = {
  /** Nome exibido no cabeçalho, rodapé, título da aba e SEO. */
  nome: string
  /** Logotipo. null = mostra só o nome em texto. */
  logo: (Imagem & { mostrarNomeAoLado: boolean }) | null
  /** Ícone da aba do navegador (SVG ou PNG em /public). */
  favicon: string
  cores: {
    /** Cor principal: botões, links, destaques. */
    primaria: CorHex
    /** Cor de apoio: detalhes, ícones, gradientes. */
    destaque: CorHex
    /** Cor do texto sobre a primária. 'auto' escolhe branco ou preto pelo contraste. */
    textoSobrePrimaria: 'auto' | CorHex
    textoSobreDestaque: 'auto' | CorHex
  }
  fontes: {
    titulos: Fonte
    texto: Fonte
  }
  estilo: {
    /** Cantos de cartões, imagens e campos. */
    arredondamento: 'reto' | 'suave' | 'arredondado'
    /** Formato dos botões. */
    botoes: 'reto' | 'suave' | 'pilula'
    sombras: 'nenhuma' | 'suaves' | 'marcadas'
    /** 'sistema' segue o modo claro/escuro do aparelho do visitante. */
    tema: 'claro' | 'escuro' | 'sistema'
  }
}

export type NomeIcone =
  | 'raio'
  | 'escudo'
  | 'estrela'
  | 'coracao'
  | 'grafico'
  | 'relogio'
  | 'alvo'
  | 'suporte'
  | 'check'
  | 'foguete'
  | 'mensagem'
  | 'cadeado'
  | 'telefone'
  | 'email'
  | 'local'

export type RedeSocial = 'instagram' | 'facebook' | 'linkedin' | 'youtube' | 'tiktok' | 'x'

/**
 * Destino de um link:
 * - '#contato'        → seção da página inicial
 * - '/privacidade'    → página interna
 * - 'https://...'     → site externo (abre em nova aba)
 * - 'whatsapp'        → abre o WhatsApp com a mensagem padrão
 */
export type Link = { texto: string; href: string }

export type IdSecao = 'beneficios' | 'servicos' | 'sobre' | 'depoimentos' | 'chamada' | 'faq' | 'contato'

type CabecalhoSecao = {
  /** Texto pequeno acima do título. */
  rotulo?: string
  titulo: string
  subtitulo?: string
}

export type ModoCampo = 'obrigatorio' | 'opcional' | 'oculto'

export type Conteudo = {
  empresa: {
    nome: string
    razaoSocial?: string
    /** CNPJ ou CPF, exibido no rodapé. */
    documento?: string
    telefone?: string
    email?: string
    endereco?: string
    horario?: string
  }
  whatsapp: {
    /** Só números, com DDI e DDD. Ex.: 5511912345678. Vazio = esconde os botões de WhatsApp. */
    numero: string
    mensagemPadrao: string
    /** Botão fixo no canto da tela. */
    botaoFlutuante: boolean
  }
  redesSociais: Array<{ rede: RedeSocial; url: string }>
  seo: {
    /** Título da aba e dos resultados do Google (ideal: até ~60 caracteres). */
    titulo: string
    /** Descrição para buscadores e redes sociais (ideal: até ~155 caracteres). */
    descricao: string
    /** Imagem para compartilhamento (PNG/JPG 1200x630 em /public). null = sem imagem. */
    imagemSocial: string | null
  }
  cabecalho: {
    links: Link[]
    cta: Link | null
    /** Cabeçalho transparente sobre o topo da página, ficando sólido ao rolar. */
    transparenteNoTopo: boolean
  }
  hero: {
    rotulo?: string
    titulo: string
    /** Parte do título com destaque em cor (opcional; deve existir dentro de "titulo"). */
    tituloDestaque?: string
    subtitulo: string
    imagem: Imagem | null
    ctaPrimario: Link
    ctaSecundario: Link | null
    /** Pequenas frases de confiança abaixo dos botões. */
    provas: string[]
  }
  /** Seções exibidas, na ordem. Remova um item para esconder a seção. */
  secoes: IdSecao[]
  beneficios: CabecalhoSecao & {
    itens: Array<{ icone: NomeIcone; titulo: string; texto: string }>
  }
  servicos: CabecalhoSecao & {
    itens: Array<{
      titulo: string
      descricao: string
      itens?: string[]
      /** Selo de destaque (ex.: 'Mais procurado'). */
      selo?: string
      /** Texto do botão. O botão leva ao WhatsApp (se configurado) ou ao formulário. */
      textoBotao?: string
    }>
  }
  sobre: CabecalhoSecao & {
    paragrafos: string[]
    imagem: Imagem | null
    numeros: Array<{ valor: string; rotulo: string }>
  }
  depoimentos: CabecalhoSecao & {
    itens: Array<{ nome: string; cargo?: string; texto: string; foto?: string; nota?: 1 | 2 | 3 | 4 | 5 }>
  }
  chamada: {
    titulo: string
    texto: string
    cta: Link
  }
  faq: CabecalhoSecao & {
    itens: Array<{ pergunta: string; resposta: string }>
  }
  contato: CabecalhoSecao & {
    formulario: {
      telefone: ModoCampo
      mensagem: ModoCampo
      textoBotao: string
      mensagemSucesso: string
      /** Texto da caixa de consentimento (LGPD). Pode citar a política de privacidade. */
      textoConsentimento: string
    }
  }
  rodape: {
    descricao?: string
    colunas: Array<{ titulo: string; links: Link[] }>
    /** Crédito opcional de quem desenvolveu o site. null = não exibe. */
    credito: Link | null
  }
}
