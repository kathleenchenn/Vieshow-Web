"use client"

import React, { useState, useEffect } from 'react';

// 定義活動資料介面
interface EventItem {
  event_id: string | number;
  event_title: string;
  event_sdate: string;
  event_edate: string;
  event_info: string;
}

interface ActivityPageProps {
  onBack: () => void;
}

const API_URL = 'http://192.168.56.1/vieshow-api/get_event_list.php';

export default function ActivityPage({ onBack }: ActivityPageProps) {
  const [events, setEvents] = useState<EventItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const response = await fetch(API_URL);
        
        if (!response.ok) {
          throw new Error('無法從伺服器載入活動資料');
        }

        const data = await response.json();
        
        if (data.message) {
            throw new Error(data.message);
        }
        
        setEvents(Array.isArray(data) ? data : []);
        setError(null);

      } catch (err: any) {
        setError(`載入錯誤: ${err.message}`);
        console.error("Fetch error:", err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchEvents();
  }, []);

  // 載入中
  if (isLoading) {
    return (
      <div className="cinema-theme-page">
        <div className="cinema-top-bar">
            <button onClick={onBack} className="back-btn-styled">← 返回</button>
        </div>
        <div className="movie-loading-container">
            <div className="movie-spinner"></div>
            <p>正在載入最新活動...</p>
        </div>
      </div>
    );
  }

  // 錯誤處理
  if (error) {
    return (
      <div className="cinema-theme-page">
        <div className="cinema-top-bar">
            <button onClick={onBack} className="back-btn-styled">← 返回</button>
        </div>
        <div className="movie-loading-container">
            <p style={{color: '#ff416c'}}>⚠️ {error}</p>
            <button onClick={() => window.location.reload()} className="back-btn-styled" style={{marginTop: '1rem'}}>
                重試
            </button>
        </div>
      </div>
    );
  }

  return (
    <div className="cinema-theme-page">
      
      {/* Header */}
      <div className="cinema-top-bar">
        <button onClick={onBack} className="back-btn-styled">
          <span>←</span> 返回首頁
        </button>
        <h1 style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#f5c518', margin: 0 }}>
            🎉 活動公告
        </h1>
        <div style={{ width: '80px' }}></div>
      </div>

      <div className="movie-container" style={{ paddingTop: '2rem' }}>
        
        <div style={{ marginBottom: '3rem', textAlign: 'center' }}>
            <h2 style={{ fontSize: '2.5rem', color: '#fff', marginBottom: '10px' }}>最新消息與優惠</h2>
            <p style={{ color: '#aaa' }}>掌握第一手影城活動資訊</p>
        </div>

        {/* 活動列表網格 */}
        <div className="activity-grid">
            {events.map((event) => (
                <div key={event.event_id} className="activity-card">
                    <h3 className="activity-title">{event.event_title}</h3>
                    <div className="activity-date">
                        📅 活動期間: {event.event_sdate} ~ {event.event_edate}
                    </div>
                    <p className="activity-content">{event.event_info}</p>
                </div>
            ))}
        </div>

        {events.length === 0 && (
            <div style={{ textAlign: 'center', padding: '3rem', color: '#666', border: '1px dashed #333', borderRadius: '12px' }}>
                目前沒有進行中的活動。
            </div>
        )}

      </div>
    </div>
  );
}
