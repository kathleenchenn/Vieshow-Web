const BASE = "http://localhost/vieshow-api/topup_balance.php"

/* ===== GET BALANCE ===== */
export async function getBalance(memberId: number): Promise<{ balance: number }> {
  const res = await fetch(`${BASE}?member_id=${memberId}`)
  if (!res.ok) throw new Error("get balance failed")
  return res.json()
}

/* ===== TOP UP ===== */
export async function topUpBalance(
  memberId: number,
  amount: number
): Promise<{ success: boolean; balance: number }> {
  const res = await fetch(BASE, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      member_id: memberId,
      amount,
    }),
  })

  if (!res.ok) throw new Error("top up failed")
  return res.json()
}
