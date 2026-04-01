"use client"

import React, { useState, useEffect } from 'react';
import ScheduleBoard from './ScheduleBoard'; 

interface Cinema {
    cinema_id: string | number;
    cinema_name: string;
}

interface MovieInfoPageProps {
  movieId: string | number | null;
  onBack: () => void;
  onNavigate: (page: string) => void;
}

const API_MOVIE_INFO = 'http://localhost/vieshow-api/get_movie_info.php';
const API_CINEMA_LIST = 'http://localhost/vieshow-api/get_cinema_list.php';

export default function MovieInfoPage({ movieId, onBack, onNavigate }: MovieInfoPageProps) {
  // 為了加速開發暫用 any，建議補上完整的 MovieDetail interface
  const [movie, setMovie] = useState<any | null>(null);
  const [cinemas, setCinemas] = useState<Cinema[]>([]);
  const [selectedCinemaId, setSelectedCinemaId] = useState<string | number>(""); 
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      if (!movieId) return;
      setIsLoading(true);
      
      try {
        const [movieRes, cinemaRes] = await Promise.all([
            fetch(`${API_MOVIE_INFO}?id=${movieId}`),
            fetch(API_CINEMA_LIST)
        ]);

        const movieData = await movieRes.json();
        const cinemaData = await cinemaRes.json();

        if (movieData.message) throw new Error(movieData.message);

        setMovie(movieData);
        setCinemas(Array.isArray(cinemaData) ? cinemaData : []);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, [movieId]);

  const formatTextWithBreaks = (text: string) => {
    if (!text) return null;
    return text.split('\n').map((line, index) => (
      <React.Fragment key={index}>{line}<br/></React.Fragment>
    ));
  };

  // 圖片載入失敗的備用圖
  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    e.currentTarget.src = 'https://placehold.co/300x450/2a2a2a/fff?text=No+Poster';
  };

  if (isLoading) return <div className="cinema-theme-page" style={{padding:'100px', textAlign:'center'}}>正在載入電影資訊...</div>;
  if (!movie) return <div className="cinema-theme-page" style={{padding:'100px', textAlign:'center'}}>⚠️ 找不到電影資料</div>;
  
  return (
    <div className="cinema-theme-page">
      
      {/* 1. 頂部黏性導航列 */}
      <div className="cinema-top-bar">
        <button onClick={onBack} className="back-btn-styled">
          <span>←</span> 返回列表
        </button>
        <span style={{ fontWeight: 'bold', color: '#f5c518', letterSpacing: '1px' }}>
            線上訂票系統
        </span>
      </div>

      {/* 2. 新版電影標頭區塊 */}
      <div className="movie-header-section">
          
          {/* 背景模糊氛圍圖 */}
          <div className="movie-header-bg-blur">
              <img src={`/images/${movie.movie_img}`} alt="" onError={(e) => e.currentTarget.style.display = 'none'} />
          </div>
          
          {/* 左側：完整大海報 */}
          <div className="poster-container-large">
            <img 
                src={`/images/${movie.movie_img}`} 
                alt={movie.movie_name} 
                onError={handleImageError}
            />
          </div>

          {/* 右側：電影詳細資訊列表 (修改重點) */}
          <div className="movie-header-info" style={{ alignSelf: 'flex-end', paddingBottom: '10px' }}>
              <h1 className="movie-title-main" style={{ marginBottom: '10px' }}>{movie.movie_name}</h1>
              
              {/* 分級標籤 */}
              <div style={{ marginBottom: '20px' }}>
                 <span className="grade-tag">{movie.grade_id}</span>
              </div>

              {/* MOVIE INFO 列表區塊 */}
              <div style={{ 
                  color: '#e0e0e0', 
                  fontSize: '1.1rem', 
                  lineHeight: '1.8',
                  textShadow: '1px 1px 5px rgba(0,0,0,0.8)' 
              }}>
                  {/* 若資料庫有上映日期欄位可加在這裡，目前先省略或使用假資料演示 */}
                  {/* <p style={{ marginBottom: '15px' }}><span style={{color:'#aaa'}}>上映日期：</span> 2025/11/26</p> */}
                  
                  <h3 style={{ 
                      color: '#f5c518', 
                      fontSize: '1.2rem', 
                      margin: '0 0 10px 0', 
                      borderBottom: '1px solid rgba(255,255,255,0.3)', 
                      display: 'inline-block',
                      paddingBottom: '5px'
                  }}>
                      MOVIE INFO
                  </h3>

                  <div style={{ display: 'grid', gridTemplateColumns: 'auto 1fr', gap: '8px 15px', marginTop: '10px' }}>
                      <span style={{color:'#aaa', fontWeight:'bold'}}>導演：</span>
                      <span>{movie.director}</span>

                      <span style={{color:'#aaa', fontWeight:'bold'}}>演員：</span>
                      <span>{movie.actor}</span>

                      <span style={{color:'#aaa', fontWeight:'bold'}}>類型：</span>
                      <span>{movie.movie_type}</span>

                      <span style={{color:'#aaa', fontWeight:'bold'}}>片長：</span>
                      <span>{movie.movie_time} 分鐘</span>
                  </div>
              </div>
          </div>
      </div>
      {/* 標頭區塊結束 */}


      {/* 3. 內容佈局：簡介與訂票選單 */}
      <div className="cinema-layout-grid">
        
        {/* 左欄內容：只保留劇情簡介 */}
        <div className="left-content">
            <div className="info-card">
                <h3 className="section-title">劇情簡介</h3>
                <div className="info-text">
                    {formatTextWithBreaks(movie.movie_info)}
                </div>
            </div>
            

        </div>

        {/* 右欄選單 (Sticky) */}
        <div className="right-content">
            <div className="cinema-select-container" style={{ position: 'sticky', top: '100px', zIndex: 10 }}>
                <h3 className="section-title">快速訂票</h3>
                <p style={{ color: '#aaa', marginBottom: '10px' }}>請選擇觀影影城：</p>
                
                <select
                    className="stylish-select"
                    value={selectedCinemaId}
                    onChange={(e) => setSelectedCinemaId(e.target.value)}
                >
                    <option value="">-- 請選擇影城 --</option>
                    {cinemas.map(cinema => (
                        <option key={cinema.cinema_id} value={cinema.cinema_id}>
                            {cinema.cinema_name}
                        </option>
                    ))}
                </select>

                <button 
                    style={{ 
                        width: '100%', padding: '15px', marginTop: '20px', 
                        background: selectedCinemaId ? '#f5c518' : '#333', 
                        color: selectedCinemaId ? '#000' : '#666',
                        border: 'none', borderRadius: '8px', fontWeight: 'bold', fontSize: '1.1rem',
                        cursor: selectedCinemaId ? 'pointer' : 'not-allowed',
                        transition: '0.3s'
                    }}
                    onClick={() => {
                        if(selectedCinemaId) document.getElementById('schedule-section')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                >
                    {selectedCinemaId ? '查看下方場次' : '請先選擇影城'}
                </button>
            </div>
        </div>

      </div>

      {/* 4. 下方場次表 */}
      {selectedCinemaId && (
        <div id="schedule-section" style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 2rem', position: 'relative', zIndex: 2 }}>
            <div style={{ borderTop: '1px solid #333', margin: '3rem 0' }}></div>
            <ScheduleBoard 
                cinemaId={selectedCinemaId} 
                onNavigate={onNavigate}
                filterMovieId={movieId} 
            />
        </div>
      )}

    </div>
  );
}