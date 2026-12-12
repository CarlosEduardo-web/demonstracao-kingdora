import { motion, type HTMLMotionProps } from 'motion/react'

type RevelarProps = HTMLMotionProps<'div'> & {
  /** Atraso em segundos (útil para animar itens em sequência). */
  atraso?: number
}

/**
 * Faz o conteúdo surgir suavemente quando entra na tela.
 * Com "reduzir movimento" ativo no sistema, o deslocamento é desligado
 * (MotionConfig reducedMotion="user" no layout) e só o fade permanece.
 */
export function Revelar({ atraso = 0, children, ...props }: RevelarProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: atraso }}
      {...props}
    >
      {children}
    </motion.div>
  )
}
