import { cn } from '@/lib/utils'

interface KsaDropIconProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  className?: string
}

export function KsaDropIcon({ className, ...props }: KsaDropIconProps) {
  return (
    <img
      src='/images/ksa-drop-icon-hq.png'
      alt='KSA Drop'
      className={cn('size-4 object-contain', className)}
      {...props}
    />
  )
}
