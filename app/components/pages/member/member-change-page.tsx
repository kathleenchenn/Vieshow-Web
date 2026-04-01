"use client"

import type React from "react"
import { useState, useEffect } from "react"

interface MemberInfo {
  account_id: string
  name: string
  email: string
  phone: string
  birthday: string
}
interface User {
  accountId: string
  email: string
  name?: string
}


interface MemberChangePageProps {
  onBack: () => void
  currentUser: User | null
  onLogout: () => void   // ← REQUIRED
}


const checkPhoneFormat = (phone: string) => {
  const phoneRegex = /^09\d{8}$/
  if (!phoneRegex.test(phone)) {
    return { valid: false, msg: "請符合要求的格式 (09xxxxxxxx)" }
  }
  return { valid: true, msg: "" }
}

export default function MemberChangePage({ onBack, currentUser, onLogout }: MemberChangePageProps) {
  const [memberInfo, setMemberInfo] = useState<MemberInfo | null>(null)
  const [formData, setFormData] = useState<MemberInfo | null>(null)
  const [isEditing, setIsEditing] = useState(false)
  const [errorMsg, setErrorMsg] = useState("")
  const [successMsg, setSuccessMsg] = useState("")
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchMemberInfo = async () => {
      if (!currentUser?.email) {
        setErrorMsg("請先登入")
        setLoading(false)
        return
      }

      try {
        console.log("[v0] Fetching member info for:", currentUser.email)
        const response = await fetch(`/api/member/info?email=${encodeURIComponent(currentUser.email)}`)

        const contentType = response.headers.get("content-type")
        console.log("[v0] Response content type:", contentType)
        console.log("[v0] Response status:", response.status)

        if (!contentType || !contentType.includes("application/json")) {
          const text = await response.text()
          console.error("[v0] Non-JSON response:", text.substring(0, 200))
          setErrorMsg("伺服器錯誤，請檢查終端機錯誤訊息")
          setLoading(false)
          return
        }

        const data = await response.json()

        if (data.success) {
          console.log("[v0] Member info loaded:", data.data)
          setMemberInfo(data.data)
          setFormData(data.data)
        } else {
          setErrorMsg(data.error || "取得資料失敗")
        }
      } catch (error) {
        console.error("[v0] Fetch member info error:", error)
        setErrorMsg("載入資料失敗，請稍後再試")
      } finally {
        setLoading(false)
      }
    }

    fetchMemberInfo()
  }, [currentUser])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => (prev ? { ...prev, [name]: value } : null))
  }
  
  const handleLogout = () => {
  // Clear tokens, localStorage, redirect, whatever your logout logic is
  console.log("Logged out");
};


  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setErrorMsg("")
    setSuccessMsg("")

    if (!formData) return

    const phoneCheck = checkPhoneFormat(formData.phone)
    if (!phoneCheck.valid) {
      setErrorMsg(phoneCheck.msg)
      return
    }

    try {
      console.log("[v0] Submitting member update:", formData)
      const response = await fetch("/api/member/update", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      })

      const data = await response.json()

      if (data.success) {
        console.log("[v0] Member update successful")
        setMemberInfo(formData)
        setIsEditing(false)
        setSuccessMsg(data.message || "資料更改成功，請重新登入")

        setTimeout(() => {
          onLogout()
        }, 2000)
      } else {
        setErrorMsg(data.error || "更新失敗")
      }
    } catch (error) {
      console.error("[v0] Submit error:", error)
      setErrorMsg("更新失敗，請稍後再試")
    }
  }

  if (loading) return <div className="loading-text">載入中...</div>
  if (!memberInfo || !formData) return <div className="loading-text">無法載入會員資料</div>

  return (
    <div className="member-change-page">
      <div className="page-header">
        <button onClick={onBack} className="back-btn">
          ← 返回會員頁
        </button>
        <h2 className="page-title-text">會員資料變更</h2>
      </div>

      {successMsg && <div className="alert success">{successMsg}</div>}
      {errorMsg && <div className="alert error">{errorMsg}</div>}

      <div className="profile-card">
        {!isEditing ? (
          <div className="view-mode">
            <div className="info-row">
              <label>會員編號:</label>
              <span>{memberInfo.account_id}</span>
            </div>
            <div className="info-row">
              <label>姓名:</label>
              <span>{memberInfo.name}</span>
            </div>
            <div className="info-row">
              <label>生日:</label>
              <span>{memberInfo.birthday}</span>
            </div>
            <div className="info-row">
              <label>電子信箱:</label>
              <span>{memberInfo.email}</span>
            </div>
            <div className="info-row">
              <label>手機號碼:</label>
              <span>{memberInfo.phone}</span>
            </div>

            <button className="action-btn edit" onClick={() => setIsEditing(true)}>
              修改資料
            </button>
          </div>
        ) : (
          <form className="edit-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label>會員編號 (不可修改)</label>
              <input type="text" value={formData.account_id} disabled className="disabled-input" />
            </div>

            <div className="form-group">
              <label>姓名</label>
              <input type="text" name="name" value={formData.name} onChange={handleChange} required />
            </div>

            <div className="form-group">
              <label>生日</label>
              <input type="date" name="birthday" value={formData.birthday} onChange={handleChange} required />
            </div>

            <div className="form-group">
              <label>電子信箱</label>
              <input type="email" name="email" value={formData.email} onChange={handleChange} required />
            </div>

            <div className="form-group">
              <label>手機號碼</label>
              <input
                type="text"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="09xxxxxxxx"
                required
              />
              <small>格式範例: 0912345678</small>
            </div>

            <div className="button-group">
              <button type="button" className="action-btn cancel" onClick={() => setIsEditing(false)}>
                取消
              </button>
              <button type="submit" className="action-btn save">
                儲存變更
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  )
}
