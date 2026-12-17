import { NextResponse } from "next/server"
const unavailable = () => NextResponse.json({ message: "Chat is not enabled. Please contact Gerald by email." }, { status: 404 })
export const GET = unavailable
export const POST = unavailable
export const DELETE = unavailable
