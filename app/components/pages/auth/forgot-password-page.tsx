"use client"

import type React from "react"

import { useState } from "react"
import NavigationHeader from "../../ui/navigation-header"

interface ForgotPasswordPageProps {
  onBackToLogin: () => void
}

export default function ForgotPasswordPage({ onBackToLogin }: ForgotPasswordPageProps) {
  const [step, setStep] = useState(1)
  const [accountId, setAccountId] = useState("")
  const [email, setEmail] = useState("")
  const [phone, setPhone] = useState("")
  const [newPassword, setNewPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")

  // Step 1: Verify account exists and matches email + phone
  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    console.log("[v0] Starting account verification...")
    console.log("[v0] Data:", { accountId, email, phone })

    if (!accountId || !email || !phone) {
      setError("請填寫所有欄位")
      return
    }

    try {
      const response = await fetch("/api/auth/verify-account", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ accountId, email, phone }),
      })

      console.log("[v0] Response status:", response.status)
      console.log("[v0] Response headers:", response.headers.get("content-type"))

      const data = await response.json()
      console.log("[v0] Response data:", data)

      if (!response.ok) {
        setError(data.error || "驗證失敗")
        return
      }

      // Move to password reset step
      console.log("[v0] Verification successful, moving to step 2")
      setStep(2)
    } catch (err) {
      console.error("[v0] Verification error:", err)
      setError("連線錯誤，請確認伺服器正在運行並重新啟動 (npm run dev)")
    }
  }

  // Step 2: Reset password
  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    console.log("[v0] Starting password reset...")
    console.log("[v0] Data:", { accountId, email, phone, passwordLength: newPassword.length })

    if (!newPassword || !confirmPassword) {
      setError("請填寫所有欄位")
      return
    }

    if (newPassword.length < 8) {
      setError("密碼至少需要8個字符")
      return
    }

    if (newPassword !== confirmPassword) {
      setError("兩次密碼輸入不一致")
      return
    }

    try {
      const response = await fetch("/api/auth/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ accountId, email, phone, newPassword }),
      })

      console.log("[v0] Response status:", response.status)
      console.log("[v0] Response headers:", response.headers.get("content-type"))

      const data = await response.json()
      console.log("[v0] Response data:", data)

      if (!response.ok) {
        setError(data.error || "重設失敗")
        return
      }

      console.log("[v0] Password reset successful!")
      setSuccess("密碼重設成功！正在返回登入頁面...")
      setTimeout(() => {
        onBackToLogin()
      }, 2000)
    } catch (err) {
      console.error("[v0] Reset password error:", err)
      setError("連線錯誤，請確認伺服器正在運行並重新啟動 (npm run dev)")
    }
  }

  return (
    <>
      <NavigationHeader />
      <div className="login-page">
        <div className="login-container">
          <div className="login-form">
            {step === 1 ? (
              <>
                <h2 className="form-title">忘記密碼</h2>
                <p style={{ textAlign: "center", marginBottom: "20px", color: "#666" }}>
                  請輸入您的帳號、電子郵件和手機號碼以驗證身份
                </p>

                {error && <div className="error-message">{error}</div>}

                <form onSubmit={handleVerify}>
                  <div className="form-group">
                    <label className="form-label">帳號 / 身分證字號</label>
                    <input
                      type="text"
                      className="form-input"
                      value={accountId}
                      onChange={(e) => setAccountId(e.target.value)}
                      placeholder="輸入帳號或身分證字號"
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">電子郵件</label>
                    <input
                      type="email"
                      className="form-input"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="your@email.com"
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">手機號碼</label>
                    <input
                      type="tel"
                      className="form-input"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="09xxxxxxxx"
                    />
                  </div>

                  <button type="submit" className="login-btn">
                    驗證
                  </button>

                  <div className="button-group">
                    <button type="button" className="secondary-btn" onClick={onBackToLogin}>
                      返回登入
                    </button>
                  </div>
                </form>
              </>
            ) : (
              <>
                <h2 className="form-title">重設密碼</h2>
                <p style={{ textAlign: "center", marginBottom: "20px", color: "#666" }}>請輸入您的新密碼</p>

                {error && <div className="error-message">{error}</div>}
                {success && <div className="success-message">{success}</div>}

                <form onSubmit={handleResetPassword}>
                  <div className="form-group">
                    <label className="form-label">新密碼（至少8個字符）</label>
                    <input
                      type="password"
                      className="form-input"
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      placeholder="請輸入新密碼"
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">確認新密碼</label>
                    <input
                      type="password"
                      className="form-input"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="再輸入一次新密碼"
                    />
                  </div>

                  <button type="submit" className="login-btn">
                    重設密碼
                  </button>

                  <div className="button-group">
                    <button type="button" className="secondary-btn" onClick={() => setStep(1)}>
                      返回
                    </button>
                  </div>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </>
  )
}
