import { type NextRequest, NextResponse } from "next/server"
import { pool } from "@/lib/db"
import bcrypt from "bcryptjs"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { accountId, name, birthday, phone, email, password } = body

    // 驗證必填欄位 (Validate required fields)
    if (!accountId || !name || !birthday || !phone || !email || !password) {
      return NextResponse.json({ error: "所有欄位都是必填的" }, { status: 400 })
    }

    // 檢查帳號或信箱是否已存在 (Check if account or email already exists)
    const [existing]: any = await pool.query("SELECT * FROM users WHERE account_id = ? OR email = ?", [
      accountId,
      email,
    ])

    if (existing.length > 0) {
      return NextResponse.json({ error: "帳號或信箱已被註冊" }, { status: 409 })
    }

    // 加密密碼 (Hash password)
    const hashedPassword = await bcrypt.hash(password, 10)

    // 插入新使用者 (Insert new user)
    const [result]: any = await pool.query(
      "INSERT INTO users (account_id, name, birthday, phone, email, password) VALUES (?, ?, ?, ?, ?, ?)",
      [accountId, name, birthday, phone, email, hashedPassword],
    )

    return NextResponse.json({
      success: true,
      message: "註冊成功",
      userId: result.insertId,
    })
  } catch (error) {
    console.error("Registration error:", error)
    return NextResponse.json({ error: "註冊失敗，請稍後再試" }, { status: 500 })
  }
}
