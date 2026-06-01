import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Lock, MessageSquare } from 'lucide-react';
import '../../pages/QnA.css';

function QnaList({ qnas, user }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [passwordPromptId, setPasswordPromptId] = useState(null);
  const [passwordInput, setPasswordInput] = useState('');
  const [passwordError, setPasswordError] = useState(false);
  const navigate = useNavigate();

  // Filter based on search
  const filteredQnas = qnas.filter(qna => 
    qna.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
    (qna.content && qna.content.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const canAccessQna = (qna) => {
    if (!qna.isSecret) return true;
    if (user?.role === 'admin') return true;
    if (user && qna.author === user.name) return true;
    return qna.isUnlocked; // Temporary state check
  };

  const handleRowClick = (qna) => {
    if (!canAccessQna(qna)) {
      setPasswordPromptId(qna.id);
      setPasswordInput('');
      setPasswordError(false);
    } else {
      navigate(`/qna/detail/${qna.id}`);
    }
  };

  const handlePasswordSubmit = (e) => {
    e.preventDefault();
    const qna = qnas.find(q => q.id === passwordPromptId);
    if (qna && qna.password === passwordInput) {
      qna.isUnlocked = true; // Unlock temporarily
      setPasswordPromptId(null);
      setPasswordError(false);
      navigate(`/qna/detail/${qna.id}`);
    } else {
      setPasswordError(true);
    }
  };

  return (
    <div className="qna-page container page-fade-in">
      {/* Page Header */}
      <div className="qna-header-section">
        <h1 className="page-title">Q&A BOARD</h1>
        <p className="page-subtitle">궁금하신 사항을 남겨주시면 성심성의껏 답변해 드립니다.</p>
      </div>

      {/* Controls */}
      <div className="board-controls">
        <div className="search-bar">
          <Search className="search-icon" size={18} />
          <input
            type="text"
            placeholder="질문 검색..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>
        <button onClick={() => navigate('/qna/write')} className="btn btn-primary">
          <MessageSquare size={16} />
          질문 작성하기
        </button>
      </div>

      {/* Table Mode */}
      <div className="table-responsive">
        <table className="qna-board-table">
          <thead>
            <tr>
              <th style={{ width: '8%' }}>번호</th>
              <th style={{ width: '12%' }}>답변상태</th>
              <th style={{ width: '48%' }}>제목</th>
              <th style={{ width: '15%' }}>작성자</th>
              <th style={{ width: '17%' }}>등록일</th>
            </tr>
          </thead>
          <tbody>
            {filteredQnas.length === 0 ? (
              <tr>
                <td colSpan="5" className="empty-row">
                  등록된 질문답변이 없습니다.
                </td>
              </tr>
            ) : (
              filteredQnas.map((qna) => (
                <tr 
                  key={qna.id} 
                  onClick={() => handleRowClick(qna)}
                  className="board-row"
                >
                  <td className="row-id">{qna.id}</td>
                  <td>
                    <span className={`status-badge-outline ${qna.replies?.length > 0 ? 'completed' : 'pending'}`}>
                      {qna.replies?.length > 0 ? '답변완료' : '답변대기'}
                    </span>
                  </td>
                  <td className="row-title">
                    <div className="title-container">
                      {qna.isSecret ? (
                        <>
                          <Lock size={14} className="lock-icon" />
                          <span className="title-text secret-title">비밀글입니다.</span>
                        </>
                      ) : (
                        <span className="title-text">{qna.title}</span>
                      )}
                    </div>
                  </td>
                  <td>
                    <span className="author-badge">{qna.author}</span>
                  </td>
                  <td className="row-date">
                    {new Date(qna.createdDate).toLocaleDateString('ko-KR')}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Secret Password Prompt Overlay */}
      {passwordPromptId && (
        <div className="password-prompt-overlay">
          <div className="password-prompt-card animate-slide-up">
            <Lock className="prompt-lock-icon" size={32} />
            <h3>비밀번호 확인</h3>
            <p>이 게시글은 작성자가 비밀글로 설정했습니다.<br />글 작성 시 입력한 비밀번호를 입력해주세요.</p>
            
            <form onSubmit={handlePasswordSubmit}>
              <div className="form-group">
                <input
                  type="password"
                  placeholder="비밀번호 4자리"
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  className={`form-input center-text ${passwordError ? 'error-border' : ''}`}
                  maxLength={12}
                  required
                  autoFocus
                />
                {passwordError && <span className="error-text-span">비밀번호가 일치하지 않습니다.</span>}
              </div>
              <div className="prompt-actions">
                <button 
                  type="button" 
                  onClick={() => setPasswordPromptId(null)} 
                  className="btn btn-outline"
                >
                  취소
                </button>
                <button type="submit" className="btn btn-primary">
                  확인
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default QnaList;
