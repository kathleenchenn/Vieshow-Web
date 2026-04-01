"use client"

import React, { useState, useEffect } from 'react';
import type { User } from "@/app/types/User"; // 引入剛剛定義的 User 介面

interface Review {
  review_id: number;
  movie_id: number;
  movie_name: string;
  member_id: number;
  author_name: string;
  rating: number;
  content: string;
  create_at: string;
  like_count: number;
  is_liked: boolean; 
}

interface MovieOption {
  movie_id: number;
  movie_name: string;
}

interface DiscussionPageProps {
  onBack: () => void;
  currentUser: User | null; // 確保這裡接收的是包含 id 的 User
}

const API_BASE = 'http://localhost/vieshow-api';

export default function DiscussionPage({ onBack, currentUser }: DiscussionPageProps) {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [movieOptions, setMovieOptions] = useState<MovieOption[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showWriteForm, setShowWriteForm] = useState(false);
  
  // 訊息提示狀態 (取代 alert)
  const [statusMsg, setStatusMsg] = useState<{type: 'success'|'error', text: string} | null>(null);

  // 撰寫狀態
  const [selectedMovieId, setSelectedMovieId] = useState<number | string>(""); 
  const [newContent, setNewContent] = useState('');
  const [newRating, setNewRating] = useState(5);

  // 編輯狀態
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editContent, setEditContent] = useState('');
  const [editRating, setEditRating] = useState(5);

  // 顯示訊息輔助函式
  const showMessage = (type: 'success'|'error', text: string) => {
    setStatusMsg({ type, text });
    setTimeout(() => setStatusMsg(null), 3000); // 3秒後消失
  };

  // 1. 初始化載入
