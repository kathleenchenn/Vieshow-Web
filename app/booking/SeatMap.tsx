import "./SeatMap.css"

interface SeatMapProps {
  selectedSeats: number[]
  onSelect: (seatId: number) => void
}

// 🔹 HARD-CODED SEAT LAYOUT
const rows = ["A", "B", "C", "D"]
const cols = [1, 2, 3, 4, 5, 6]

export default function SeatMap({ selectedSeats, onSelect }: SeatMapProps) {
  return (
    <div className="seat-wrapper">
      <div className="seat-map">
        <div className="screen">SCREEN</div>

        {rows.map((row, rIndex) => (
          <div key={row} className="seat-row">
            <span className="row-label">{row}</span>

            {cols.map((col, cIndex) => {
              const seatId = rIndex * 10 + col
              const isSelected = selectedSeats.includes(seatId)

              return (
                <div
                  key={seatId}
                  className={`seat available ${isSelected ? "selected" : ""}`}
                  onClick={() => onSelect(seatId)}
                >
                  {col}
                </div>
              )
            })}
          </div>
        ))}
      </div>
    </div>
  )
}
