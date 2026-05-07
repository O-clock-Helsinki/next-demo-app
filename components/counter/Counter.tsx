"use client"
import { useState } from "react"

//En notant use client je decide de rendre client tout le composant
// PAs d'infos sensibles !!!!
export default function Counter() {
  const [count, setCount] = useState(0)
  return <button onClick={() => setCount((prev) => prev + 1)}>{count}</button>
}
