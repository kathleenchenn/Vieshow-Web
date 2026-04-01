import mysql from "mysql2/promise"

// 創建資料庫連接池 (Create database connection pool)
export const pool = mysql.createPool({
  host: "localhost",
  user: "root", // 預設 XAMPP 使用者名稱 (Default XAMPP username)
  password: "", // 預設 XAMPP 沒有密碼 (Default XAMPP has no password)
  database: "ticket_system",
  port: 3307, // Changed port from 3306 to 3307 to avoid port conflict
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
})

// 測試連接 (Test connection)
export async function testConnection() {
  try {
    const connection = await pool.getConnection()
    console.log("✅ Database connected successfully")
    connection.release()
    return true
  } catch (error) {
    console.error("❌ Database connection failed:", error)
    return false
  }
}
