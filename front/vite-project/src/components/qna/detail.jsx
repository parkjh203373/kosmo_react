import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, MessageSquare, Send, Lock } from 'lucide-react';
import '../../pages/QnA.css';

function QnaDetail({ qnas, onAddReply, onDeleteQna, user }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [replyContent, setReplyContent] = useState('');

  const qna = qnas.find(q => q.id === parseInt(id));
  const isAdmin = user?.role === 'admin' || user?.email === 'admin@paindemie.com';

  const handleReplySubmit = (e) => {
    e.preventDefault();
    if (!replyContent.trim()) return;

    const newReply = {
      author: user?.name || "관리자",
      content: replyContent,
      createdDate: new Date().toISOString()
    };

    if (onAddReply) {
      onAddReply(parseInt(id), newReply);
    }
    setReplyContent('');
  };

  const handleDelete = () => {
    if (window.confirm("정말로 이 Q&A 글을 삭제하시겠습니까?")) {
      if (onDeleteQna) {
        onDeleteQna(parseInt(id));
      }
      alert("삭제되었습니다.");
      navigate('/qna');
    }
  };

  if (!qna) {
    return (
      <div className="qna-page container">
        <div className="qna-detail-card" style={{ textAlign: 'center' }}>
          <button onClick={() => navigate('/qna')} className="btn-back">
            <ArrowLeft size={16} /> 목록으로 돌아가기
          </button>
          <div className="error-message" style={{ margin: '40px 0' }}>
            <h3>오류</h3>
            <p>해당 질문글을 찾을 수 없습니다.</p>
          </div>
        </div>
      </div>
    );
  }

  // Security Check: If secret and not authorized, redirect back to list
  const isAuthorized = !qna.isSecret || isAdmin || (user && qna.author === user.name) || qna.isUnlocked;
  if (!isAuthorized) {
    // If not authorized, redirect back to qna list
    return (
      <div className="qna-page container">
        <div className="qna-detail-card" style={{ textAlign: 'center' }}>
          <div className="error-message" style={{ margin: '40px 0' }}>
            <h3>접근 불가</h3>
            <p>이 비밀글은 작성자 또는 관리자만 볼 수 있습니다.</p>
          </div>
          <button onClick={() => navigate('/qna')} className="btn btn-outline">
            목록으로 돌아가기
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="qna-page container page-fade-in">
      <div className="qna-detail-card">
        <button onClick={() => navigate('/qna')} className="btn-back">
          <ArrowLeft size={16} /> 목록으로 돌아가기
        </button>
        
        {/* Question Header */}
        <div className="qna-detail-header">
          <div className="qna-status-row">
            <span className={`qna-status-badge ${qna.replies?.length > 0 ? 'completed' : 'pending'}`}>
              {qna.replies?.length > 0 ? '답변완료' : '답변대기'}
            </span>
            {qna.isSecret && (
              <span className="qna-secret-badge">
                <Lock size={12} className="inline-icon" /> 비밀글
              </span>
            )}
          </div>
          <h2 className="qna-detail-title">{qna.title}</h2>
          <div className="detail-meta">
            <span className="meta-author">작성자: {qna.author}</span>
            <span className="meta-divider">|</span>
            <span className="meta-date">
              등록일: {new Date(qna.createdDate).toLocaleDateString('ko-KR', {
                year: 'numeric',
                month: '2-digit',
                day: '2-digit',
                hour: '2-digit',
                minute: '2-digit'
              })}
            </span>
          </div>
        </div>

        {/* Question Content */}
        <div className="qna-detail-body">
          {qna.content.split('\n').map((line, idx) => (
            <p key={idx} className="content-paragraph">{line}</p>
          ))}
        </div>

        {/* Reply Thread Section */}
        <div className="qna-replies-section">
          <h3 className="replies-title">
            <MessageSquare size={18} className="inline-icon" /> 
            답변 ({qna.replies?.length || 0})
          </h3>
          
          {qna.replies && qna.replies.length > 0 ? (
            <div className="replies-list">
              {qna.replies.map((reply, idx) => (
                <div key={idx} className="reply-card">
                  <div className="reply-header">
                    <span className="reply-author">{reply.author}</span>
                    <span className="reply-date">
                      {new Date(reply.createdDate).toLocaleString('ko-KR')}
                    </span>
                  </div>
                  <div className="reply-body">
                    {reply.content.split('\n').map((line, rIdx) => (
                      <p key={rIdx} className="reply-paragraph">{line}</p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="no-replies">
              아직 답변이 등록되지 않았습니다. 잠시만 기다려주세요.
            </div>
          )}

          {/* Admin Reply Form */}
          {isAdmin && (
            <form onSubmit={handleReplySubmit} className="reply-form">
              <div className="form-group">
                <label className="form-label" htmlFor="reply-input">답변 작성하기 (관리자용)</label>
                <textarea
                  id="reply-input"
                  value={replyContent}
                  onChange={(e) => setReplyContent(e.target.value)}
                  placeholder="답변 내용을 작성해 주세요."
                  className="form-input reply-textarea"
                  rows={4}
                  required
                />
              </div>
              <div className="reply-submit-row">
                <button type="submit" className="btn btn-primary">
                  <Send size={14} /> 답변 등록
                </button>
              </div>
            </form>
          )}
        </div>

        <div className="qna-footer-actions">
          {(isAdmin || (user && qna.author === user.name)) && (
            <button 
              onClick={handleDelete} 
              className="btn btn-outline btn-delete"
            >
              삭제
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default QnaDetail;
