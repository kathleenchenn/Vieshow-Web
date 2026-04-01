"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { getOptions } from "@/lib/bookingApi"

/* ================= Types ================= */

interface TicketClass {
  ticket_id: number
  ticket_name: string
  price: number
}

interface Food {
  food_id: number
  food_name: string
  food_price: number
  food_img: string
}

interface OptionsResponse {
  tickets: TicketClass[]
}

interface Step1Data {
  movieName: string
  playTime: string
}

/* ================= Component ================= */

export default function Step2TicketFood() {
  const router = useRouter()

  const step1: Step1Data = JSON.parse(
    localStorage.getItem("booking_step1") || "{}"
  )

  const [tickets, setTickets] = useState<TicketClass[]>([])
  const [foods, setFoods] = useState<Food[]>([])

  const [ticketCounts, setTicketCounts] = useState<Record<number, number>>({})
  const [foodCounts, setFoodCounts] = useState<Record<number, number>>({})

  /* ===== Load tickets + snacks ===== */
  useEffect(() => {
    async function load() {
      // 🎟 tickets
      const opt: OptionsResponse = await getOptions()
      setTickets(opt.tickets)

      // 🍿 snacks (reuse PHP API)
      const foodRes = await fetch(
        "http://localhost/vieshow-api/get_food_list.php"
      )
      const foodData = await foodRes.json()
      setFoods(Array.isArray(foodData) ? foodData : [])
    }
    load()
  }, [])

  function change(
    map: Record<number, number>,
    id: number,
    delta: number,
    setFn: Function
  ) {
    setFn({
      ...map,
      [id]: Math.max((map[id] || 0) + delta, 0),
    })
  }

  const totalTickets = tickets.reduce(
    (sum, t) => sum + (ticketCounts[t.ticket_id] || 0),
    0
  )

  const ticketTotal = tickets.reduce(
    (sum, t) => sum + (ticketCounts[t.ticket_id] || 0) * t.price,
    0
  )

  const foodTotal = foods.reduce(
    (sum, f) => sum + (foodCounts[f.food_id] || 0) * f.food_price,
    0
  )

  function goNext() {
    if (totalTickets === 0) {
      alert("請至少選擇一張票")
      return
    }

    localStorage.setItem(
      "booking_step2",
      JSON.stringify({
        ticketCounts,
        foodCounts,
        totalTickets,
        ticketTotalPrice: ticketTotal,
        foodTotalPrice: foodTotal,
        grandTotal: ticketTotal + foodTotal,
      })
    )

    router.push("/booking/step3")
  }

  /* ================= UI ================= */

  return (
    <div className="booking-container">
      <div className="booking-card">
        <button
  className="back-home-btn"
  onClick={() => router.push("/")}
>
  ← 返回首頁
</button>

        <h2 className="booking-title">🎟️ Step2 選擇票種與餐點</h2>

        <p>🎬 {step1.movieName}</p>
        <p>⏰ {new Date(step1.playTime).toLocaleString("zh-TW")}</p>

        <h3>🎫 票種</h3>
        {tickets.map((t) => (
          <div key={t.ticket_id} className="option-row">
  <span className="option-name">
    {t.ticket_name}
    <span className="option-price">（{t.price} 元）</span>
  </span>

  <div className="qty-control">
    <button
      className="qty-btn"
      onClick={() => change(ticketCounts, t.ticket_id, -1, setTicketCounts)}
    >
      −
    </button>

    <span className="qty-number">
      {ticketCounts[t.ticket_id] || 0}
    </span>

    <button
      className="qty-btn"
      onClick={() => change(ticketCounts, t.ticket_id, 1, setTicketCounts)}
    >
      +
    </button>
  </div>
</div>

        ))}

       <h3 className="booking-section-title">🍿 餐點</h3>

{foods.map((f) => (
  <div key={f.food_id} className="option-row">
    <span className="option-name">
      {f.food_name}
      <span className="option-price">（{f.food_price} 元）</span>
    </span>

    <div className="qty-control">
      <button
        className="qty-btn"
        onClick={() =>
          change(foodCounts, f.food_id, -1, setFoodCounts)
        }
      >
        −
      </button>

      <span className="qty-number">
        {foodCounts[f.food_id] || 0}
      </span>

      <button
        className="qty-btn"
        onClick={() =>
          change(foodCounts, f.food_id, 1, setFoodCounts)
        }
      >
        +
      </button>
    </div>
  </div>
))}


        <div className="summary">
          <div className="total">
            🎫 {totalTickets} 張 ｜ 💰 {ticketTotal + foodTotal} 元
          </div>
          <button className="confirm-btn" onClick={goNext}>
            下一步 → 選座位
          </button>
        </div>
      </div>
    </div>
  )
}
