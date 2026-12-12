import { motion } from 'motion/react'
import { Icone } from '@/componentes/ui/Icone'
import { conteudo } from '@/config/conteudo'
import { linkWhatsAppPadrao, whatsappAtivo } from '@/lib/whatsapp'

/** Botão fixo de WhatsApp no canto da tela (conteudo.ts > whatsapp.botaoFlutuante). */
export function BotaoWhatsAppFlutuante() {
  if (!whatsappAtivo || !conteudo.whatsapp.botaoFlutuante) return null

  return (
    <motion.a
      href={linkWhatsAppPadrao()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Conversar no WhatsApp (abre em nova aba)"
      initial={{ opacity: 0, scale: 0.6 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1, type: 'spring', stiffness: 260, damping: 20 }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.95 }}
      className="fixed right-4 bottom-4 z-50 inline-flex size-14 items-center justify-center rounded-full bg-[#15803d] text-white shadow-lg shadow-black/20 sm:right-6 sm:bottom-6 sm:size-16"
    >
      <Icone nome="whatsapp" className="size-7 sm:size-8" />
    </motion.a>
  )
}
