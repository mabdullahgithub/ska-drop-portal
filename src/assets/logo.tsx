import { cn } from '@/lib/utils'

interface LogoProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  className?: string
}

export function Logo({ className, ...props }: LogoProps) {
  return (
    <>
      {/* Light mode: all-orange logo */}
      <img
        src='/images/ksa-drop-logo.png'
        alt='KSA Drop'
        className={cn('h-8 w-auto object-contain dark:hidden', className)}
        {...props}
      />
      {/* Dark mode: all-white logo */}
      <img
        src='/images/ksa-drop-logo-white.png'
        alt='KSA Drop'
        className={cn('hidden h-8 w-auto object-contain dark:block', className)}
        {...props}
      />
    </>
  )
}
