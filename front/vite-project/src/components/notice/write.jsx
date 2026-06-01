import React, { useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Check } from 'lucide-react';
import '../../pages/Notice.css';

function NoticeWrite({ user, onAddNotice }) {
  const data = useRef({ title: "", content: "" });
  const navigate = useNavigate();

  const handleWriteSubmit = (e) => {
    e.preventDefault();
    
    const title = data.current.title;
    const content = data.current.content;

    if (!title.trim() || !content.trim()) return;

    const newNotice = {
      title,
      content,
      author: user?.name || "관리자",
      createdDate: new Date().toISOString()
    };

    if (onAddNotice) {
      onAddNotice(newNotice);
    }
    
    alert('새 공지사항이 등록되었습니다.');
    navigate('/notice');
  };

  return (
    <div className="notice-page container page-fade-in">
      <div className="notice-write-card">
        <div className="write-header">
          <h3>새 공지사항 등록</h3>
          <p>관리자 전용 공지글 작성 공간입니다.</p>
        </div>
        
        <form onSubmit={handleWriteSubmit}>
          <div className="form-group">
            <label className="form-label" htmlFor="notice-title">공지 제목</label>
            <input
              id="notice-title"
              type="text"
              placeholder="공지사항의 제목을 입력하세요."
              onChange={e => { data.current.title = e.target.value; }}
              className="form-input"
              required
            />
          </div>
          
          <div className="form-group">
            <label className="form-label" htmlFor="notice-content">공지 내용</label>
            <textarea
              id="notice-content"
              placeholder="공지할 상세 내용을 줄바꿈을 포함해 자유롭게 적어주세요."
              onChange={e => { data.current.content = e.target.value; }}
              className="form-input textarea-input"
              rows={10}
              required
            />
          </div>
          
          <div className="write-actions">
            <button 
              type="button" 
              onClick={() => navigate('/notice')} 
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

export default NoticeWrite;
