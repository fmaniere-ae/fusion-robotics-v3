import Link from 'next/link'

type Props = {
  title: string
}

export default function Header({ title }: Props) {
  return (
    <header>
      <Link href="/">
        <strong>{title}</strong>
      </Link>
    </header>
  )
}