useEffect(() => {
    const fetchData = async () => {
      try {
        const userParam = currentUser ? `?user_id=${currentUser.accountId}` : '';
        const [reviewsRes, moviesRes] = await Promise.all([
            fetch(`${API_BASE}/reviews_list.php${userParam}`),
            fetch(`${API_BASE}/get_movie_list.php`)
        ]);

        const reviewsData = await reviewsRes.json();
        const moviesData = await moviesRes.json();
        
        if (Array.isArray(reviewsData)) {
            setReviews(reviewsData);
        }
        
        if (Array.isArray(moviesData)) {
            setMovieOptions(moviesData);
            if (moviesData.length > 0) setSelectedMovieId(moviesData[0].movie_id);
        }

      } catch (err) {
        console.error("載入失敗:", err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, [currentUser?.accountId]);

  // 2. 新增 (Create)
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) return showMessage('error', "請先登入！");
    if (!newContent.trim()) return showMessage('error', "請輸入內容！");
    
    try {
      console.log("API_BASE =", API_BASE);
       console.log("Submitting review via POST");
      const res = await fetch(`${API_BASE}/reviews_cud.php`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    action: 'create',
    member_id: currentUser.accountId,
    movie_id: Number(selectedMovieId),
    content: newContent,
    rating: Number(newRating)
  })
});

      const result = await res.json();
      
      if (res.ok) {
        showMessage('success', "影評發表成功！");
        setNewContent('');
        setShowWriteForm(false);
        // 重新讀取
        const refreshRes = await fetch(`${API_BASE}/reviews_list.php`);
        const data = await refreshRes.json();
        if(Array.isArray(data)) setReviews(data);
      } else {
        showMessage('error', result.message || "發表失敗");
      }
    } catch (err) {
      showMessage('error', "連線錯誤，無法發表。");
    }
  };

  // 3. 修改 (Update)
  const saveEdit = async (targetId: number) => {
    if (!editContent.trim()) return showMessage('error', "內容不能為空！");
    if (!currentUser) return;

    try {
      const res = await fetch(`${API_BASE}/reviews_cud.php`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'update',
          member_id: currentUser.accountId, // 使用真實 ID 驗證權限
          review_id: targetId,
          content: editContent,
          rating: editRating
        })
      });
      
      const result = await res.json();

      if (res.ok) {
        showMessage('success', "修改成功！");
        setEditingId(null);
        // 重新讀取
        const refreshRes = await fetch(`${API_BASE}/reviews_list.php`);
        const data = await refreshRes.json();
        if(Array.isArray(data)) setReviews(data);
      } else {
        showMessage('error', result.message || "修改失敗");
      }
    } catch (err) {
      showMessage('error', "連線錯誤");
    }
  };

  // 4. 刪除 (Delete)
  const handleDelete = async (targetId: number) => {
    if (!currentUser) return;
    if (!window.confirm("確定要刪除這則評論嗎？")) return;

    try {
      const res = await fetch(`${API_BASE}/reviews_cud.php`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'delete',
          member_id: currentUser.accountId, 
          review_id: targetId
        })
      });

      const result = await res.json();

      if (res.ok) {
        showMessage('success', "刪除成功");
        const refreshRes = await fetch(`${API_BASE}/reviews_list.php`);
        const data = await refreshRes.json();
        if(Array.isArray(data)) setReviews(data);
      } else {
        showMessage('error', result.message || "刪除失敗");
      }
    } catch (err) {
      showMessage('error', "連線錯誤");
    }
  };

  // 5. 按讚 (Like)
  const handleLike = async (targetId: number) => {
    if (!currentUser) return showMessage('error', "請先登入才能按讚");

    setReviews(prev => prev.map(r => {
        if (r.review_id === targetId) {
            const newLiked = !r.is_liked;
            return { ...r, is_liked: newLiked, like_count: newLiked ? r.like_count + 1 : r.like_count - 1 };
        }
        return r;
    }));

    try {
      await fetch(`${API_BASE}/reviews_like.php`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ review_id: targetId, member_id: currentUser.accountId })
      });
    } catch (err) {
      console.error("按讚失敗");
    }
  };

  // 輔助函式
  const startEdit = (review: Review) => {
    setEditingId(review.review_id);
    setEditContent(review.content);
    setEditRating(review.rating);
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditContent('');
  };

  return (
    <div className="cinema-theme-page">
      
      {/* 訊息提示 (Toast) */}
      {statusMsg && (
        <div style={{
            position: 'fixed', top: '80px', left: '50%', transform: 'translateX(-50%)',
            background: statusMsg.type === 'success' ? '#28a745' : '#dc3545',
            color: '#fff', padding: '10px 20px', borderRadius: '30px', zIndex: 2000,
            boxShadow: '0 4px 10px rgba(0,0,0,0.3)', fontWeight: 'bold'
        }}>
            {statusMsg.text}
        </div>
      )}

      {/* 頂部導航列 */}
      <div className="cinema-top-bar">
        <button onClick={onBack} className="back-btn-styled">
          <span>←</span> 返回首頁
        </button>
        <span style={{ fontWeight: 'bold', color: '#f5c518', fontSize: '1.1rem' }}>
             影評分享專區
        </span>
        <div style={{ width: '80px' }}></div>
      </div>

      <div className="movie-container" style={{ padding: '2rem 2rem 4rem 2rem' }}>
        
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
            <h2 style={{ fontSize: '2.5rem', color: '#fff', marginBottom: '10px' }}>影評討論</h2>
            <p style={{ color: '#aaa' }}>目前使用者：<span style={{color: '#f5c518'}}>{currentUser?.name || currentUser?.email}</span></p>
            
            <button 
                className="toggle-write-btn"
                onClick={() => setShowWriteForm(!showWriteForm)}
            >
                {showWriteForm ? ' 取消撰寫' : '分享影評'}
            </button>
        </div>

        {/* 撰寫表單 */}
        {showWriteForm && (
            <div className="write-review-container">
                <h3 style={{ color: '#f5c518', marginBottom: '1.5rem', borderBottom: '1px solid #333', paddingBottom: '10px' }}>發表新評論</h3>
              
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '20px' }}>
                        <div>
                            <label style={{ color: '#ccc', fontSize: '0.9rem' }}>選擇電影</label>
                            <select 
                                className="dark-select"
                                value={selectedMovieId} 
                                onChange={(e) => setSelectedMovieId(Number(e.target.value))}
                            >
                                {movieOptions.map(m => (
                                    <option key={m.movie_id} value={m.movie_id}>{m.movie_name}</option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label style={{ color: '#ccc', fontSize: '0.9rem' }}>您的評分</label>
                            <select 
                                className="dark-select"
                                value={newRating} 
                                onChange={(e) => setNewRating(Number(e.target.value))}
                            >
                                {[5,4,3,2,1].map(r => <option key={r} value={r}>{r} 顆星 {r===5}</option>)}
                            </select>
                        </div>
                    </div>

                    <div style={{ marginBottom: '20px' }}>
                        <label style={{ color: '#ccc', fontSize: '0.9rem' }}>評論內容</label>
                        <textarea 
                            className="dark-textarea"
                            rows={5}
                            placeholder="撰寫評論..."
                            value={newContent}
                            onChange={(e) => setNewContent(e.target.value)}
                        />
                    </div>

                    <div style={{ textAlign: 'right' }}>
                       <button
  type="button"
  className="submit-btn"
  onClick={handleSubmit}
>
  發布評論
</button>
                    </div>
            </div>
        )}

        {/* 載入中 */}
        {isLoading && (
            <div className="movie-loading-container">
                <div className="movie-spinner"></div>
                <p>載入評論中...</p>
            </div>
        )}

        {/* 評論列表 */}
        <div className="discussion-grid">
            {reviews.map(review => {
                const isEditing = editingId === review.review_id;
                // 判斷：比較評論的 member_id 與當前登入者的 id
                const isMe = currentUser && (Number(review.member_id) === Number(currentUser.accountId)); 

                return (
                    <div key={review.review_id} className="review-card">
                        
                        <div className="review-header">
                            <span className="movie-tag"> {review.movie_name}</span>
                            <span className="review-date">{review.create_at}</span>
                        </div>

                        <div className="user-info-row">
                            <div className="avatar-circle">{review.author_name ? review.author_name[0] : '?'}</div>
                            <div>
                                <div style={{ display: 'flex', alignItems: 'center' }}>
                                    <span className="user-name">{review.author_name}</span>
                                    {isMe && <span className="is-me-tag">我</span>}
                                </div>
                                {isEditing ? (
                                    <select 
                                        value={editRating} 
                                        onChange={(e) => setEditRating(Number(e.target.value))}
                                        className="dark-select"
                                        style={{ marginTop: '5px', padding: '5px', fontSize: '0.9rem' }}
                                    >
                                        {[5,4,3,2,1].map(r => <option key={r} value={r}>{r} 星</option>)}
                                    </select>
                                ) : (
                                    <div className="rating-stars">{'★'.repeat(review.rating)}</div>
                                )}
                            </div>
                        </div>

                        <div className="review-content">
                            {isEditing ? (
                                <textarea 
                                    className="dark-textarea"
                                    value={editContent}
                                    onChange={(e) => setEditContent(e.target.value)}
                                    rows={4}
                                />
                            ) : (
                                review.content
                            )}
                        </div>

                        <div className="review-actions">
                            <button 
                                className={`action-btn ${review.is_liked ? 'liked' : ''}`}
                                onClick={() => handleLike(review.review_id)}
                            >
                                {review.is_liked ? '❤️ 已讚' : '🤍 讚'} 
                                <span>{review.like_count}</span>
                            </button>

                            {/* 只有自己寫的評論才顯示編輯/刪除 */}
                            {isMe && (
                                <div style={{ display: 'flex', gap: '10px' }}>
                                    {isEditing ? (
                                        <>
                                            <button className="action-btn" style={{color: '#4caf50'}} onClick={() => saveEdit(review.review_id)}>儲存</button>
                                            <button className="action-btn" onClick={cancelEdit}>取消</button>
                                        </>
                                    ) : (
                                        <>
                                            <button className="action-btn" onClick={() => startEdit(review)}>編輯</button>
                                            <button className="action-btn delete" onClick={() => handleDelete(review.review_id)}>刪除</button>
                                        </>
                                    )}
                                </div>
                            )}
                        </div>

                    </div>
                );
            })}
        </div>

      </div>
    </div>
  );
}
