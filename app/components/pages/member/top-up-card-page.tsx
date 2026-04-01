"use client"

import React, { useEffect, useState } from "react"
import { getPointBalance } from "@/lib/pointsApi"

/* ================= Component ================= */

export default function TopUpPage({
  onBack,
}: {
  onBack: () => void
}) {
  const memberId = 1

  /* ===== Balance (default 0) ===== */
  const [balance, setBalance] = useState<number>(0)

  /* ===== Form states ===== */
  const [selectedAmount, setSelectedAmount] = useState("500")
  const [customAmount, setCustomAmount] = useState("")
  const [paymentMethod, setPaymentMethod] = useState("credit-card")

  const [cardInfo, setCardInfo] = useState({
    cardNumber: "",
    cardHolder: "",
    expiryDate: "",
    cvv: "",
  })

  const [showToast, setShowToast] = useState(false)
  const [toastMessage, setToastMessage] = useState("")

  const predefinedAmounts = ["500", "1000", "2000", "5000"]

  /* ===== Load balance from DB ===== */
  useEffect(() => {
    async function loadBalance() {
      try {
        const res = await getPointBalance(memberId)
        setBalance(res.balance)
      } catch (err) {
        console.error("Load balance failed:", err)
        setBalance(0)
      }
    }
    loadBalance()
  }, [])

  /* ===== Toast ===== */
  const showNotification = (message: string) => {
    setToastMessage(message)
    setShowToast(true)
    setTimeout(() => setShowToast(false), 3000)
  }

  /* ===== Handle top-up ===== */
  const handleTopUp = async (e: React.FormEvent) => {
    e.preventDefault()

    const amount =
      selectedAmount === "custom"
        ? Number(customAmount)
        : Number(selectedAmount)

    if (!amount || amount <= 0) {
      showNotification("請輸入有效的儲值金額")
      return
    }

    try {
      const res = await fetch(
        "http://localhost/vieshow-api/topup_balance.php",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            member_id: memberId,
            amount,
          }),
        }
      )

      const data = await res.json()

      if (!data.success) {
        showNotification("儲值失敗")
        return
      }

      // ✅ Re-fetch balance from DB
      const latest = await getPointBalance(memberId)
      setBalance(latest.balance)

      showNotification(`已成功儲值 NT$ ${amount}`)

      setSelectedAmount("500")
      setCustomAmount("")
      setCardInfo({
        cardNumber: "",
        cardHolder: "",
        expiryDate: "",
        cvv: "",
      })
    } catch (err) {
      console.error(err)
      showNotification("系統錯誤，請稍後再試")
    }
  }

  /* ================= UI ================= */

  return (
    <div className="topup-page">
      <header className="page-header">
        <button onClick={onBack} className="back-btn">
          ← 返回首頁
        </button>
        <h1>會員儲值</h1>
      </header>

      <div className="topup-content">
        {/* ===== Balance ===== */}
        <div className="balance-card">
          <h2>目前餘額</h2>
          <p className="balance-subtitle">您的帳戶餘額</p>
          <div className="balance-amount">
            NT$ {balance.toLocaleString()}
          </div>
        </div>

        {/* ===== Top-up Form ===== */}
        <div className="topup-form-card">
          <h2 className="topup-section-title">選擇儲值金額</h2>

          <form onSubmit={handleTopUp}>
            {/* Preset amounts */}
            <div className="amount-options">
              {predefinedAmounts.map((amt) => (
                <label key={amt} className="amount-option">
                  <input
                    type="radio"
                    name="amount"
                    value={amt}
                    checked={selectedAmount === amt}
                    onChange={(e) => setSelectedAmount(e.target.value)}
                  />
                  NT$ {amt}
                </label>
              ))}
            </div>

            {/* Custom amount */}
            <label className="payment-method">
              <input
                type="radio"
                name="amount"
                value="custom"
                checked={selectedAmount === "custom"}
                onChange={(e) => setSelectedAmount(e.target.value)}
              />
              自訂金額
            </label>

            {selectedAmount === "custom" && (
              <input
                type="number"
                placeholder="輸入金額"
                value={customAmount}
                onChange={(e) => setCustomAmount(e.target.value)}
                min={1}
              />
            )}

            {/* Payment method */}
            <h3 className="topup-section-title">付款方式</h3>

            <label className="payment-method">
              <input
                type="radio"
                name="payment"
                value="credit-card"
                checked={paymentMethod === "credit-card"}
                onChange={(e) => setPaymentMethod(e.target.value)}
              />
              信用卡
            </label>

            <label className="payment-method">
              <input
                type="radio"
                name="payment"
                value="atm"
                checked={paymentMethod === "atm"}
                onChange={(e) => setPaymentMethod(e.target.value)}
              />
              ATM 轉帳
            </label>

            {/* Credit card form */}
            {paymentMethod === "credit-card" && (
              <div className="card-form">
                <input
                  placeholder="信用卡號"
                  value={cardInfo.cardNumber}
                  onChange={(e) =>
                    setCardInfo({ ...cardInfo, cardNumber: e.target.value })
                  }
                />
                <input
                  placeholder="持卡人"
                  value={cardInfo.cardHolder}
                  onChange={(e) =>
                    setCardInfo({ ...cardInfo, cardHolder: e.target.value })
                  }
                />
                <input
                  placeholder="MM/YY"
                  value={cardInfo.expiryDate}
                  onChange={(e) =>
                    setCardInfo({ ...cardInfo, expiryDate: e.target.value })
                  }
                />
                <input
                  placeholder="CVV"
                  type="password"
                  value={cardInfo.cvv}
                  onChange={(e) =>
                    setCardInfo({ ...cardInfo, cvv: e.target.value })
                  }
                />
              </div>
            )}

            <button type="submit" className="confirm-btn">
              確認儲值
            </button>
          </form>
        </div>
      </div>

      {showToast && (
        <div className="toast-notification">{toastMessage}</div>
      )}
    </div>
  )
}
