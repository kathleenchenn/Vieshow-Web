"use client"

import { useState, useEffect } from "react"
import LoginPage from "@/app/components/pages/auth/login-page"
import RegistrationPage from "@/app/components/pages/auth/registration-page"
import ForgotPasswordPage from "@/app/components/pages/auth/forgot-password-page"
import AccountPage from "@/app/components/pages/auth/account-page"
import LandingPage from "@/app/components/pages/public/landing-page"
import HomePage from "@/app/components/pages/public/homepage"
import TicketsPage from "@/app/components/pages/public/tickets-page"
import SnacksPage from "@/app/components/pages/public/snacks-page"
import PlaceholderPage from "@/app/components/pages/public/placeholder-page"
import InquiryPage from "@/app/components/pages/member/inquiry-page"
import MemberChangePage from "@/app/components/pages/member/member-change-page"
import TopUpCardPage from "@/app/components/pages/member/top-up-card-page"
import MovieList from "@/app/components/pages/public/MovieListPage"
import MovieInfoPage from "@/app/components/pages/public/MovieInfoPage"
import CinemaListPage from "@/app/components/pages/public/CinemaListPage"
import CinemaInfoPage from "@/app/components/pages/public/CinemaInfoPage"
import ActivityPage from "@/app/components/pages/public/ActivityPage"
import DiscussionPage from "@/app/components/pages/public/DiscussionPage"
import type { User } from "@/app/types/User";


export default function Home() {
  const [currentPage, setCurrentPage] = useState("landing")
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [currentUser, setCurrentUser] = useState<User | null>(null)
  const [selectedMovieId, setSelectedMovieId] = useState<string | number | null>(null)
  const [selectedCinemaId, setSelectedCinemaId] = useState<string | number | null>(null)

   useEffect(() => {
    const savedUser = localStorage.getItem("currentUser")
    if (savedUser) {
      try {
        const parsedUser = JSON.parse(savedUser);
        // 簡單驗證是否有 id，確保舊的暫存資料不會導致錯誤
        if (parsedUser && parsedUser.accountId) {
            setIsLoggedIn(true)
            setCurrentUser(parsedUser)
            setCurrentPage("home")
        } else {
            // 如果是舊格式(沒ID)，清除它
            localStorage.removeItem("currentUser");
        }
      } catch (e) {
        localStorage.removeItem("currentUser");
      }
    }
  }, [])

  const handleLogin = (user: User) => {
    setIsLoggedIn(true)
    setCurrentUser(user)
    localStorage.setItem("currentUser", JSON.stringify(user))
    setCurrentPage("home")
  }

  const handleLogout = () => {
    setIsLoggedIn(false)
    setCurrentUser(null)
    localStorage.removeItem("currentUser")
    setCurrentPage("landing")
  }

  const handleBackToLanding = () => {
    setCurrentPage("landing")
  }

  const handleCinemaSelect = (id: string | number) => {
    setSelectedCinemaId(id)       
    setCurrentPage("cinema-info") 
  }

  const handleNavigate = (page: string) => {
    if (
      !isLoggedIn &&
      ["tickets", "check-tickets", "points", "snacks", "account", "inquiry", "member-change", "top-up", "discussion"].includes(page)
    ) {
      setCurrentPage("login")
      return
    }
    setCurrentPage(page)
  }

  const handleUpdateUser = (updatedUser: User) => {
    setCurrentUser(updatedUser)
    localStorage.setItem("currentUser", JSON.stringify(updatedUser))
  }

  const handleMovieSelect = (movieId: string | number) => {
    setSelectedMovieId(movieId)
    setCurrentPage("movie-info")
  }

  if (currentPage === "landing") {
    return (
      <LandingPage
        onSignUpClick={() => setCurrentPage("register")}
        onLoginClick={() => (isLoggedIn ? setCurrentPage("home") : setCurrentPage("login"))}
        isLoggedIn={isLoggedIn}
        onGoToHome={() => setCurrentPage("home")}
      />
    )
  }

  if (!isLoggedIn) {
    return (
      <>
        {currentPage === "login" && (
          <LoginPage
            onRegisterClick={() => setCurrentPage("register")}
            onBackClick={() => setCurrentPage("landing")}
            onLoginSuccess={handleLogin}
            onForgotPasswordClick={() => setCurrentPage("forgot-password")}
          />
        )}
        {currentPage === "forgot-password" && <ForgotPasswordPage onBackToLogin={() => setCurrentPage("login")} />}
        {currentPage === "register" && (
          <RegistrationPage
            onBackToLogin={() => setCurrentPage("login")}
            onBackToHome={() => setCurrentPage("landing")}
            onRegisterSuccess={handleLogin}
          />
        )}
      </>
    )
  }

  return (
    <>
      {currentPage === "home" && (
        <HomePage
          onLogout={handleLogout}
          currentUser={currentUser}
          onNavigate={handleNavigate}
          onBackToLanding={handleBackToLanding}
          onMovieSelect={handleMovieSelect}
        />
      )}
      
      {currentPage === "movie-list" && (
        <MovieList 
            onBack={() => setCurrentPage("home")} 
            onNavigate={handleNavigate} 
            onMovieSelect={handleMovieSelect}
        />
      )}

      {currentPage === "movie-info" && (
        <MovieInfoPage 
            movieId={selectedMovieId}
            onBack={() => setCurrentPage("movie-list")}
            onNavigate={handleNavigate}
        />
      )}

      {currentPage === "cinemas" && (
        <CinemaListPage 
            onBack={() => setCurrentPage("home")} 
            onNavigate={handleNavigate}
            onCinemaSelect={handleCinemaSelect} 
        />
      )}

      {currentPage === "cinema-info" && (
        <CinemaInfoPage 
            cinemaId={selectedCinemaId}
            onBack={() => setCurrentPage("cinemas")} 
            onNavigate={handleNavigate}
        />
      )}

      {currentPage === "activities" && (
        <ActivityPage 
            onBack={() => setCurrentPage("home")} 
        />
      )}

      {currentPage === "discussion" && (
        <DiscussionPage 
            onBack={() => setCurrentPage("home")} 
            currentUser={currentUser} // 這裡傳入的 currentUser 現在包含 id 了
        />
      )}

      {currentPage === "snacks" && <SnacksPage onBack={() => setCurrentPage("home")} />}

      {currentPage === "tickets" && <TicketsPage onBack={() => setCurrentPage("home")} onNavigate={handleNavigate} />}
      {currentPage === "account" && <AccountPage onBack={() => setCurrentPage("home")} currentUser={currentUser} />}
      {currentPage === "inquiry" && <InquiryPage onBack={() => setCurrentPage("home")} currentUser={currentUser} />}
      {currentPage === "member-change" && (
        <MemberChangePage onBack={() => setCurrentPage("home")} currentUser={currentUser} onLogout={handleLogout} />
      )}
      {currentPage === "top-up" && <TopUpCardPage onBack={() => setCurrentPage("home")} currentUser={currentUser} />}
      {currentPage === "check-tickets" && (
        <PlaceholderPage
          onBack={() => setCurrentPage("home")}
          title="查詢票券"
          description="您可以在這裡查詢訂票紀錄"
        />
      )}
      {currentPage === "points" && (
        <PlaceholderPage
          onBack={() => setCurrentPage("home")}
          title="點數兌換"
          description="您可以在這裡使用積分兌換優惠"
        />
      )}
    </>
  )
}