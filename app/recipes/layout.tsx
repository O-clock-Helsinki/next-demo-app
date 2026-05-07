import Link from "next/link"
import { Children } from "react"

export default function RecipeLayout({ children }) {
  return (
    <section>
      <nav>
        <li>
          <Link href="recipes/cookies-beurre-de-cacahuete">
            Recette du jour : Les cookies !
          </Link>
        </li>
      </nav>
      {children}
    </section>
  )
}
