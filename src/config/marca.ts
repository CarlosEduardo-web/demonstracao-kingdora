// ============================================================================
// IDENTIDADE VISUAL — ORBITALIS TECNOLOGIA (EMPRESA FICTÍCIA, DEMONSTRAÇÃO)
// Projeto demonstrativo do modelo landing-page. Marca, cores e logotipo
// foram criados apenas para este teste e não representam empresa real.
// ============================================================================
import type { Marca } from './tipos.ts'

export const marca: Marca = {
  nome: 'Orbitalis',

  logo: {
    src: '/marca/logo.svg',
    alt: 'Orbitalis',
    largura: 32,
    altura: 32,
    mostrarNomeAoLado: true,
  },

  favicon: '/marca/favicon.svg',

  // Ciano elétrico + verde-esmeralda sobre fundo escuro: visual técnico e sofisticado
  cores: {
    primaria: '#22d3ee',
    destaque: '#34d399',
    textoSobrePrimaria: 'auto',
    textoSobreDestaque: 'auto',
  },

  fontes: {
    titulos: { nome: 'Space Grotesk', pesos: [500, 700] },
    texto: { nome: 'Inter', pesos: [400, 500, 600] },
  },

  estilo: {
    arredondamento: 'arredondado',
    botoes: 'pilula',
    sombras: 'marcadas',
    tema: 'escuro',
  },
}
