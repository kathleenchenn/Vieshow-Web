import NavigationHeader from "../../ui/navigation-header"
import LoginForm from "./login-form"

interface LoginPageProps {
  onRegisterClick: () => void
  onBackClick: () => void
  onLoginSuccess: (user: { accountId: string; email: string; name?: string; phone?: string }) => void
  onForgotPasswordClick: () => void
}

export default function LoginPage({
  onRegisterClick,
  onBackClick,
  onLoginSuccess,
  onForgotPasswordClick,
}: LoginPageProps) {
  return (
    <div className="login-page">
      <main className="login-container">
        <LoginForm
          onRegisterClick={onRegisterClick}
          onBackClick={onBackClick}
          onLoginSuccess={onLoginSuccess}
          onForgotPasswordClick={onForgotPasswordClick}
        />
      </main>
    </div>
  )
}

