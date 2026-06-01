import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Check } from 'lucide-react';
import '../../pages/QnA.css';

function QnaWrite({ user, onAddQna }) {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [isSecret, setIsSecret] = useState(false);
  const [postPassword, setPostPassword] = useState('');
  const navigate = useNavigate();

  const handleWriteSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;
    if (isSecret && !postPassword.trim()) return;

    const newQna = {
      title,
      content,
      author: user?.name || "비회원",
      createdDate: new Date().toISOString(),
      isSecret,
      password: isSecret ? postPassword : null,
      replies: []
    };

    if (onAddQna) {
      onAddQna(newQna);
    }

    alert('질문이 등록되었습니다. (2초 후 관리자 자동 모킹 답변이 작성됩니다)');
    navigate('/qna');
  };

  return (
    <div className="qna-page container page-fade-in">
      <div className="qna-write-card">
        <div className="write-header">
          <h3>질문 등록하기</h3>
          <p>매장 정보, 상품 수량 예약, 알레르기 성분 등 질문 내용을 입력해주세요.</p>
        </div>
        
        <form onSubmit={handleWriteSubmit}>
          <div className="form-group">
            <label className="form-label" htmlFor="qna-title">질문 제목</label>
            <input
              id="qna-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="질문 제목을 간단히 요약해 주세요."
              className="form-input"
              required
            />
          </div>
          
          <div className="form-group">
            <label className="form-label" htmlFor="qna-content">질문 내용</label>
            <textarea
              id="qna-content"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="문의하실 내용을 자유롭게 적어주세요."
              className="form-input textarea-input"
              rows={8}
              required
            />
          </div>

          {/* Secret Settings */}
          <div className="secret-settings-box">
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={isSecret}
                onChange={(e) => setIsSecret(e.target.checked)}
                className="checkbox-input"
              />
              <span className="checkbox-text">🔒 비밀글로 작성하기</span>
            </label>
            
            {isSecret && (
              <div className="secret-password-input-group animate-slide-up">
                <label className="form-label mini-label" htmlFor="qna-password">글 비밀번호</label>
                <input
                  id="qna-password"
                  type="password"
                  value={postPassword}
                  onChange={(e) => setPostPassword(e.target.value)}
                  placeholder="비밀번호 설정"
                  className="form-input mini-input"
                  maxLength={12}
                  required={isSecret}
                />
              </div>
            )}
          </div>
          
          <div className="write-actions">
            <button 
              type="button" 
              onClick={() => navigate('/qna')} 
              className="btn btn-outline"
            >
              취소
            </button>
            <button type="submit" className="btn btn-primary">
              <Check size={16} /> 등록 완료
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default QnaWrite;
