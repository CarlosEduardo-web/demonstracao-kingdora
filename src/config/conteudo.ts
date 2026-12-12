// ============================================================================
// CONTEÚDO — ORBITALIS TECNOLOGIA (EMPRESA FICTÍCIA, DEMONSTRAÇÃO)
// Todos os nomes, números, depoimentos e contatos abaixo são inventados
// para demonstrar o modelo landing-page. Não use como dados reais.
// ============================================================================
import type { Conteudo } from './tipos.ts'

export const conteudo: Conteudo = {
  empresa: {
    nome: 'Orbitalis Tecnologia',
    razaoSocial: 'Orbitalis Tecnologia Ltda. (empresa fictícia)',
    documento: 'CNPJ 00.000.000/0000-00 (fictício)',
    telefone: '(00) 0000-0000',
    // .example é um domínio reservado: não pertence a ninguém
    email: 'contato@orbitalis.example',
    endereco: 'Endereço fictício: Av. da Demonstração, 1000 - São Paulo - SP',
    horario: 'Segunda a sexta, das 9h às 18h (horário ilustrativo)',
  },

  whatsapp: {
    // Número INEXISTENTE (DDD 00), apenas para demonstrar os botões
    numero: '5500000000000',
    mensagemPadrao: 'Olá! Vim pelo site de demonstração da Orbitalis.',
    botaoFlutuante: true,
  },

  // example.com é reservado para documentação e exemplos
  redesSociais: [
    { rede: 'linkedin', url: 'https://example.com/orbitalis-linkedin' },
    { rede: 'instagram', url: 'https://example.com/orbitalis-instagram' },
    { rede: 'youtube', url: 'https://example.com/orbitalis-youtube' },
  ],

  seo: {
    titulo: 'Orbitalis (demonstração) | Software, nuvem e IA',
    descricao:
      'Site demonstrativo de uma empresa fictícia de tecnologia: software sob medida, nuvem e inteligência artificial. Dados ilustrativos.',
    imagemSocial: null,
  },

  cabecalho: {
    links: [
      { texto: 'Diferenciais', href: '#beneficios' },
      { texto: 'Soluções', href: '#servicos' },
      { texto: 'Sobre', href: '#sobre' },
      { texto: 'Clientes', href: '#depoimentos' },
      { texto: 'FAQ', href: '#faq' },
    ],
    cta: { texto: 'Agendar conversa', href: '#contato' },
    transparenteNoTopo: true,
  },

  hero: {
    rotulo: 'Site de demonstração · empresa fictícia',
    titulo: 'Tecnologia que coloca sua empresa em órbita',
    tituloDestaque: 'em órbita',
    subtitulo:
      'Desenvolvemos software sob medida, migramos operações para a nuvem e aplicamos inteligência artificial para transformar dados em decisões.',
    imagem: {
      src: '/imagens/orbitalis-hero.svg',
      alt: 'Ilustração fictícia de um painel de dados com gráfico de crescimento e indicadores.',
      largura: 640,
      altura: 520,
    },
    ctaPrimario: { texto: 'Agendar diagnóstico gratuito', href: '#contato' },
    ctaSecundario: { texto: 'Falar no WhatsApp', href: 'whatsapp' },
    provas: ['Diagnóstico em 48h', 'Equipe sênior', 'Contrato flexível'],
  },

  secoes: ['beneficios', 'servicos', 'sobre', 'depoimentos', 'chamada', 'faq', 'contato'],

  beneficios: {
    rotulo: 'Diferenciais',
    titulo: 'Engenharia de ponta, sem complicação',
    subtitulo: 'Processos claros, tecnologia moderna e foco no resultado do negócio.',
    itens: [
      { icone: 'foguete', titulo: 'Entregas rápidas', texto: 'Ciclos curtos com versões funcionando a cada duas semanas.' },
      { icone: 'cadeado', titulo: 'Segurança desde o início', texto: 'Boas práticas de proteção de dados e conformidade com a LGPD.' },
      { icone: 'grafico', titulo: 'Decisões com dados', texto: 'Painéis e métricas para acompanhar o retorno de cada projeto.' },
      { icone: 'suporte', titulo: 'Time dedicado', texto: 'Especialistas acompanhando sua operação do início ao fim.' },
    ],
  },

  servicos: {
    rotulo: 'Soluções',
    titulo: 'Do primeiro protótipo à escala global',
    subtitulo: 'Três frentes integradas para acelerar a transformação digital.',
    itens: [
      {
        titulo: 'Software sob medida',
        descricao: 'Aplicações web e mobile construídas para o seu processo, não o contrário.',
        itens: ['Descoberta e prototipação', 'Web e aplicativos', 'Integração com sistemas legados'],
        textoBotao: 'Quero um orçamento',
      },
      {
        titulo: 'Nuvem e DevOps',
        descricao: 'Infraestrutura escalável, automatizada e com custo sob controle.',
        itens: ['Migração para a nuvem', 'Automação de deploys', 'Monitoramento contínuo'],
        selo: 'Mais procurado',
        textoBotao: 'Falar com um especialista',
      },
      {
        titulo: 'Dados e IA',
        descricao: 'Modelos de inteligência artificial e análises que geram vantagem real.',
        itens: ['Engenharia de dados', 'Assistentes inteligentes', 'Previsão de demanda'],
        textoBotao: 'Conhecer a solução',
      },
    ],
  },

  sobre: {
    rotulo: 'Sobre a Orbitalis',
    titulo: 'Uma empresa fictícia com visão de futuro',
    subtitulo: 'Empresa e números inventados para esta demonstração.',
    paragrafos: [
      'A Orbitalis nasceu (nesta história fictícia) da união de engenheiros de software e cientistas de dados que queriam aproximar tecnologia de ponta das empresas brasileiras.',
      'Hoje atende negócios de todos os tamanhos com uma metodologia transparente, colaborativa e orientada a resultados.',
    ],
    imagem: {
      src: '/imagens/orbitalis-sobre.svg',
      alt: 'Ilustração fictícia de uma rede de serviços conectados a um núcleo central.',
      largura: 560,
      altura: 480,
    },
    numeros: [
      { valor: '+120', rotulo: 'projetos (ilustrativo)' },
      { valor: '35', rotulo: 'especialistas (ilustrativo)' },
      { valor: '99,9%', rotulo: 'disponibilidade (ilustrativo)' },
    ],
  },

  depoimentos: {
    rotulo: 'Clientes',
    titulo: 'O que dizem sobre a Orbitalis',
    subtitulo: 'Depoimentos fictícios, criados para demonstração.',
    itens: [
      {
        nome: 'Marina Duarte',
        cargo: 'CTO, Varejo Exemplo S.A. (fictício)',
        texto: 'Em três meses saímos de planilhas para um painel em tempo real. A equipe entendeu o negócio antes de escrever a primeira linha de código.',
        nota: 5,
      },
      {
        nome: 'Rafael Monteiro',
        cargo: 'Diretor de Operações, Logística Modelo (fictício)',
        texto: 'A migração para a nuvem reduziu nossos custos de infraestrutura e acabou com as paradas no fim do mês.',
        nota: 5,
      },
      {
        nome: 'Camila Tavares',
        cargo: 'Fundadora, Saúde Digital Demo (fictício)',
        texto: 'O assistente com IA passou a responder metade dos atendimentos, com qualidade e segurança.',
        nota: 5,
      },
    ],
  },

  chamada: {
    titulo: 'Pronto para tirar seu projeto do chão?',
    texto: 'Agende um diagnóstico gratuito e receba um plano de ação em até 48 horas.',
    cta: { texto: 'Agendar diagnóstico', href: '#contato' },
  },

  faq: {
    rotulo: 'FAQ',
    titulo: 'Perguntas frequentes',
    itens: [
      {
        pergunta: 'Esta empresa existe?',
        resposta: 'Não. A Orbitalis é fictícia e este site é uma demonstração do modelo landing-page. Nenhum contato será respondido.',
      },
      {
        pergunta: 'Como funciona o diagnóstico gratuito?',
        resposta: 'Uma conversa de 45 minutos para entender o desafio, seguida de um plano de ação com escopo, prazo e investimento estimados.',
      },
      {
        pergunta: 'Vocês trabalham com empresas de qualquer porte?',
        resposta: 'Sim. Os projetos são dimensionados para startups, médias empresas e grandes operações.',
      },
      {
        pergunta: 'Como é feito o acompanhamento do projeto?',
        resposta: 'Reuniões quinzenais de demonstração, painel de progresso compartilhado e um gerente dedicado.',
      },
    ],
  },

  contato: {
    rotulo: 'Contato',
    titulo: 'Vamos conversar sobre o seu projeto',
    subtitulo: 'Formulário de demonstração: os dados não são enviados a nenhuma empresa real.',
    formulario: {
      telefone: 'obrigatorio',
      mensagem: 'opcional',
      textoBotao: 'Solicitar diagnóstico',
      mensagemSucesso: 'Recebido! (Demonstração: nenhuma empresa real entrará em contato.)',
      textoConsentimento: 'Entendo que este é um site de demonstração e concordo com o uso dos dados conforme a política de privacidade.',
    },
  },

  rodape: {
    descricao:
      'Orbitalis é uma empresa fictícia. Este site é uma demonstração do modelo landing-page e todos os dados são ilustrativos.',
    colunas: [
      {
        titulo: 'Soluções',
        links: [
          { texto: 'Software sob medida', href: '#servicos' },
          { texto: 'Nuvem e DevOps', href: '#servicos' },
          { texto: 'Dados e IA', href: '#servicos' },
        ],
      },
      {
        titulo: 'Empresa',
        links: [
          { texto: 'Sobre', href: '#sobre' },
          { texto: 'Contato', href: '#contato' },
          { texto: 'Privacidade', href: '/privacidade' },
        ],
      },
    ],
    credito: null,
  },
}
