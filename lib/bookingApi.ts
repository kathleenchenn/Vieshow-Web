// lib/bookingApi.ts
// ✅ Next.js Client-safe version
// ✅ 可先 mock，不會讓畫面當掉

/* ================= 型別 ================= */

export interface TicketClass {
  ticket_id: number
  ticket_name: string
  price: number
}

/* ================= 座位 ================= */

export interface Seat {
  seat_id: number
  row_label: string
  col_number: number
  status: "available" | "booked"
}

/* ================= Seats ================= */

export async function getSeats(scheduleId: number): Promise<Seat[]> {
  const res = await fetch(
    `http://localhost/vieshow-api/get_seats.php?schedule_id=${scheduleId}`,
    { cache: "no-store" }
  )

  if (!res.ok) {
    throw new Error("getSeats failed")
  }

  const data = await res.json()
  return data
}



async function safePost<T>(url: string, body: any): Promise<T> {
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      credentials: "include",
    })
    if (!res.ok) throw new Error(`POST ${url} failed`)
    return res.json()
  } catch (err) {
    console.error(err)
    throw err
  }
}

/* ================= Options（票種） ================= */
/* 👉 目前用 mock，之後換成正式 API 只要改這裡 */

export async function getOptions(): Promise<{ tickets: TicketClass[] }> {
  return {
    tickets: [
      { ticket_id: 1, ticket_name: "成人票", price: 300 },
      { ticket_id: 2, ticket_name: "學生票", price: 250 },
    ],
  }
}

/* ================= 電影院 / 電影 / 場次 ================= */

const BASE = "http://localhost/vieshow-api"

/* ===== Cinema ===== */
export async function getCinemas() {
  const res = await fetch(`${BASE}/get_cinema_list.php`)
  if (!res.ok) throw new Error("getCinemas failed")
  return res.json()
}

/* ===== Movie ===== */
export async function getMovies(cinemaId: number) {
  const res = await fetch(
    `${BASE}/get_movie_list.php?cinema_id=${cinemaId}`
  )
  if (!res.ok) throw new Error("getMovies failed")
  return res.json()
}

export async function getSchedules(movieId: number) {
  const res = await fetch(
    `http://localhost/vieshow-api/get_schedules.php?movie_id=${movieId}`
  )
  if (!res.ok) throw new Error("getSchedules failed")
  return res.json()
}



/* ================= 保留座位 ================= */
/* ⚠️ 這個通常是 client 呼叫，不要在 Server Component 用 */

// lib/bookingApi.ts

export async function reserveSeats(data: {
  scheduleId: number
  seats: { row: string; seat: number }[]
}): Promise<{ success: boolean }> {
  console.log("reserveSeats", data)

  // mock 先成功，避免前端當掉
  return { success: true }

  // 🔓 之後接後端再打開
  // return safePost("/api/booking/reserve-seats", data)
}


/* ================= 送出訂票 ================= */

// lib/bookingApi.ts

export async function submitBooking(data: {
  memberId: number
  scheduleId: number
  tickets: { ticket_id: number; quantity: number }[]
  foods?: Record<number, number>
  seats: number[]
  totalAmount: number
}): Promise<{ success: boolean }> {
  console.log("submitBooking payload:", data)

  // mock：先直接成功，避免前端卡住
  return { success: true }

  // 正式後端版（之後再打開）
  // return safePost("/api/book/submit", data)
}

