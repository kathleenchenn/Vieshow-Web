import { type NextRequest, NextResponse } from "next/server"
import { pool } from "@/lib/db"
import bcrypt from "bcryptjs"

export const dynamic = "force-dynamic"

export async function POST(request: NextRequest) {
  console.log("[v0] Reset password API called")

  try {
    const body = await request.json()
    console.log("[v0] Request body:", { ...body, newPassword: "[HIDDEN]" })

    const { accountId, email, phone, newPassword } = body

    if (!accountId || !email || !phone || !newPassword) {
      console.log("[v0] Missing required fields")
      return NextResponse.json({ error: "請填寫所有欄位" }, { status: 400 })
    }

    console.log("[v0] Verifying account before reset")
    const [users]: any = await pool.query("SELECT * FROM users WHERE account_id = ? AND email = ? AND phone = ?", [
      accountId,
      email,
      phone,
    ])

    console.log("[v0] Verification result:", users.length, "users found")

    if (users.length === 0) {
      return NextResponse.json({ error: "帳號資訊不符" }, { status: 404 })
    }

    console.log("[v0] Hashing new password")
    const hashedPassword = await bcrypt.hash(newPassword, 10)

    console.log("[v0] Updating password in database")
    await pool.query("UPDATE users SET password = ? WHERE account_id = ?", [hashedPassword, accountId])

    console.log("[v0] Password reset successful")
    return NextResponse.json({
      success: true,
      message: "密碼重設成功",
    })
  } catch (error) {
    console.error("[v0] Reset password error:", error)
    return NextResponse.json({ error: "重設失敗，請稍後再試" }, { status: 500 })
  }
}
