import Image from "next/image"
import Link from "next/link"

export default async function Recipes() {
  const url = "http://localhost:3001/api/recipes"
  const response = await fetch(url)
  const recipes = await response.json()
  console.log(recipes)
  return (
    <main>
      <h1>Toutes nos recettes</h1>
      {recipes.length > 0 ? (
        <ul>
          {recipes.map((recipe) => (
            <li key={recipe.id}>
              <Link href={`/recipes/${recipe.slug}`}>
                <article>
                  <h2>{recipe.title}</h2>
                  <Image
                    src={recipe.thumbnail}
                    alt={recipe.title}
                    width={500}
                    height={500}
                  />
                </article>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <p>Pas de recettes dispo</p>
      )}
    </main>
  )
}
