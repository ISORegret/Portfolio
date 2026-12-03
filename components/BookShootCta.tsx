import Link from 'next/link'

type Props = {
  className?: string
  variant?: 'gold' | 'line'
}

export default function BookShootCta({ className = '', variant = 'gold' }: Props) {
  const btn = variant === 'gold' ? 'btn btn-gold' : 'btn btn-line'
  return (
    <Link href="/#contact" className={`${btn} ${className}`.trim()}>
      Book a shoot
    </Link>
  )
}