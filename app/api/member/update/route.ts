import { type NextRequest, NextResponse } from "next/server"
import { pool } from "@/lib/db"

export const dynamic = "force-dynamic"

export async function POST(request: NextRequest) {
  console.log("[v0] Member update API called")

  try {
    const body = await request.json()
    console.log("[v0] Request body:", body)

    const { account_id, name, email, phone, birthday } = body

    if (!account_id || !name || !email || !phone || !birthday) {
      console.log("[v0] Missing required fields")
      return NextResponse.json({ error: "請填寫所有欄位" }, { status: 400 })
    }

    // Validate phone format
    const phoneRegex = /^09\d{8}$/
    if (!phoneRegex.test(phone)) {
      console.log("[v0] Invalid phone format")
      return NextResponse.json({ error: "請符合要求的格式 (09xxxxxxxx)" }, { status: 400 })
    }

    console.log("[v0] Updating member info in database")
    const [result]: any = await pool.query(
      "UPDATE users SET name = ?, email = ?, phone = ?, birthday = ? WHERE account_id = ?",
      [name, email, phone, birthday, account_id],
    )

    if (result.affectedRows === 0) {
      console.log("[v0] Member not found")
      return NextResponse.json({ error: "找不到會員資料" }, { status: 404 })
    }

    console.log("[v0] Member update successful")
    return NextResponse.json({
      success: true,
      message: "資料更改成功",
    })
  } catch (error) {
    console.error("[v0] Member update error:", error)
    return NextResponse.json({ error: "更新失敗，請稍後再試" }, { status: 500 })
  }
}
