import { type NextRequest, NextResponse } from "next/server"
import { pool } from "@/lib/db"

export const dynamic = "force-dynamic"

export async function GET(request: NextRequest) {
  console.log("[v0] Get member info API called")

  try {
    const { searchParams } = new URL(request.url)
    const email = searchParams.get("email")

    if (!email) {
      console.log("[v0] Missing email parameter")
      return NextResponse.json({ error: "缺少電子信箱參數" }, { status: 400 })
    }

    console.log("[v0] Fetching member info for email:", email)
    const [users]: any = await pool.query(
      "SELECT account_id, name, email, phone, birthday FROM users WHERE email = ?",
      [email],
    )

    if (users.length === 0) {
      console.log("[v0] Member not found")
      return NextResponse.json({ error: "找不到會員資料" }, { status: 404 })
    }

    console.log("[v0] Member info retrieved successfully")
    return NextResponse.json({
      success: true,
      data: users[0],
    })
  } catch (error) {
    console.error("[v0] Get member info error:", error)
    return NextResponse.json({ error: "取得資料失敗，請稍後再試" }, { status: 500 })
  }
}