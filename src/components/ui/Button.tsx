import type { AnchorHTMLAttributes } from 'react'

type ButtonVariant = 'outline' | 'filled'

type ButtonProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: ButtonVariant
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  outline: 'border border-primary text-primary hover:bg-primary hover:text-black',
  filled: 'bg-primary-light text-black hover:bg-primary',
}

// Link styled as a button
function Button({ variant = 'filled', className = '', children, ...props }: ButtonProps) {
  return (
    <a
      className={`inline-block rounded-xl px-5 py-2.5 text-base transition-colors ${VARIANT_CLASSES[variant]} ${className}`}
      {...props}
    >
      {children}
    </a>
  )
}

export default Button
