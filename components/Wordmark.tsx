import Link from 'next/link'

type Props = { href?: string; className?: string; onClick?: () => void }

export function Logo({ size }: { size?: number }) {
  return (
    <span className="logo" style={size ? { fontSize: size } : undefined}>
      <span className="d">ISO</span>
      <span className="s">
        <span className="red">R</span>egret
      </span>
    </span>
  )
}

export default function Wordmark({ href = '/', className = '', onClick }: Props) {
  return (
    <Link href={href} onClick={onClick} className={`wordmark ${className}`} aria-label="ISO Regret home">
      <Logo />
    </Link>
  )
}
