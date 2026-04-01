
"use client"
import { useState } from "react"
export default function NavigationHeader() {
  const [searchQuery, setSearchQuery] = useState<string>("")

  return (
    <header className="nav-header">
      <div className="nav-container">
        <nav className="nav-menu">
          <a href="/tickets" className="nav-item">
            購票
          </a>
          <a href="/inquire" className="nav-item">
            查詢票券
          </a>
          <a href="/points" className="nav-item">
            點數兌換
          </a>
        </nav>
        <div className="search-box">
          <input
            type="text"
            placeholder="search"
            className="search-input"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <button className="search-btn" aria-label="Search">
            🔍
          </button>
        </div>
      </div>
    </header>
  )
}
