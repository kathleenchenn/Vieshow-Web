"use client"

interface TicketsPageProps {
  onBack: () => void
  onNavigate: (page: string) => void
}

export default function TicketsPage({ onBack, onNavigate }: TicketsPageProps) {
  return (
    <div className="tickets-page">
      <header className="page-header">
        <button onClick={onBack} className="back-btn">
          ← 返回首頁
        </button>
        <h1>購票</h1>
      </header>

      <div className="page-content">
        <div className="coming-soon">
          <h2>🎬 購票功能</h2>
          <p>此功能由其他團隊成員負責開發</p>
          <p className="note">您可以在這裡選擇電影和場次</p>
        </div>
      </div>
    </div>
  )
}
