"use client"

import { useState, useEffect } from "react"

interface Schedule {
  schedule_id: string | number
  movie_id: string | number
  movie_name: string
  theater_name: string
  show_time: string
  available_seats: number
  total_seats: number
}

interface ScheduleBoardProps {
  cinemaId: string | number
  onNavigate: (page: string) => void
  filterMovieId?: string | number | null
}

const API_URL = "http://localhost/vieshow-api/get_schedules.php"

export default function ScheduleBoard({ cinemaId, onNavigate, filterMovieId }: ScheduleBoardProps) {
  const getTodayString = () => {
    const d = new Date()
    return d.toLocaleDateString("sv-SE")
  }

  const today = getTodayString()

  const [schedules, setSchedules] = useState<Schedule[]>([])
  const [selectedDate, setSelectedDate] = useState(today)
  const [loading, setLoading] = useState(false)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  const dateOptions = Array.from({ length: 5 }, (_, i) => {
    const d = new Date(today)
    d.setDate(d.getDate() + i)
    return d.toISOString().split("T")[0]
  })

  const formatDateDisplay = (dateString: string) => {
    const d = new Date(dateString)
    return `${d.getMonth() + 1}/${d.getDate()}`
  }

 useEffect(() => {
  if (!cinemaId || !filterMovieId) return

  const fetchData = async () => {
    setLoading(true)
    setErrorMessage(null)

    try {
      const url = `${API_URL}?movie_id=${filterMovieId}`
      console.log("[ScheduleBoard] requesting:", url)

      const res = await fetch(url)
      if (!res.ok) {
        throw new Error(`HTTP error! Status: ${res.status}`)
      }

      const data = await res.json()

      if (Array.isArray(data)) {
        setSchedules(data)
      } else {
        console.warn("API response not array:", data)
        setSchedules([])
      }
    } catch (err: any) {
      console.error("ScheduleBoard error:", err)
      setErrorMessage(err.message)
      setSchedules([])
    } finally {
      setLoading(false)
    }
  }

  fetchData()
}, [cinemaId, filterMovieId])


  const filteredSchedules = filterMovieId
    ? schedules.filter((s) => String(s.movie_id) === String(filterMovieId))
    : schedules

  const groupedSchedules = filteredSchedules.reduce(
    (acc, item) => {
      if (!acc[item.movie_name]) {
        acc[item.movie_name] = []
      }
      acc[item.movie_name].push(item)
      return acc
    },
    {} as Record<string, Schedule[]>,
  )

  const handleBooking = (scheduleId: string | number) => {
    localStorage.setItem("booking_schedule_id", String(scheduleId))
    onNavigate("tickets")
  }

  return (
    <div className="schedule-board">
      <h3 className="schedule-title">場次時刻表</h3>

      <div className="date-tabs">
        {dateOptions.map((date) => (
          <button
            key={date}
            onClick={() => setSelectedDate(date)}
            className={`date-tab-btn ${selectedDate === date ? "active" : ""}`}
          >
            {formatDateDisplay(date)}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="movie-loading-container" style={{ height: "150px" }}>
          <div className="movie-spinner"></div>
          <p style={{ marginTop: "10px", color: "#888" }}>載入場次中...</p>
        </div>
      ) : errorMessage ? (
        <div
          style={{
            textAlign: "center",
            padding: "2rem",
            color: "#ff416c",
            border: "1px dashed #ff416c",
            borderRadius: "8px",
          }}
        >
          <p>載入失敗</p>
          <p style={{ fontSize: "0.9rem" }}>{errorMessage}</p>
          <p style={{ fontSize: "0.8rem", color: "#888", marginTop: "10px" }}>請按 F12 查看 Console 了解詳情</p>
        </div>
      ) : filteredSchedules.length === 0 ? (
        <div
          style={{
            textAlign: "center",
            padding: "3rem",
            color: "#888",
            border: "1px dashed #444",
            borderRadius: "8px",
          }}
        >
          <p style={{ fontSize: "1.2rem" }}>查無場次</p>
          <p style={{ fontSize: "0.9rem", marginTop: "5px" }}>
            {filterMovieId ? "該影城此日期沒有這部電影的場次" : "本日無任何場次"}
          </p>
        </div>
      ) : (
        <div>
          {Object.keys(groupedSchedules).map((movieName) => (
            <div key={movieName} className="movie-schedule-group">
              <h4 className="movie-schedule-title">{movieName}</h4>
              <div className="schedule-times-grid">
                {groupedSchedules[movieName].map((sche) => (
                  <div
                    key={sche.schedule_id}
                    className="time-slot-card"
                    onClick={() => handleBooking(sche.schedule_id)}
                  >
                    <div className="time-text">{sche.show_time}</div>
                    <div className="theater-text">{sche.theater_name}</div>
                    <div className={`seats-text ${sche.available_seats > 20 ? "high" : "low"}`}>
                      餘 {sche.available_seats} 席
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}