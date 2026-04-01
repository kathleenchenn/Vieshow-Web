"use client"

import { useRouter } from "next/navigation"

import { useEffect, useState } from "react"
import {
  getPointBalance,
  getExchangeItems,
  exchangeItem,
} from "@/lib/pointsApi"

import "./PointPage.css"

/* ================= 型別 ================= */

interface ExchangeItem {
  item_id: number
  item_name: string
  point_cost: number
  item_stock: number
}

/* ================= Component ================= */

export default function PointPage() {
  const memberId = 1
  const router = useRouter()   // ✅ ADD THIS
  const [pointBalance, setPointBalance] = useState(0)
  const [items, setItems] = useState<ExchangeItem[]>([])
  const [selected, setSelected] = useState<Record<number, number>>({})

  /* ===== 讀取會員點數 ===== */
  const loadBalance = async () => {
    const result = await getPointBalance(memberId)
    setPointBalance(result.balance)
  }

  /* ===== 讀取商品 ===== */
  const loadItems = async () => {
    const result = await getExchangeItems()
    setItems(result)
  }

  /* ===== 加 ===== */
  const increase = (itemId: number) => {
    setSelected((prev) => ({
      ...prev,
      [itemId]: (prev[itemId] || 0) + 1,
    }))
  }

  /* ===== 減 ===== */
  const decrease = (itemId: number) => {
    setSelected((prev) => ({
      ...prev,
      [itemId]: Math.max((prev[itemId] || 0) - 1, 0),
    }))
  }

  /* ===== 確認兌換 ===== */
  const confirmExchange = async () => {
  const entries = Object.entries(selected).filter(
    ([, count]) => count > 0
  )

  if (entries.length === 0) {
    alert("你尚未選擇兌換商品！")
    return
  }

 try {
  for (const [itemId, count] of entries) {
    console.log("Exchanging:", itemId, count)

    const res = await exchangeItem({
      member_id: memberId,
      item_id: Number(itemId),
      count,
    })

    console.log("API response:", res)
  }

  alert("兌換成功！")
} catch (err) {
  console.error("Exchange failed:", err)
  alert("兌換失敗，請檢查伺服器")
}


  // ✅ RE-FETCH balance after exchange
  const latest = await getPointBalance(memberId)
  setPointBalance(latest.balance)

  setSelected({})
  alert("兌換成功！")
}


  useEffect(() => {
    loadBalance()
    loadItems()
  }, [])

  /* ================= UI ================= */

  return (
    
    <div className="points-container">
    <button
  className="back-btn"
  onClick={() => router.push("/")}
>
  ← 返回首頁
</button>

      <h1 className="points-title">點數兌換</h1>

      <p className="points-balance">
        目前可用點數：<strong>{pointBalance} 點</strong>
      </p>

      <h2 className="section-title">可兌換商品：</h2>

      <div className="items-wrapper">
       {items.map((item) => (
  <div key={item.item_id} className="item-card">
    <div className="item-info">
      <span className="item-name">{item.item_name}</span>
      <span className="item-detail">
        {item.point_cost} 點（剩餘：{item.item_stock}）
      </span>
    </div>

    <div className="count-box">
      <button onClick={() => decrease(item.item_id)}>-</button>
      <span>{selected[item.item_id] || 0}</span>
      <button onClick={() => increase(item.item_id)}>+</button>
    </div>

    {/* ✅ EXCHANGE BUTTON PER ITEM */}
    <button
      className="confirm-btn"
      onClick={async () => {
        const count = selected[item.item_id] || 0
        if (count === 0) {
          alert("請先選擇數量")
          return
        }

        await exchangeItem({
  member_id: memberId,
  item_id: Number(item),
  count,
})


        alert("兌換成功！")
        setSelected((prev) => ({ ...prev, [item.item_id]: 0 }))
      }}
    >
      兌換
    </button>
  </div>
))}

      </div>

      <div className="selected-area">
        <h3>目前選擇：</h3>

        {Object.entries(selected).filter(([, c]) => c > 0).length === 0 ? (
          <p>尚未選擇任何商品</p>
        ) : (
          Object.entries(selected)
            .filter(([, count]) => count > 0)
            .map(([itemId, count]) => {
              const item = items.find(
                (i) => i.item_id === Number(itemId)
              )!
              return (
                <p key={itemId}>
                  {item.item_name} × {count}（共{" "}
                  {item.point_cost * count} 點）
                </p>
              )
            })
        )}

        <button type="button" className="confirm-btn" onClick={confirmExchange}>
  確認兌換
</button>

      </div>
    </div>
  )
}
