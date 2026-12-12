import { conteudo } from '@/config/conteudo'

/** Link oficial de clique para conversar (https://wa.me/<número>?text=<mensagem>). */
export function linkWhatsApp(numero: string, mensagem?: string): string {
  const digitos = numero.replace(/\D/g, '')
  const base = `https://wa.me/${digitos}`
  return mensagem ? `${base}?text=${encodeURIComponent(mensagem)}` : base
}

/** true quando há número de WhatsApp configurado em conteudo.ts. */
export const whatsappAtivo = conteudo.whatsapp.numero.replace(/\D/g, '').length > 0

/** Link com o número do cliente e a mensagem padrão (ou outra mensagem). */
export function linkWhatsAppPadrao(mensagem: string = conteudo.whatsapp.mensagemPadrao): string {
  return linkWhatsApp(conteudo.whatsapp.numero, mensagem)
}
