"use client"

import { useState } from "react"
import SeatMap from "../SeatMap"
import { useRouter } from "next/navigation"

export default function Step3SelectSeat() {
  const router = useRouter()

  // 🔹 DUMMY ticket count (change if needed)
  const totalTickets = 1

  const [selectedSeats, setSelectedSeats] = useState<number[]>([])

  function toggleSeat(seatId: number) {
    if (selectedSeats.includes(seatId)) {
      setSelectedSeats(prev => prev.filter(id => id !== seatId))
      return
    }

    if (selectedSeats.length >= totalTickets) {
      alert(`You can only select ${totalTickets} seat`)
      return
    }

    setSelectedSeats(prev => [...prev, seatId])
  }

  function goNext() {
  if (selectedSeats.length !== totalTickets) {
    alert(`Please select exactly ${totalTickets} seat(s)`)
    return
  }

  // save for step 4
  localStorage.setItem(
    "booking_step3",
    JSON.stringify({
      seats: selectedSeats,
    })
  )

  // 👉 GO TO STEP 4
  router.push("/booking/step4")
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

        <h2 className="booking-title">💺 Step 3 – Select Seats</h2>

        <SeatMap
          selectedSeats={selectedSeats}
          onSelect={toggleSeat}
        />

        <div className="summary">
          <div className="total">
            Selected {selectedSeats.length} / {totalTickets}
          </div>

          <button className="confirm-btn" onClick={goNext}>
  Next →
</button>

        </div>
      </div>
    </div>
  )
}
