import { NextResponse } from "next/server"

export function GET(req, res) {
  const object = {
    title: "demo-react",
  }
  return NextResponse.json(object)
}
