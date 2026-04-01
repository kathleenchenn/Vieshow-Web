"use client"

import React, { useState, useEffect } from 'react';

// 定義影城資料介面
interface Cinema {
  cinema_id: string | number;
  cinema_name: string;
  cinema_city: string;
  cinema_address: string;
  cinema_phone: string;
}

interface CinemaListPageProps {
  onBack: () => void;
  onNavigate: (page: string) => void;
  onCinemaSelect: (id: string | number) => void;
}

const API_URL = 'http://localhost/vieshow-api/get_cinema_list.php';

export default function CinemaListPage({ onBack, onNavigate, onCinemaSelect }: CinemaListPageProps) {
  const [cinemas, setCinemas] = useState<Cinema[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchCinemas = async () => {
      try {
        const response = await fetch(API_URL);
        
        if (!response.ok) {
          throw new Error('無法從伺服器載入影城資料');
        }

        const data = await response.json();
        
        if (data.message) {
            throw new Error(data.message);
        }
        
        // 確保資料是陣列
        setCinemas(Array.isArray(data) ? data : []);
        setError(null);

      } catch (err: any) {
        setError(`載入錯誤: ${err.message}`);
      } finally {
        setIsLoading(false);
      }
    };

    fetchCinemas();
  }, []);

  if (isLoading) {
    return (
        <div className="cinema-list-page">
            <div className="movie-loading-container">
                <div className="movie-spinner"></div>
                <p>影城資料載入中...</p>
            </div>
        </div>
    );
  }

  if (error) {
    return (
        <div className="cinema-list-page">
             <div className="movie-loading-container">
                <p style={{color: 'red'}}> {error}</p>
                <button onClick={onBack} className="movie-view-btn">返回首頁</button>
             </div>
        </div>
    );
  }

  return (
    <div className="cinema-list-page">
      <div className="movie-container">
        {/* Header */}
        <header style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2rem' }}>
            <button 
                onClick={onBack}
                style={{ 
                    background: 'rgba(255,255,255,0.1)', 
                    color: 'white', 
                    border: 'none', 
                    padding: '10px 20px', 
                    borderRadius: '8px', 
                    cursor: 'pointer',
                    fontSize: '1rem'
                }}
            >
            ← 返回首頁
            </button>
            <h1 style={{ fontSize: '2rem', fontWeight: 'bold', margin: 0, color: '#f5c518' }}>影城據點</h1>
            <div style={{ width: '100px' }}></div>
        </header>

        <div className="cinema-grid">
          {cinemas.map((cinema) => (
            <div 
              key={cinema.cinema_id} 
              className="cinema-card"
              onClick={() => onCinemaSelect(cinema.cinema_id)} 
            >
              <h3>{cinema.cinema_name}</h3>
              <p> {cinema.cinema_city}</p>
              <p>{cinema.cinema_address}</p>
              <p> {cinema.cinema_phone}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}