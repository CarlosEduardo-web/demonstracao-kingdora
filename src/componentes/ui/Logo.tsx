import { marca } from '@/config/marca'
import { cn } from '@/lib/cn'

/** Logotipo e/ou nome da marca, conforme src/config/marca.ts. */
export function Logo({ className }: { className?: string }) {
  const { logo, nome } = marca
  const mostrarNome = !logo || logo.mostrarNomeAoLado

  return (
    <span className={cn('flex items-center gap-2.5', className)}>
      {logo && (
        <img
          src={logo.src}
          // Se o nome aparece ao lado, a imagem é decorativa (evita leitura duplicada)
          alt={mostrarNome ? '' : logo.alt}
          width={logo.largura}
          height={logo.altura}
          className="h-8 w-auto"
        />
      )}
      {mostrarNome && <span className="font-titulo text-lg font-bold tracking-tight">{nome}</span>}
    </span>
  )
}
