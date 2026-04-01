"use client"

import { useState, useEffect } from "react"

interface AccountPageProps {
  onBack: () => void
  currentUser: { accountId: string; email: string; name?: string; phone?: string } | null
}

interface UserInfo {
  account_id: string
  name: string
  birthday: string
  phone: string
  email: string
}

export default function AccountPage({ onBack, currentUser }: AccountPageProps) {
  const [userInfo, setUserInfo] = useState<UserInfo | null>(null)
  const [loading, setLoading] = useState(true)
  const [errorMsg, setErrorMsg] = useState("")

  useEffect(() => {
    const fetchUserInfo = async () => {
      if (!currentUser?.email) {
        setErrorMsg("找不到使用者資料")
        setLoading(false)
        return
      }

      try {
        const response = await fetch(`/api/member/info?email=${encodeURIComponent(currentUser.email)}`)

        if (!response.ok) {
          setErrorMsg("無法載入個人資料")
          setLoading(false)
          return
        }

        const data = await response.json()

        if (data.success && data.data) {
          setUserInfo(data.data)
        } else {
          setErrorMsg(data.error || "無法載入個人資料")
        }
      } catch (error) {
        console.error("[v0] Fetch user info error:", error)
        setErrorMsg("載入資料時發生錯誤")
      } finally {
        setLoading(false)
      }
    }

    fetchUserInfo()
  }, [currentUser])

  return (
    <div className="account-page">
      <header className="page-header">
        <button onClick={onBack} className="back-btn">
          ← 返回首頁
        </button>
        <h1>個人資料</h1>
      </header>

      <div className="page-content">
        {loading ? (
          <p>載入中...</p>
        ) : errorMsg ? (
          <p className="error-message">{errorMsg}</p>
        ) : userInfo ? (
          <div className="account-info-card">
            <div className="info-row">
              <label>帳號 / 身分證字號</label>
              <span>{userInfo.account_id}</span>
            </div>
            <div className="info-row">
              <label>姓名</label>
              <span>{userInfo.name}</span>
            </div>
            <div className="info-row">
              <label>生日</label>
              <span>{userInfo.birthday}</span>
            </div>
            <div className="info-row">
              <label>手機號碼</label>
              <span>{userInfo.phone}</span>
            </div>
            <div className="info-row">
              <label>電子郵件</label>
              <span>{userInfo.email}</span>
            </div>
          </div>
        ) : (
          <p>無法載入個人資料</p>
        )}
      </div>
    </div>
  )
}
