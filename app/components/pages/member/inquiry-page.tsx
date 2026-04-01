"use client"

import { useState, useEffect } from "react"

interface BookingRecord {
  order_id: string
  ticket_num: string
  movie_name: string
  version: string
  grade: string
  cinema_name: string
  theater: string
  showing_date: string
  start_time: string
  ticket_type: string
  seats: string
  food: string
  total_price: number
  status: "paid" | "refunded" | "picked_up"
  is_picked_up: boolean
}

interface InquiryPageProps {
  onBack: () => void
  currentUser: { email: string } | null
}


const checkRefundable = (record: BookingRecord) => {
  if (record.is_picked_up) return { canRefund: false, reason: "已取票" }
  if (record.status === "refunded") return { canRefund: false, reason: "已退款" }

  const mockCurrentTime = new Date("2025-11-27T12:00:00")
  const showTime = new Date(`${record.showing_date}T${record.start_time}`)
  const diffInHours = (showTime.getTime() - mockCurrentTime.getTime()) / (1000 * 60 * 60)

  if (diffInHours < 2) {
    return { canRefund: false, reason: "已過退票期限 (需開演前2小時)" }
  }

  return { canRefund: true, reason: "" }
}

const TicketCard = ({ record, onRefund }: { record: BookingRecord; onRefund: (orderId: string) => void }) => {
  const { canRefund, reason } = checkRefundable(record)

  return (
    <div className={`ticket-card ${record.status}`}>
      <div className="ticket-header">
        <span className="movie-title-text">
          {record.movie_name} ({record.version})
        </span>
        <span className={`status-badge ${record.status}`}>
          {record.status === "paid" ? "已付款" : record.status === "refunded" ? "已退款" : "已取票"}
        </span>
      </div>

      <div className="ticket-body">
        <p>
          <strong>取票序號:</strong>
          {record.ticket_num}
        </p>
        <p>
          <strong>影城:</strong>
          {record.cinema_name} ({record.theater})
        </p>
        <p>
          <strong>時間:</strong>
          {record.showing_date} {record.start_time}
        </p>
        <p>
          <strong>座位:</strong>
          {record.seats}
        </p>
        <p>
          <strong>票種:</strong>
          {record.ticket_type}
        </p>
        <p>
          <strong>餐飲:</strong>
          {record.food}
        </p>
        <p className="price">
          <strong>總金額:</strong>NT$ {record.total_price}
        </p>
      </div>

      <div className="ticket-footer">
        {canRefund ? (
          <button className="refund-btn" onClick={() => onRefund(record.order_id)}>
            申請退票
          </button>
        ) : (
          <button className="disabled-btn" disabled>
            無法退票: {reason}
          </button>
        )}
      </div>
    </div>
  )
}

export default function InquiryPage({ onBack, currentUser }: InquiryPageProps) {
  const [records, setRecords] = useState<BookingRecord[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
  setTimeout(() => {
    const stored = JSON.parse(
      localStorage.getItem("booking_records") || "[]"
    )

    setRecords(stored)
    setLoading(false)
  }, 500)
}, [])


  const handleRefund = async (orderId: string) => {
    if (!window.confirm("確定要申請退票嗎? (將扣除手續費)")) return

    setTimeout(() => {
      alert("退款成功!系統將發送通知信至您的信箱。")
      setRecords((prev) => prev.map((item) => (item.order_id === orderId ? { ...item, status: "refunded" } : item)))
    }, 1000)
  }

  return (
    <div className="inquiry-page">
      <div className="page-header">
        <button onClick={onBack} className="back-btn">
          ← 返回
        </button>
        <h2 className="page-title-text">訂票紀錄查詢</h2>
      </div>

      {loading ? (
        <p className="loading-text">載入中...</p>
      ) : (
        <div className="ticket-list">
          {records.length === 0 ? (
            <p className="no-records">目前無訂票紀錄</p>
          ) : (
            records.map((record) => <TicketCard key={record.order_id} record={record} onRefund={handleRefund} />)
          )}
        </div>
      )}
    </div>
  )
}
