"use client"

import type React from "react"

import { useState } from "react"

interface LoginFormProps {
  onRegisterClick: () => void
  onBackClick: () => void
  onLoginSuccess: (user: { accountId: string; email: string; name?: string; phone?: string }) => void
  onForgotPasswordClick: () => void
}

export default function LoginForm({
  onRegisterClick,
  onBackClick,
  onLoginSuccess,
  onForgotPasswordClick,
}: LoginFormProps) {
  const [account, setAccount] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    if (!account || !password) {
      setError("帳號和密碼為必填項目")
      return
    }

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          accountId: account, // Changed from 'account' to 'accountId'
          password,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        setError(data.error || "登入失敗")
        return
      }

      localStorage.setItem("currentUser", JSON.stringify(data.user))
      onLoginSuccess(data.user)
    } catch (err) {
      console.error("Login error:", err)
      setError("連線錯誤，請檢查網路或伺服器狀態")
    }
  }

  return (
    <form onSubmit={handleLogin} className="login-form">
      <h2 className="form-title">輸入基本資料</h2>

      {error && <div className="error-message">{error}</div>}

      <div className="form-group">
        <label className="form-label">帳號 / 身分證字號</label>
        <input type="text" className="form-input" value={account} onChange={(e) => setAccount(e.target.value)} />
      </div>

      <div className="form-group">
        <label className="form-label">密碼</label>
        <input type="password" className="form-input" value={password} onChange={(e) => setPassword(e.target.value)} />
      </div>

      <button type="submit" className="login-btn">
        登入
      </button>

      <div className="button-group">
        <button type="button" className="secondary-btn" onClick={onForgotPasswordClick}>
          忘記密碼
        </button>
        <button type="button" className="secondary-btn" onClick={onRegisterClick}>
          註冊
        </button>
      </div>
    </form>
  )
}
