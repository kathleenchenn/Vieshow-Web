"use client"

import React, { useState, useEffect } from 'react';

interface Movie {
  movie_id: string | number;
  movie_name: string;
  status: string;
  movie_img: string;
  movie_type: string;
}

// 1. 這裡必須定義 onMovieSelect 的型別
interface MovieListPageProps {
  onBack: () => void;
  onNavigate: (page: string) => void;
  onMovieSelect: (id: string | number) => void; 
}

const API_URL = 'http://localhost/vieshow-api/get_movie_list.php';

// 2. 這裡的參數必須解構出 onMovieSelect，否則下面會找不到變數
export default function MovieListPage({ onBack, onNavigate, onMovieSelect }: MovieListPageProps) {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filter, setFilter] = useState<'all' | 'hot' | 'upcoming'>('all'); // 補回篩選狀態

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const response = await fetch(API_URL);
        if (!response.ok) throw new Error('無法從伺服器載入電影資料');
        
        const data = await response.json();
        if (data.message) throw new Error(data.message);
        
        setMovies(Array.isArray(data) ? data : []);
        setError(null);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };

    fetchMovies();
  }, []); 

  // 篩選邏輯
  const displayedMovies = movies.filter(movie => {
    if (filter === 'hot') return movie.status === '熱映中';
    if (filter === 'upcoming') return movie.status === '即將上映';
    return true;
  });

  // 篩選按鈕樣式
  const getFilterBtnStyle = (isActive: boolean) => ({
    padding: '8px 24px',
    borderRadius: '30px',
    border: 'none',
    cursor: 'pointer',
    fontWeight: 'bold' as const,
    backgroundColor: isActive ? '#f5c518' : 'rgba(255, 255, 255, 0.1)',
    color: isActive ? '#000' : '#fff',
    transition: 'all 0.3s ease',
    fontSize: '0.95rem'
  });

  if (isLoading) {
    return (
      <div className="movie-list-page">
         <div className="movie-loading-container">
            <div className="movie-spinner"></div>
            <p>電影資料載入中...</p>
         </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="movie-list-page">
        <div className="movie-loading-container">
            <p style={{ color: '#ff416c' }}> {error}</p>
            <button 
                onClick={() => window.location.reload()} 
                className="movie-view-btn"
                style={{ marginTop: '1rem', transform: 'none' }}
            >
                重試
            </button>
        </div>
      </div>
    );
  }
  
  return (
    <div className="movie-list-page">
      <div className="movie-container">
        
        <header style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2.5rem' }}>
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
            <h1 style={{ fontSize: '2rem', fontWeight: 'bold', margin: 0, color: '#f5c518' }}>電影列表</h1>
            <div style={{ width: '100px' }}></div>
        </header>

        {/* 篩選按鈕區塊 */}
        <div style={{ display: 'flex', gap: '15px', justifyContent: 'center', marginBottom: '3rem', flexWrap: 'wrap' }}>
          <button onClick={() => setFilter('all')} style={getFilterBtnStyle(filter === 'all')}>
              全部電影
          </button>
          <button onClick={() => setFilter('hot')} style={getFilterBtnStyle(filter === 'hot')}>
               熱映中
          </button>
          <button onClick={() => setFilter('upcoming')} style={getFilterBtnStyle(filter === 'upcoming')}>
               即將上映
          </button>
        </div>

        {/* 電影網格 */}
        <div className="movie-grid">
            {displayedMovies.length > 0 ? (
                displayedMovies.map((movie) => (
                    <div 
                      key={movie.movie_id} 
                      className="movie-card" 
                      // 3. 這裡呼叫 onMovieSelect，現在參數裡有它了，就不會報錯
                      onClick={() => onMovieSelect(movie.movie_id)} 
                    >
                      <div className="movie-poster-wrapper">
                        <img 
                            src={`/images/${movie.movie_img}`} 
                            alt={movie.movie_name} 
                            onError={(e) => { (e.target as HTMLImageElement).src = 'https://placehold.co/300x450?text=No+Image'; }} 
                        />
                        <span className={`movie-badge ${movie.status === '熱映中' ? 'hot' : 'upcoming'}`}>
                          {movie.status}
                        </span>
                        <div className="movie-overlay">
                            <button className="movie-view-btn">查看詳情</button>
                        </div>
                      </div>
                      <div className="movie-content">
                        <h3 className="movie-title">{movie.movie_name}</h3>
                        <div className="movie-type">{movie.movie_type}</div>
                      </div>
                    </div>
                ))
            ) : (
                <div className="movie-loading-container" style={{ gridColumn: '1 / -1' }}>
                    <p>目前沒有符合條件的電影</p>
                </div>
            )}
        </div>
        
      </div>
    </div>
  );
}