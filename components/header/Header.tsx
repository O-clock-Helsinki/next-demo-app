import Link from "next/link"

export default function Header() {
  return (
    <header>
      <Link href="/">Welcome to My Macaron shop</Link>
      <nav>
        <ul>
          <li>
            <Link href="/a-propos">à propos</Link>
          </li>
          <li>
            <Link href="/contact">contact</Link>
          </li>
          <li>
            <Link href="/recipes">recettes</Link>
          </li>
        </ul>
      </nav>
    </header>
  )
}
