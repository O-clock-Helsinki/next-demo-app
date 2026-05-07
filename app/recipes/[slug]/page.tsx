import Counter from "@/components/counter/Counter"

export default async function Detail({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  //De ICI
  const url = "http://localhost:3001/api/recipes"
  const { slug } = await params
  const response = await fetch(`${url}/${slug}`)
  const recipe = await response.json()
  //Jusque ICI
  //Coté serveur = safe ! AUCUN UTILISATEUR NE VERRA CE CODE
  return (
    <main>
      {recipe ? (
        <>
          <h1>Recette : {recipe.title}</h1>
          <img src={recipe.thumbnail} alt={recipe.title} />
        </>
      ) : (
        <h1>Aucune recette trouvée pour : {slug}</h1>
      )}
      {/* Le counter est en client side (généré après le premier rendu) */}
      <Counter />
    </main>
  )
}
