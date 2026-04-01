"use client"

interface PlaceholderPageProps {
  onBack: () => void
  title: string
  description: string
}

export default function PlaceholderPage({ onBack, title, description }: PlaceholderPageProps) {
  return (
    <div className="placeholder-page">
      <header className="page-header">
        <button onClick={onBack} className="back-btn">
          ← 返回首頁
        </button>
        <h1>{title}</h1>
      </header>

      <div className="page-content">
        <div className="coming-soon">
          <h2>📋 {title}</h2>
          <p>{description}</p>
          <p className="note">此功能由其他團隊成員負責開發</p>
        </div>
      </div>
    </div>
  )
}
