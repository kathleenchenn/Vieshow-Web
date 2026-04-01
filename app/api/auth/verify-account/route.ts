import { type NextRequest, NextResponse } from "next/server"
import { pool } from "@/lib/db"

export const dynamic = "force-dynamic"

export async function POST(request: NextRequest) {
  console.log("[v0] Verify account API called")

  try {
    const body = await request.json()
    console.log("[v0] Request body:", body)

    const { accountId, email, phone } = body

    if (!accountId || !email || !phone) {
      console.log("[v0] Missing required fields")
      return NextResponse.json({ error: "請填寫所有欄位" }, { status: 400 })
    }

    console.log("[v0] Querying database with:", { accountId, email, phone })
    const [users]: any = await pool.query("SELECT * FROM users WHERE account_id = ? AND email = ? AND phone = ?", [
      accountId,
      email,
      phone,
    ])

    console.log("[v0] Query result:", users.length, "users found")

    if (users.length === 0) {
      return NextResponse.json({ error: "帳號資訊不符，請檢查您的帳號、信箱和手機號碼" }, { status: 404 })
    }

    return NextResponse.json({
      success: true,
      message: "帳號驗證成功",
    })
  } catch (error) {
    console.error("[v0] Verify account error:", error)
    return NextResponse.json({ error: "驗證失敗，請稍後再試" }, { status: 500 })
  }
}
