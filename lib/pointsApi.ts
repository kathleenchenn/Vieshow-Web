const BASE = "http://localhost/vieshow-api"

/* ===== TYPES ===== */
export interface ExchangeItem {
  item_id: number
  item_name: string
  point_cost: number
  item_stock: number
}

/* ===== GET ITEMS ===== */
export async function getExchangeItems(): Promise<ExchangeItem[]> {
  const res = await fetch(`${BASE}/get_exchange_items.php`)
  if (!res.ok) throw new Error("getExchangeItems failed")
  return res.json()
}
// lib/pointsApi.ts
export async function getPointBalance(memberId: number) {
  const res = await fetch(
    `http://localhost/vieshow-api/topup_balance.php?member_id=${memberId}`
  )
  if (!res.ok) throw new Error("get balance failed")
  return res.json() // { balance: number }
}

/* ===== EXCHANGE ===== */
export async function exchangeItem(body: {
  member_id: number
  item_id: number
  count: number
}) {
  const res = await fetch(
    "http://localhost/vieshow-api/use_points.php",
    {
      method: "POST", // 🔑 MUST be POST
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body), // 🔑 JSON body
    }
  )

  const data = await res.json()

  if (!res.ok || data.success === false) {
    console.error("use_points error:", data)
    throw new Error(data.message || "use points failed")
  }

  return data
}



