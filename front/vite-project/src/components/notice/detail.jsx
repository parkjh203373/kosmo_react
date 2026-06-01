import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Trash2 } from 'lucide-react';
import '../../pages/Notice.css';

// Offline fallback mock data matching list
const FALLBACK_NOTICES = [
  {
    id: 4,
    title: "🍞 팡드미 프리미엄 식빵 단체 예약 및 주문 안내",
    content: "안녕하세요. 팡드미입니다.\n\n어린이집, 회사 간식, 학교 행사 등 단체 주문(10개 이상) 예약이 가능합니다.\n원활한 생산과 품질 유지를 위해 최소 수령일 3일 전에 주문을 부탁드립니다.\n\n자세한 상담은 매장 전화(02-1234-5678) 혹은 Q&A 게시판을 통해 문의해주시면 성심성의껏 안내해 드리겠습니다.",
    author: "관리자",
    createdDate: "2026-05-28T09:00:00Z"
  },
  {
    id: 3,
    title: "🌱 신선한 100% 유기농 밀가루 시험성적서 공개",
    content: "팡드미는 고객님들의 건강한 하루를 위해 캐나다산 및 유기농 밀가루만을 100% 사용합니다.\n매장에 비치된 시험성적서와 수입 신고서를 홈페이지 자료실에서도 열람하실 수 있도록 준비했습니다.\n\n방부제와 보존제를 전혀 사용하지 않아, 아이들의 영양 간식으로도 안심하고 권장해 드립니다.",
    author: "관리자",
    createdDate: "2026-05-26T14:30:00Z"
  },
  {
    id: 2,
    title: "🗓️ 6월 정기 휴무 및 빵 나오는 스케줄 공지",
    content: "팡드미 6월 정기 휴무 및 일정을 안내해 드립니다.\n\n- 매주 월요일: 정기 휴무 (효모 배양 및 대청소)\n- 현충일(6월 6일): 정상 영업 (오전 9시 ~ 오후 9시)\n\n매일 아침 8시 30분부터 순차적으로 따뜻한 식빵이 구워져 나옵니다.\n시간표를 확인하시고 매장에 방문하시면 갓 나온 식빵을 구매하실 수 있습니다.",
    author: "관리자",
    createdDate: "2026-05-24T10:15:00Z"
  },
  {
    id: 1,
    title: "🎉 Pain de Mie 공식 홈페이지 오픈 이벤트!",
    content: "반갑습니다! 천연 발효종 식빵 전문점 '팡드미'입니다.\n\n고객님들과의 원활한 소통 및 편리한 상품 조회를 위해 공식 웹사이트를 개설하였습니다.\n\n[오픈 기념 이벤트]\n회원 가입 후 첫 식빵 예약 주문을 해주시는 모든 고객님께\n매장에서 직접 만든 '더블 라즈베리 수제 잼 미니(100g)'를 증정합니다!\n\n많은 관심과 사랑 부탁드립니다. 감사합니다.",
    author: "관리자",
    createdDate: "2026-05-20T08:00:00Z"
  }
];

function NoticeDetail({ notices, user, onDeleteNotice }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const notice = notices.find(n => n.id === parseInt(id));

  const handleDelete = () => {
    if (window.confirm("정말로 이 공지사항을 삭제하시겠습니까?")) {
      if (onDeleteNotice) {
        onDeleteNotice(parseInt(id));
      }
      alert("삭제되었습니다.");
      navigate('/notice');
    }
  };

  const isAdmin = user?.role === 'admin' || user?.email === 'admin@paindemie.com';

  if (!notice) {
    return (
      <div className="notice-page container">
        <div className="notice-detail-card" style={{ textAlign: 'center' }}>
          <button onClick={() => navigate('/notice')} className="btn-back">
            <ArrowLeft size={16} /> 목록으로 돌아가기
          </button>
          <div className="error-message" style={{ margin: '40px 0' }}>
            <h3>오류</h3>
            <p>해당 공지사항을 찾을 수 없습니다.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="notice-page container page-fade-in">
      <div className="notice-detail-card">
        <button onClick={() => navigate('/notice')} className="btn-back">
          <ArrowLeft size={16} /> 목록으로 돌아가기
        </button>
        
        <div className="detail-header">
          <h2 className="detail-title">{notice.title}</h2>
          <div className="detail-meta">
            <span className="meta-author">작성자: {notice.author || "관리자"}</span>
            <span className="meta-divider">|</span>
            <span className="meta-date">
              등록일: {new Date(notice.createdDate).toLocaleDateString('ko-KR', {
                year: 'numeric',
                month: '2-digit',
                day: '2-digit',
                hour: '2-digit',
                minute: '2-digit'
              })}
            </span>
          </div>
        </div>
        
        <div className="detail-body">
          {notice.content?.split('\n').map((line, idx) => (
            <p key={idx} className="content-paragraph">{line}</p>
          ))}
        </div>

        {isAdmin && (
          <div className="detail-footer-actions">
            <button 
              onClick={handleDelete} 
              className="btn btn-outline btn-delete"
            >
              <Trash2 size={15} /> 삭제
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default NoticeDetail;