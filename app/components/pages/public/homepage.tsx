"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"

interface Movie {
  movie_id: string | number
  movie_name: string
  status: string
  movie_img: string
  movie_type: string
}

interface HomePageProps {
  onLogout: () => void
  currentUser?: {
    accountId: string
    email: string
    name?: string
  } | null
  onNavigate: (page: string) => void
  onBackToLanding?: () => void
  onMovieSelect: (id: string | number) => void
}

const API_URL = "http://localhost/vieshow-api/get_movie_list.php"

export default function HomePage({ onLogout, currentUser, onNavigate, onBackToLanding, onMovieSelect }: HomePageProps) {
  const router = useRouter()
  const [searchQuery, setSearchQuery] = useState<string>("")
  const [showAccountMenu, setShowAccountMenu] = useState<boolean>(false)
 
  const [movies, setMovies] = useState<Movie[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const [filter, setFilter] = useState<"all" | "hot" | "upcoming">("all")

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const response = await fetch(API_URL)
        if (!response.ok) throw new Error("無法載入電影")

        const data = await response.json()
        if (data.message) throw new Error(data.message)

        setMovies(Array.isArray(data) ? data : [])
      } catch (err: any) {
        setError(err.message)
      } finally {
        setIsLoading(false)
      }
    }
    fetchMovies()
  }, [])

  const displayedMovies = movies.filter((movie) => {
    const matchesSearch = movie.movie_name.toLowerCase().includes(searchQuery.toLowerCase())

    let matchesFilter = true
    if (filter === "hot") matchesFilter = movie.status === "熱映中"
    if (filter === "upcoming") matchesFilter = movie.status === "即將上映"

    return matchesFilter && matchesSearch
  })

  const getFilterBtnStyle = (isActive: boolean) => ({
    padding: "10px 24px",
    borderRadius: "30px",
    border: "1px solid " + (isActive ? "#f5c518" : "#444"),
    cursor: "pointer",
    fontWeight: "bold" as const,
    backgroundColor: isActive ? "#f5c518" : "transparent",
    color: isActive ? "#000" : "#ccc",
    transition: "all 0.3s ease",
    fontSize: "1rem",
  })

  return (
    <div className="cinema-theme-page">
      <header
        className="nav-header"
        style={{
          position: "sticky",
          top: 0,
          zIndex: 100,
          background: "rgba(13,13,13,0.95)",
          backdropFilter: "blur(10px)",
          borderBottom: "1px solid #333",
        }}
      >
        <div className="nav-container">
          <nav className="nav-links">
           <button
  className="nav-link"
  onClick={() => router.push("/booking/step1")}
>
  購票
</button>

            <button className="nav-link" onClick={() => onNavigate("inquiry")}>
              查詢票券
            </button>
            <button className="nav-link" onClick={() => onNavigate("cinemas")}>
              影城據點
            </button>
            <button className="nav-link" onClick={() => onNavigate("activities")}>
              活動介紹
            </button>
            <button className="nav-link" onClick={() => onNavigate("snacks")}>
              美食介紹
            </button>
            <button
  className="nav-link"
  onClick={() => router.push("/points")}
>
  點數兌換
</button>
            <button className="nav-link" onClick={() => onNavigate("discussion")}>
              影評分享
            </button>
          </nav>

          <div className="header-right">
            <div className="search-box">
              <input
                type="text"
                placeholder="搜尋電影..."
                className="search-input"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <button className="search-btn" aria-label="Search"></button>
            </div>

            <div className="account-dropdown">
              <button className="account-btn" onClick={() => setShowAccountMenu(!showAccountMenu)}>
                <span className="account-icon"></span>
                <span className="account-email">{currentUser?.accountId}</span>
              </button>
              {showAccountMenu && (
                <div className="account-menu">
                  <div className="account-menu-item">
                    <strong>帳號資訊</strong>
                  </div>
                  <div className="account-menu-item" style={{ fontSize: "0.9rem", color: "#ccc" }}>
                    {currentUser?.accountId}
                  </div>
                  <button className="account-menu-item account-menu-btn" onClick={() => onNavigate("account")}>
                    會員中心
                  </button>
                  <button className="account-menu-item account-menu-btn" onClick={() => onNavigate("inquiry")}>
                    訂票紀錄
                  </button>
                  <button className="account-menu-item account-menu-btn" onClick={onLogout}>
                    登出
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      <main className="movie-container" style={{ padding: "2rem 2rem 4rem 2rem" }}>
        <div style={{ display: "flex", justifyContent: "center", gap: "15px", marginBottom: "2.5rem" }}>
          <button onClick={() => setFilter("all")} style={getFilterBtnStyle(filter === "all")}>
            全部電影
          </button>
          <button onClick={() => setFilter("hot")} style={getFilterBtnStyle(filter === "hot")}>
            熱映中
          </button>
          <button onClick={() => setFilter("upcoming")} style={getFilterBtnStyle(filter === "upcoming")}>
            即將上映
          </button>
        </div>

        {isLoading && (
          <div className="movie-loading-container">
            <div className="movie-spinner"></div>
            <p>載入電影中...</p>
          </div>
        )}

        {error && (
          <div className="movie-loading-container">
            <p style={{ color: "#ff416c" }}>{error}</p>
            <button onClick={() => window.location.reload()} className="back-btn-styled" style={{ marginTop: "1rem" }}>
              重試
            </button>
          </div>
        )}

        {!isLoading && !error && (
          <>
            {displayedMovies.length > 0 ? (
              <div className="movie-grid">
                {displayedMovies.map((movie) => (
                  <div key={movie.movie_id} className="movie-card" onClick={() => onMovieSelect(movie.movie_id)}>
                    <div className="movie-poster-wrapper">
                      <img
                        src={`/images/${movie.movie_img}`}
                        alt={movie.movie_name}
                        onError={(e) => {
                          ;(e.target as HTMLImageElement).src = "https://placehold.co/400x600?text=No+Image"
                        }}
                      />
                      <span className={`movie-badge ${movie.status === "熱映中" ? "hot" : "upcoming"}`}>
                        {movie.status}
                      </span>
                      <div className="movie-overlay">
                        <button className="movie-view-btn">查看詳情</button>
                      </div>
                    </div>
                    <div className="movie-content">
                      <h3 className="movie-title">{movie.movie_name}</h3>
                      <div className="movie-type">{movie.movie_type}</div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div
                style={{
                  textAlign: "center",
                  padding: "4rem",
                  color: "#666",
                  background: "#1a1a1a",
                  borderRadius: "12px",
                }}
              >
                <p style={{ fontSize: "1.2rem" }}>找不到符合條件的電影</p>
                {searchQuery && <p style={{ fontSize: "0.9rem", marginTop: "5px" }}>關鍵字: "{searchQuery}"</p>}
              </div>
            )}
          </>
        )}

        <section
          className="member-section"
          style={{ marginTop: "5rem", borderTop: "1px solid #333", paddingTop: "3rem" }}
        >
          <h2 className="section-title" style={{ color: "#fff", fontSize: "1.5rem", marginBottom: "2rem" }}>
            會員專屬服務
          </h2>
          <div className="member-grid">
            <div className="member-card" onClick={() => onNavigate("inquiry")}>
              <span className="member-icon">🎫</span>
              <h3 className="member-title">訂票紀錄</h3>
              <p className="member-desc">查詢歷史訂單</p>
            </div>
            <div className="member-card" onClick={() => onNavigate("member-change")}>
              <span className="member-icon">⚙️</span>
              <h3 className="member-title">資料修改</h3>
              <p className="member-desc">更新個人資訊</p>
            </div>
            <div className="member-card" onClick={() => onNavigate("top-up")}>
              <span className="member-icon">💳</span>
              <h3 className="member-title">儲值專區</h3>
              <p className="member-desc">線上快速儲值</p>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
