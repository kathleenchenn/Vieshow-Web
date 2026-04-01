"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { useBooking } from "@/app/booking/BookingContext"
import {
  getCinemas,
  getMovies,
  getSchedules,
} from "@/lib/bookingApi"

/* ===== Types ===== */
interface Cinema {
  cinema_id: number
  cinema_name: string
}

interface Movie {
  movie_id: number
  movie_name: string
  version?: string
}

interface Schedule {
  schedule_id: number
  show_date: string
  show_time: string
}


export default function Step1SelectMovie() {
  const router = useRouter()
  const { setBooking } = useBooking()

  const [cinemas, setCinemas] = useState<Cinema[]>([])
  const [movies, setMovies] = useState<Movie[]>([])
  const [schedules, setSchedules] = useState<Schedule[]>([])

  const [cinemaId, setCinemaId] = useState("")
  const [movieId, setMovieId] = useState("")
  const [scheduleId, setScheduleId] = useState("")

  /* ===== Load cinemas ===== */
  useEffect(() => {
    getCinemas().then(setCinemas).catch(console.error)
  }, [])

  /* ===== Cinema → Movies ===== */
  useEffect(() => {
    if (!cinemaId) return
    getMovies(Number(cinemaId)).then((res) => {
      setMovies(res)
      setMovieId("")
      setSchedules([])
    })
  }, [cinemaId])

  /* ===== Movie → Schedules ===== */
  useEffect(() => {
    if (!movieId) return
    getSchedules(Number(movieId)).then(setSchedules)
  }, [movieId])

  /* ===== Next ===== */
  function goNext() {
    if (!cinemaId || !movieId || !scheduleId) {
      alert("請選擇完整資訊")
      return
    }

    const cinema = cinemas.find(c => c.cinema_id === Number(cinemaId))
    const movie = movies.find(m => m.movie_id === Number(movieId))
    const schedule = schedules.find(s => s.schedule_id === Number(scheduleId))

    const data = {
      cinemaId: Number(cinemaId),
      cinemaName: cinema?.cinema_name,
      movieId: Number(movieId),
      movieName: movie?.movie_name,
      version: movie?.version ?? "",
      scheduleId: Number(scheduleId),
      playTime: `${schedule?.show_date}T${schedule?.show_time}`,

    }

    setBooking(data)
    localStorage.setItem("booking_step1", JSON.stringify(data))

    router.push("/booking/step2")
  }

  return (
    <div className="booking-container">
      <div className="booking-card">
        <h2 className="booking-title">🎬 Step1 選擇電影</h2>

        {/* Cinema */}
        <select
          className="select-box"
          value={cinemaId}
          onChange={(e) => setCinemaId(e.target.value)}
        >
          <option value="">選擇影城</option>
          {cinemas.map(c => (
            <option key={c.cinema_id} value={c.cinema_id}>
              {c.cinema_name}
            </option>
          ))}
        </select>

        {/* Movie */}
        <select
          className="select-box"
          value={movieId}
          onChange={(e) => setMovieId(e.target.value)}
          disabled={!cinemaId}
        >
          <option value="">選擇電影</option>
          {movies.map(m => (
            <option key={m.movie_id} value={m.movie_id}>
              {m.movie_name} {m.version && `(${m.version})`}
            </option>
          ))}
        </select>

        {/* Schedule */}
        <select
          className="select-box"
          value={scheduleId}
          onChange={(e) => setScheduleId(e.target.value)}
          disabled={!movieId}
        >
          <option value="">選擇場次</option>
          {schedules.map(s => (
            <option key={s.schedule_id} value={s.schedule_id}>
  {new Date(`${s.show_date}T${s.show_time}`).toLocaleString("zh-TW")}
</option>

          ))}
        </select>

        <button className="confirm-btn" onClick={goNext}>
          下一步 →
        </button>
      </div>
    </div>
  )
}
