"use client"

interface LandingPageProps {
  onSignUpClick: () => void
  onLoginClick: () => void
  isLoggedIn?: boolean
  onGoToHome?: () => void
}

export default function LandingPage({ onSignUpClick, onLoginClick, isLoggedIn, onGoToHome }: LandingPageProps) {
  const handleStartClick = () => {
    if (isLoggedIn && onGoToHome) {
      onGoToHome()
    } else {
      onSignUpClick()
    }
  }

  return (
    <div className="landing-page">
      <header className="landing-header">
        <div className="landing-header-content">
          <div className="brand-name">威秀影城</div>
          <div className="header-buttons">
            <button onClick={onLoginClick} className="btn-outline">
              登入
            </button>
            <button onClick={onSignUpClick} className="btn-primary">
              註冊
            </button>
          </div>
        </div>
      </header>

      <section className="landing-hero">
        <div className="landing-content">
          <h1 className="hero-title">歡迎來到電影世界</h1>
          <p className="hero-subtitle">享受最新電影，預訂您的座位</p>
          <div className="hero-buttons">
            <button onClick={handleStartClick} className="btn-large-primary">
              開始體驗
            </button>
            <button onClick={onLoginClick} className="btn-large-outline">
              已有帳號？登入
            </button>
          </div>
        </div>

        <div className="features-grid">
          {[
            { title: "最新電影", desc: "瀏覽最新上映的電影" },
            { title: "簡單購票", desc: "快速便捷的購票流程" },
          ].map((feature, i) => (
            <div key={i} className="feature-card">
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-desc">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
