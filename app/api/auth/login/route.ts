import { type NextRequest, NextResponse } from "next/server"
import { pool } from "@/lib/db"
import bcrypt from "bcryptjs"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { accountId, password } = body

    // 驗證必填欄位 (Validate required fields)
    if (!accountId || !password) {
      return NextResponse.json({ error: "請輸入帳號和密碼" }, { status: 400 })
    }

    // 查詢使用者 (Query user)
    const [users]: any = await pool.query("SELECT * FROM users WHERE account_id = ? OR email = ?", [
      accountId,
      accountId,
    ])

    if (users.length === 0) {
      return NextResponse.json({ error: "帳號或密碼錯誤" }, { status: 401 })
    }

    const user = users[0]

    // 驗證密碼 (Verify password)
    const isValidPassword = await bcrypt.compare(password, user.password)

    if (!isValidPassword) {
      return NextResponse.json({ error: "帳號或密碼錯誤" }, { status: 401 })
    }

    // 返回使用者資料（不包含密碼） (Return user data without password)
    return NextResponse.json({
      success: true,
      user: {
        id: user.id,
        accountId: user.account_id,
        name: user.name,
        email: user.email,
        phone: user.phone,
      },
    })
  } catch (error) {
    console.error("Login error:", error)
    return NextResponse.json({ error: "登入失敗，請稍後再試" }, { status: 500 })
  }
}
