"use client"

import React, { useState, useEffect } from 'react';
import ScheduleBoard from './ScheduleBoard'; 

// 定義影城詳細資料介面
interface CinemaDetail {
  cinema_id: string | number;
  cinema_name: string;
  cinema_img: string;
  cinema_phone: string;
  cinema_address: string;
  cinema_info: string;
  cinema_traffic: string;
}

interface CinemaInfoPageProps {
  cinemaId: string | number | null;
  onBack: () => void;
  onNavigate: (page: string) => void;
}

const API_BASE_URL = 'http://localhost/vieshow-api/get_cinema_info.php';

export default function CinemaInfoPage({ cinemaId, onBack, onNavigate }: CinemaInfoPageProps) {
  const [cinema, setCinema] = useState<CinemaDetail | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchCinemaInfo = async () => {
      if (!cinemaId) return;

      setIsLoading(true);
      setError(null);
      
      const API_URL = `${API_BASE_URL}?id=${cinemaId}`;

      try {
        const response = await fetch(API_URL);
        
        if (!response.ok) {
          throw new Error('無法載入影城資訊');
        }

        const data = await response.json();
        
        if (data.message || !data.cinema_id) { 
            throw new Error(data.message || '找不到該影城資訊。');
        }

        setCinema(data);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };

    fetchCinemaInfo();
  }, [cinemaId]); 

  // Loading 狀態
  if (isLoading) {
    return (
      <div className="cinema-info-page">
         <div className="movie-loading-container">
            <div className="movie-spinner"></div>
            <p>影城詳細資訊載入中...</p>
         </div>
      </div>
    );
  }

  // Error 狀態
  if (error || !cinema) {
    return (
      <div className="cinema-info-page">
        <div className="movie-loading-container">
           <p style={{ color: '#ff416c' }}> {error || '找不到影城資訊'}</p>
           <button onClick={onBack} className="movie-view-btn">返回列表</button>
        </div>
      </div>
    );
  }
  
  return (
    <div className="cinema-info-page">
      <div className="movie-container">
        
        {/* Header: 返回按鈕 */}
        <div style={{ marginBottom: '1.5rem' }}>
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
            ← 返回影城列表
            </button>
        </div>

        {/* Hero Image Section (大圖與標題) */}
        <div className="cinema-hero-section">
             <img 
                src={`/images/${cinema.cinema_img}`} 
                alt={cinema.cinema_name} 
                onError={(e) => { (e.target as HTMLImageElement).src = 'https://placehold.co/1200x400?text=Cinema+Image'; }}
            />
            <div className="cinema-hero-overlay">
                <h1>{cinema.cinema_name}</h1>
            </div>
        </div>

        {/* 詳細資訊 Grid (上半部：介紹與聯絡) */}
        <div className="cinema-details-grid">
            
            {/* 左側：影城介紹與交通 */}
            <div className="left-column">
                <div className="cinema-section-block">
                    <h3>影城簡介</h3>
                    <p className="cinema-info-text">{cinema.cinema_info}</p>
                </div>

                <div className="cinema-section-block">
                    <h3>交通資訊</h3>
                    <p className="cinema-info-text">{cinema.cinema_traffic}</p>
                </div>
            </div>

            {/* 右側：聯絡資訊 */}
            <div className="right-column">
                <div className="cinema-section-block" style={{ position: 'sticky', top: '20px' }}>
                    <h3>聯絡資訊</h3>
                    <p style={{ marginBottom: '15px', fontSize: '1.1rem' }}>
                        <strong>地址:</strong> <br/>
                        <span style={{ color: '#ccc', display: 'block', marginTop: '5px' }}>{cinema.cinema_address}</span>
                    </p>
                    <p style={{ fontSize: '1.1rem' }}>
                        <strong>電話:</strong> <br/>
                        <span style={{ color: '#ccc', display: 'block', marginTop: '5px' }}>{cinema.cinema_phone}</span>
                    </p>
                    
                    {/* 小提示：引導使用者往下看場次 */}
                    <div style={{ marginTop: '20px', padding: '15px', background: 'rgba(245, 197, 24, 0.1)', borderRadius: '8px', border: '1px solid #f5c518' }}>
                        <p style={{ margin: 0, color: '#f5c518', textAlign: 'center' }}>
                            往下滑動查看場次
                        </p>
                    </div>
                </div>
            </div>

        </div>

        {/* 分隔線與標題 */}
        <div style={{ margin: '4rem 0 2rem 0', borderTop: '1px solid #333', paddingTop: '2rem' }}></div>

        {/* 下半部：場次時刻表 (ScheduleBoard) */}
        {/* 這裡使用獨立的區塊，讓寬度可以延展，不會被擠在 Grid 裡 */}
        <div id="schedule-section">
            {cinemaId && (
                <ScheduleBoard 
                    cinemaId={cinemaId} 
                    onNavigate={onNavigate}
                />
            )}
        </div>

      </div>
    </div>
  );
}