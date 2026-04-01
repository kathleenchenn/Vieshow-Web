import type { ReactNode } from "react"
import BookingProviderClient from "./BookingProviderClient"
import "./booking.css"

export default function BookingLayout({
  children,
}: {
  children: ReactNode
}) {
  return (
    <BookingProviderClient>
      {children}
    </BookingProviderClient>
  )
}
