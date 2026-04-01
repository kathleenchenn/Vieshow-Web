"use client"

import { useRouter } from "next/navigation"
import { submitBooking } from "@/lib/bookingApi"
import { exchangeItem } from "@/lib/pointsApi"

/* ================= Types ================= */

interface Seat {
  seat_id: number
  row_label: string
  col_number: number
}

/* ================= Helpers ================= */

function saveBookingRecord(record: any) {
  const existing = JSON.parse(
    localStorage.getItem("booking_records") || "[]"
  )

  localStorage.setItem(
    "booking_records",
    JSON.stringify([record, ...existing])
  )
}

/* ================= Component ================= */

export default function Step4Confirm() {
  const router = useRouter()

  const step1 = JSON.parse(localStorage.getItem("booking_step1") || "{}")
  const step2 = JSON.parse(localStorage.getItem("booking_step2") || "{}")
  const step3 = JSON.parse(localStorage.getItem("booking_step3") || "{}")

  const seats: Seat[] = step3.seats || []

  async function handleSubmit() {
    try {
      // 🔹 submit booking (mock / backend)
      await submitBooking({
        memberId: 1,
        scheduleId: step1.scheduleId,
        tickets: Object.entries(step2.ticketCounts || {}).map(
          ([id, qty]: any) => ({
            ticket_id: Number(id),
            quantity: qty,
          })
        ),
        foods: step2.foodCounts,
        seats: seats.map((s) => s.seat_id),
        totalAmount: step2.grandTotal,
      })

      // 🔹 save booking record for inquiry page
      const record = {
        order_id: `ORD-${Date.now()}`,
        ticket_num: Math.floor(
          100000 + Math.random() * 900000
        ).toString(),

        movie_name: step1.movieName,
        version: step1.version || "數位",
        grade: "普遍級",

        cinema_name: step1.cinemaName,
        theater: "A廳",

        showing_date: step1.playTime.split("T")[0],
        start_time: new Date(step1.playTime).toLocaleTimeString("zh-TW", {
          hour: "2-digit",
          minute: "2-digit",
        }),

        ticket_type: Object.entries(step2.ticketCounts || {})
          .map(([id, qty]: any) => `票種 ${id} x ${qty}`)
          .join(", "),

        seats: seats
          .map((s) => `${s.row_label}${s.col_number}`)
          .join(", "),

        food:
          Object.entries(step2.foodCounts || {})
            .map(([id, qty]: any) => `餐點 ${id} x ${qty}`)
            .join(", ") || "無",

        total_price: step2.grandTotal,
        status: "paid",
        is_picked_up: false,
      }

      saveBookingRecord(record)

      alert("🎉 訂票完成！")

      // ❗ DO NOT go to landing page
      router.push("/")
    } catch (err) {
      console.error(err)
      alert("訂票失敗，請稍後再試")
    }
  }

  return (
    <div className="booking-container">
      <div className="booking-card">
        <button
  className="back-home-btn"
  onClick={() => router.push("/")}
>
  ← 返回首頁
</button>

        <h2 className="booking-title">✅ 訂票完成確認</h2>

        <p>電影：{step1.movieName}</p>
        <p>影城：{step1.cinemaName}</p>
        <p>
          時間：
          {new Date(step1.playTime).toLocaleString("zh-TW")}
        </p>

        <p>座位：{seats.map(s => `${s.row_label}${s.col_number}`).join(", ")}</p>
        <p>總金額：NT$ {step2.grandTotal}</p>

        <button className="confirm-btn" onClick={handleSubmit}>
          完成訂票
        </button>
      </div>
    </div>
  )
}
