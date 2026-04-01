"use client"

import { createContext, useContext, useState } from "react"
export interface BookingData {
  cinemaId?: number
  cinemaName?: string
  movieId?: number
  movieName?: string
  version?: string
  scheduleId?: number
  playTime?: string

  totalTickets?: number      // ✅ ADD THIS
  seats?: number[]
}

interface BookingContextType {
  booking: BookingData
  setBooking: (data: Partial<BookingData>) => void
}

const BookingContext = createContext<BookingContextType | null>(null)

export function BookingProvider({ children }: { children: React.ReactNode }) {
  const [booking, setBookingState] = useState<BookingData>({})

  function setBooking(data: Partial<BookingData>) {
    setBookingState(prev => ({ ...prev, ...data }))
  }

  return (
    <BookingContext.Provider value={{ booking, setBooking }}>
      {children}
    </BookingContext.Provider>
  )
}

export function useBooking() {
  const ctx = useContext(BookingContext)
  if (!ctx) {
    throw new Error("useBooking must be used inside BookingProvider")
  }
  return ctx
}
