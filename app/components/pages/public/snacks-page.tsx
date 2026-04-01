"use client"

import { useState, useEffect } from "react"

// 定義餐飲資料的介面
interface FoodItem {
  food_id: string | number
  food_name: string
  food_price: string | number
  food_info: string
  food_img: string
}

interface SnacksPageProps {
  onBack: () => void
  onNavigate?: (page: string) => void // 設為可選，保持彈性
}

const API_URL = "http://localhost/vieshow-api/get_food_list.php"

export default function SnacksPage({ onBack }: SnacksPageProps) {
  const [foods, setFoods] = useState<FoodItem[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // 取得餐飲資料
  useEffect(() => {
    const fetchFoods = async () => {
      try {
        const response = await fetch(API_URL)

        if (!response.ok) {
          throw new Error("無法從伺服器載入餐飲資料")
        }

        const data = await response.json()

        // 檢查後端是否回傳錯誤訊息
        if (data.message) {
          throw new Error(data.message)
        }

        // 確保是陣列
        setFoods(Array.isArray(data) ? data : [])
        setError(null)
      } catch (err: any) {
        setError(`載入錯誤: ${err.message}`)
        console.error("Fetch food error:", err)
      } finally {
        setIsLoading(false)
      }
    }

    fetchFoods()
  }, [])

  // 載入中狀態
  if (isLoading) {
    return (
      <div className="cinema-theme-page">
        <div className="cinema-top-bar">
          <button onClick={onBack} className="back-btn-styled">
            ← 返回
          </button>
        </div>
        <div className="movie-loading-container">
          <div className="movie-spinner"></div>
          <p>正在準備美食清單...</p>
        </div>
      </div>
    )
  }

  // 錯誤狀態
  if (error) {
    return (
      <div className="cinema-theme-page">
        <div className="cinema-top-bar">
          <button onClick={onBack} className="back-btn-styled">
            ← 返回
          </button>
        </div>
        <div className="movie-loading-container">
          <p style={{ color: "#ff416c" }}>⚠️ {error}</p>
          <button onClick={() => window.location.reload()} className="back-btn-styled" style={{ marginTop: "1rem" }}>
            重試
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="cinema-theme-page">
      {/* 1. 頂部導航列 */}
      <div className="cinema-top-bar">
        <button onClick={onBack} className="back-btn-styled">
          <span>←</span> 返回首頁
        </button>
        <h1 style={{ fontSize: "1.2rem", fontWeight: "bold", color: "#f5c518", margin: 0 }}>影城餐飲</h1>
        <div style={{ width: "80px" }}></div> {/* 佔位，讓標題置中 */}
      </div>

      <div className="movie-container" style={{ paddingTop: "2rem" }}>
        <div style={{ marginBottom: "2rem", textAlign: "center" }}>
          <h2 style={{ fontSize: "2rem", color: "#fff", marginBottom: "10px" }}>限量套餐&經典美食</h2>
          <p style={{ color: "#aaa" }}>搭配爆米花與可樂，享受完美的觀影體驗</p>
        </div>

        {/* 2. 美食卡片網格 */}
        <div className="food-grid">
          {foods.map((food) => (
            <div key={food.food_id} className="food-card">
              {/* 圖片區塊 */}
              <div className="food-img-wrapper">
                <img
                  src={`/images/${food.food_img}`}
                  alt={food.food_name}
                  onError={(e) => {
                    ;(e.target as HTMLImageElement).src = "https://placehold.co/300x300/2a2a2a/fff?text=No+Image"
                  }}
                />
              </div>

              {/* 內容區塊 */}
              <div className="food-content">
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                    marginBottom: "10px",
                  }}
                >
                  <h3 className="food-title">{food.food_name}</h3>
                  <span className="food-price">${food.food_price}</span>
                </div>

                <p className="food-desc">{food.food_info}</p>

                {/*  <button className="add-cart-btn">
                            加入清單
                        </button>*/}
              </div>
            </div>
          ))}
        </div>

        {foods.length === 0 && (
          <div style={{ textAlign: "center", padding: "3rem", color: "#666" }}>目前沒有販售餐飲商品。</div>
        )}
      </div>
    </div>
  )
}
