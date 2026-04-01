"use client"

import { BookingProvider } from "./BookingContext"

export default function BookingProviderClient({
  children,
}: {
  children: React.ReactNode
}) {
  return <BookingProvider>{children}</BookingProvider>
}
