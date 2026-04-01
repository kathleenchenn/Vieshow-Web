"use client"

import type React from "react"

import { useState } from "react"

interface User {
  accountId: string
  email: string
  name: string
  phone: string
}

interface RegistrationPageProps {
  onBackToLogin: () => void
  onBackToHome: () => void
  onRegisterSuccess: (user: User) => void
}

export default function RegistrationPage({ onBackToLogin, onBackToHome, onRegisterSuccess }: RegistrationPageProps) {
  const [currentStep, setCurrentStep] = useState<number>(1)
  const [formData, setFormData] = useState({
    idNumber: "",
    firstName: "",
    lastName: "",
    birthDate: "",
    phone: "",
    phoneConfirm: "",
    email: "",
    emailConfirm: "",
    password: "",
    passwordConfirm: "",
  })
  const [agreedToTerms, setAgreedToTerms] = useState<boolean>(false)
  const [errorMessage, setErrorMessage] = useState<string>("")

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    setErrorMessage("")
  }

  // S1 - Main Sign Up Page
  const renderStep1 = () => (
    <div className="registration-container">
      <h1 className="form-title">申請會員注意事項</h1>
      <div className="registration-notice">
        <p>• 線上購票需要註冊會員帳號</p>
        <p>• 請提供真實個人資訊</p>
        <p>• 密碼需要至少8個字符</p>
        <p>• 手機與信箱將用於訂票確認</p>
      </div>
      <div className="button-group">
        <button className="secondary-btn" onClick={onBackToLogin}>
          返回登入
        </button>
        <button className="login-btn" onClick={() => setCurrentStep(2)}>
          立即加入
        </button>
      </div>
    </div>
  )

  // S2 - Terms and Conditions
  const renderStep2 = () => (
    <div className="registration-container">
      <h2 className="form-title">會員條款與隱私權政策</h2>
      <div className="terms-box">
        <h3>使用條款</h3>
        <p>本網站提供線上購票服務。使用者同意遵守所有適用法律與本條款。 使用者保證所提供之個人資訊真實、準確且完整。</p>
        <h3>隱私權政策</h3>
        <p>您的個人資訊將僅用於訂票、行銷通知與客戶服務。 我們承諾保護您的隱私，不會將資訊出售給第三方。</p>
      </div>
      <div className="checkbox-group">
        <input
          type="checkbox"
          id="agreeTerms"
          checked={agreedToTerms}
          onChange={(e) => setAgreedToTerms(e.target.checked)}
        />
        <label htmlFor="agreeTerms">我已閱讀並同意會員條款與隱私權政策</label>
      </div>
      {errorMessage && <div className="error-message">{errorMessage}</div>}
      <div className="button-group">
        <button className="secondary-btn" onClick={() => setCurrentStep(1)}>
          返回
        </button>
        <button
          className="login-btn"
          onClick={() => {
            if (!agreedToTerms) {
              setErrorMessage("請先同意會員條款")
              return
            }
            setCurrentStep(3)
          }}
          style={{ width: "auto" }}
        >
          註冊
        </button>
      </div>
    </div>
  )

  // S4 - Get ID Number
  const renderStep3 = () => (
    <div className="registration-container">
      <h2 className="form-title">輸入基本資料</h2>
      <div className="form-group">
        <label className="form-label">帳號 / 身分證字號</label>
        <input
          type="text"
          name="idNumber"
          className="form-input"
          placeholder="輸入帳號或身分證字號"
          value={formData.idNumber}
          onChange={handleInputChange}
          maxLength={10}
        />
      </div>
      {errorMessage && <div className="error-message">{errorMessage}</div>}
      <div className="button-group">
        <button className="secondary-btn" onClick={() => setCurrentStep(2)}>
          返回
        </button>
        <button
          className="login-btn"
          onClick={() => {
            if (!formData.idNumber.trim()) {
              setErrorMessage("請輸入身分證字號")
              return
            }
            setCurrentStep(4)
          }}
          style={{ width: "auto" }}
        >
          下一步
        </button>
      </div>
    </div>
  )

  // S6 - Get Name
  const renderStep4 = () => (
    <div className="registration-container">
      <h2 className="form-title">輸入個人資訊</h2>
      <div className="form-group">
        <label className="form-label">姓氏</label>
        <input
          type="text"
          name="lastName"
          className="form-input"
          placeholder="請輸入姓氏"
          value={formData.lastName}
          onChange={handleInputChange}
        />
      </div>
      <div className="form-group">
        <label className="form-label">名字</label>
        <input
          type="text"
          name="firstName"
          className="form-input"
          placeholder="請輸入名字"
          value={formData.firstName}
          onChange={handleInputChange}
        />
      </div>
      <div className="form-group">
        <label className="form-label">生日</label>
        <input
          type="date"
          name="birthDate"
          className="form-input"
          value={formData.birthDate}
          onChange={handleInputChange}
        />
      </div>
      {errorMessage && <div className="error-message">{errorMessage}</div>}
      <div className="button-group">
        <button className="secondary-btn" onClick={() => setCurrentStep(3)}>
          返回
        </button>
        <button
          className="login-btn"
          onClick={() => {
            if (!formData.lastName.trim() || !formData.firstName.trim() || !formData.birthDate) {
              setErrorMessage("請填寫所有個人資訊")
              return
            }
            setCurrentStep(5)
          }}
          style={{ width: "auto" }}
        >
          下一步
        </button>
      </div>
    </div>
  )

  // S10 - Get Phone
  const renderStep5 = () => (
    <div className="registration-container">
      <h2 className="form-title">手機號碼驗證</h2>
      <div className="form-group">
        <label className="form-label">手機號碼</label>
        <input
          type="tel"
          name="phone"
          className="form-input"
          placeholder="09xxxxxxxx"
          value={formData.phone}
          onChange={handleInputChange}
        />
      </div>
      <div className="form-group">
        <label className="form-label">確認手機號碼</label>
        <input
          type="tel"
          name="phoneConfirm"
          className="form-input"
          placeholder="再輸入一次手機號碼"
          value={formData.phoneConfirm}
          onChange={handleInputChange}
        />
      </div>
      {errorMessage && <div className="error-message">{errorMessage}</div>}
      <div className="button-group">
        <button className="secondary-btn" onClick={() => setCurrentStep(4)}>
          返回
        </button>
        <button
          className="login-btn"
          onClick={() => {
            const phoneRegex = /^09\d{8}$/
            if (!phoneRegex.test(formData.phone)) {
              setErrorMessage("請輸入正確的手機號碼格式")
              return
            }
            if (formData.phone !== formData.phoneConfirm) {
              setErrorMessage("兩次輸入的手機號碼不一致")
              return
            }
            setCurrentStep(6)
          }}
          style={{ width: "auto" }}
        >
          下一步
        </button>
      </div>
    </div>
  )

  // S13 - Get Email
  const renderStep6 = () => (
    <div className="registration-container">
      <h2 className="form-title">電子郵件驗證</h2>
      <div className="form-group">
        <label className="form-label">電子郵件</label>
        <input
          type="email"
          name="email"
          className="form-input"
          placeholder="your@email.com"
          value={formData.email}
          onChange={handleInputChange}
        />
      </div>
      <div className="form-group">
        <label className="form-label">確認電子郵件</label>
        <input
          type="email"
          name="emailConfirm"
          className="form-input"
          placeholder="再輸入一次電子郵件"
          value={formData.emailConfirm}
          onChange={handleInputChange}
        />
      </div>
      {errorMessage && <div className="error-message">{errorMessage}</div>}
      <div className="button-group">
        <button className="secondary-btn" onClick={() => setCurrentStep(5)}>
          返回
        </button>
        <button
          className="login-btn"
          onClick={() => {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
            if (!emailRegex.test(formData.email)) {
              setErrorMessage("請輸入正確的電子郵件格式")
              return
            }
            if (formData.email !== formData.emailConfirm) {
              setErrorMessage("兩次輸入的電子郵件不一致")
              return
            }
            setCurrentStep(7)
          }}
          style={{ width: "auto" }}
        >
          下一步
        </button>
      </div>
    </div>
  )

  // S16 - Get Password
  const renderStep7 = () => (
    <div className="registration-container">
      <h2 className="form-title">設定密碼</h2>
      <div className="form-group">
        <label className="form-label">密碼（至少8個字符）</label>
        <input
          type="password"
          name="password"
          className="form-input"
          placeholder="請輸入密碼"
          value={formData.password}
          onChange={handleInputChange}
        />
      </div>
      <div className="form-group">
        <label className="form-label">確認密碼</label>
        <input
          type="password"
          name="passwordConfirm"
          className="form-input"
          placeholder="再輸入一次密碼"
          value={formData.passwordConfirm}
          onChange={handleInputChange}
        />
      </div>
      {errorMessage && <div className="error-message">{errorMessage}</div>}
      <div className="button-group">
        <button className="secondary-btn" onClick={() => setCurrentStep(6)}>
          返回上一頁
        </button>
        <button
          className="login-btn"
          onClick={async () => {
            if (formData.password.length < 8) {
              setErrorMessage("密碼至少需要8個字符")
              return
            }
            if (formData.password !== formData.passwordConfirm) {
              setErrorMessage("請輸入相同密碼")
              return
            }

            try {
              const response = await fetch("/api/auth/register", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                  accountId: formData.idNumber,
                  name: `${formData.lastName}${formData.firstName}`,
                  birthday: formData.birthDate,
                  phone: formData.phone,
                  email: formData.email,
                  password: formData.password,
                }),
              })

              const data = await response.json()

              if (!response.ok) {
                setErrorMessage(data.error || "註冊失敗")
                return
              }

              // Success - move to confirmation step
              setCurrentStep(8)
            } catch (error) {
              console.error("Registration error:", error)
              setErrorMessage("連線錯誤，請稍後再試")
            }
          }}
          style={{ width: "auto" }}
        >
          下一步
        </button>
      </div>
    </div>
  )

  // S20 - Confirmation Page
  const renderStep8 = () => (
    <div className="registration-container">
      <h2 className="form-title">資料確認</h2>
      <div className="confirmation-box">
        <p>
          <strong>身分證號:</strong> {formData.idNumber}
        </p>
        <p>
          <strong>姓名:</strong> {formData.lastName} {formData.firstName}
        </p>
        <p>
          <strong>生日:</strong> {formData.birthDate}
        </p>
        <p>
          <strong>手機:</strong> {formData.phone}
        </p>
        <p>
          <strong>信箱:</strong> {formData.email}
        </p>
      </div>
      {errorMessage && <div className="error-message">{errorMessage}</div>}
      <div className="button-group">
        <button className="secondary-btn" onClick={() => setCurrentStep(7)}>
          返回上一頁
        </button>
        <button
          className="login-btn"
          onClick={() => {
            setErrorMessage("感謝您的註冊！帳號已成功建立。")
            const newUser: User = {
              accountId: formData.idNumber,
              email: formData.email,
              name: `${formData.lastName}${formData.firstName}`,
              phone: formData.phone,
            }
            setTimeout(() => {
              onRegisterSuccess(newUser)
              setCurrentStep(1)
              setFormData({
                idNumber: "",
                firstName: "",
                lastName: "",
                birthDate: "",
                phone: "",
                phoneConfirm: "",
                email: "",
                emailConfirm: "",
                password: "",
                passwordConfirm: "",
              })
            }, 2000)
          }}
          style={{ width: "auto" }}
        >
          完成
        </button>
      </div>
    </div>
  )

  return (
    <>
      <div className="login-page">
        <div className="login-container">
          <div className="login-form">
            {currentStep === 1 && renderStep1()}
            {currentStep === 2 && renderStep2()}
            {currentStep === 3 && renderStep3()}
            {currentStep === 4 && renderStep4()}
            {currentStep === 5 && renderStep5()}
            {currentStep === 6 && renderStep6()}
            {currentStep === 7 && renderStep7()}
            {currentStep === 8 && renderStep8()}
          </div>
        </div>
      </div>
    </>
  )
}
