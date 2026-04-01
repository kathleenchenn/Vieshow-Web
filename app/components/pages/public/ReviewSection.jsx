// 檔案: src/components/ReviewSection.js

import React, { useState, useEffect } from 'react';

// 設定 API 基礎路徑
const API_BASE = 'http://localhost/vieshow-api';

function ReviewSection({ movieName, movieId }) {
  const MOCK_USER_ID = 1; 
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showWriteForm, setShowWriteForm] = useState(false);
  const [newReviewContent, setNewReviewContent] = useState('');
  const [newReviewRating, setNewReviewRating] = useState(5);

  // 讀取該電影的影評
  const fetchMovieReviews = async () => {
    if(!movieId) return;
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/reviews_list.php?movie_id=${movieId}`);
      const data = await res.json();
      if (Array.isArray(data)) setReviews(data);
      else setReviews([]);
    } catch (err) {
        setReviews([]);
    } finally {
        setLoading(false);
    }
  };

  useEffect(() => {
    fetchMovieReviews();
  }, [movieId]);

  // 新增影評
 const handleSubmitReview = async (e) => {
  e.preventDefault();
  if (!newReviewContent.trim()) return alert("請輸入內容！");

  try {
    const res = await fetch(`${API_BASE}/reviews_cud.php`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        action: 'create',
        member_id: MOCK_USER_ID,
        movie_id: Number(movieId),
        content: newReviewContent,
        rating: Number(newReviewRating)
      })
    });

    const result = await res.json();
    console.log("API result:", result);

    if (res.ok) {
      alert("評論發表成功！");
      setNewReviewContent('');
      setShowWriteForm(false);
      fetchMovieReviews();
    } else {
      alert(result.error || result.message || "發表失敗");
    }
  } catch (err) {
    alert("連線錯誤");
  }
};


  // 刪除影評
  const handleDelete = async (targetId) => {
    if (!window.confirm("確定刪除？")) return;
    
    try {
        await fetch(`${API_BASE}/reviews_cud.php`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ action: 'delete', member_id: MOCK_USER_ID, review_id: targetId })
        });
        fetchMovieReviews();
    } catch(err) { alert("刪除失敗"); }
  };

  // 按讚
  const handleLike = async (targetId) => {
    if (!MOCK_USER_ID) return alert("請先登入");

    // UI 樂觀更新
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
            body: JSON.stringify({ review_id: targetId, member_id: MOCK_USER_ID })
        });
    } catch(err) { fetchMovieReviews(); /* 失敗回滾 */ }
  };

  return (
    <div className="review-section" style={{ padding: '20px', backgroundColor: '#f9f9f9', marginTop: '20px', borderRadius: '8px' }}>
      <h2>💬 {movieName} 的影評列表</h2>

      {MOCK_USER_ID ? (
        <button onClick={() => setShowWriteForm(!showWriteForm)} style={{ marginBottom: '15px', padding: '8px 15px', cursor: 'pointer' }}>
          {showWriteForm ? '取消撰寫' : '✏️ 撰寫新影評'}
        </button>
      ) : <p>請登入以發表評論。</p>}

      {showWriteForm && (
        <form onSubmit={handleSubmitReview} style={{ border: '1px solid #ddd', padding: '15px', marginBottom: '20px', backgroundColor: '#fff' }}>
          <div style={{ marginBottom: '10px' }}>
            <label>評分：</label>
            <select value={newReviewRating} onChange={(e) => setNewReviewRating(Number(e.target.value))} style={{ marginLeft: '10px' }}>
              {[5,4,3,2,1].map(r => <option key={r} value={r}>{r} 星</option>)}
            </select>
          </div>
          <div style={{ marginBottom: '10px' }}>
            <textarea value={newReviewContent} onChange={(e) => setNewReviewContent(e.target.value)} rows="4" style={{ width: '100%', padding: '8px' }} />
          </div>
          <button type="submit">送出評論</button>
        </form>
      )}

      <div className="reviews-list">
        {loading ? <p>載入中...</p> : reviews.length > 0 ? (
          reviews.map(review => (
            <div key={review.review_id} className="review-card" style={{ borderBottom: '1px solid #eee', padding: '15px 0' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
                <strong>{review.author_name}</strong>
                <span style={{ color: '#ffc107' }}>{'★'.repeat(review.rating)}</span>
              </div>
              <p style={{ margin: '10px 0' }}>{review.content}</p>
              <div style={{ display: 'flex', alignItems: 'center', fontSize: '0.9em', color: '#666' }}>
                <span style={{ marginRight: '15px' }}>{review.create_at}</span>
                
                {/* 修正後的按讚按鈕樣式 */}
                <button 
                  onClick={() => handleLike(review.review_id)}
                  style={{ 
                    background: 'none', 
                    border: 'none', 
                    cursor: 'pointer', 
                    color: review.is_liked ? '#007bff' : '#6c757d', 
                    fontWeight: review.is_liked ? 'bold' : 'normal',
                    fontSize: '1em',
                    display: 'flex', 
                    alignItems: 'center'
                  }}
                >
                  {review.is_liked ? '👍 已讚' : '👍 讚'} 
                  <span style={{ marginLeft: '5px' }}>{review.like_count}</span>
                </button>

                {review.member_id === MOCK_USER_ID && (
                  <button onClick={() => handleDelete(review.review_id)} style={{ marginLeft: '15px', color: 'red', border: 'none', background: 'none', cursor: 'pointer' }}>刪除</button>
                )}
              </div>
            </div>
          ))
        ) : <p style={{ textAlign: 'center', color: '#888' }}>目前還沒有評論，搶頭香！</p>}
      </div>
    </div>
  );
}

export default ReviewSection;