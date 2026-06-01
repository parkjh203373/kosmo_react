import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Edit3 } from 'lucide-react';
import '../../pages/Notice.css';

// Offline fallback mock data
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

function NoticeList({ notices, user }) {
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  // Filter notices based on search
  const filteredNotices = notices.filter(notice => 
    notice.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
    (notice.content && notice.content.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const isAdmin = user?.role === 'admin' || user?.email === 'admin@paindemie.com';

  return (
    <div className="notice-page container page-fade-in">
      {/* Page Header */}
      <div className="notice-header-section">
        <h1 className="page-title">NOTICE BOARD</h1>
        <p className="page-subtitle">팡드미의 새로운 소식과 유용한 공지사항을 알려드립니다.</p>
      </div>

      {/* Controls: Search and Admin Write Button */}
      <div className="board-controls">
        <div className="search-bar">
          <Search className="search-icon" size={18} />
          <input
            type="text"
            placeholder="제목 또는 내용으로 검색..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>
        <button onClick={() => navigate('/notice/write')} className="btn btn-primary">
          <Edit3 size={16} />
          공지사항 등록
        </button>
      </div>

      {/* Table List Mode */}
      <div className="table-responsive">
        <table className="notice-board-table">
          <thead>
            <tr>
              <th style={{ width: '8%' }}>번호</th>
              <th style={{ width: '60%' }}>제목</th>
              <th style={{ width: '15%' }}>작성자</th>
              <th style={{ width: '17%' }}>등록일</th>
            </tr>
          </thead>
          <tbody>
            {!user ? (
              <tr>
                <td colSpan="4" className="empty-row" style={{ color: 'var(--accent)', fontWeight: 'bold' }}>
                  🔒 공지사항 목록을 조회하려면 로그인이 필요합니다.
                </td>
              </tr>
            ) : filteredNotices.length === 0 ? (
              <tr>
                <td colSpan="4" className="empty-row">
                  검색된 공지사항이 없습니다.
                </td>
              </tr>
            ) : (
              filteredNotices.map((notice) => (
                <tr 
                  key={notice.id} 
                  onClick={() => navigate(`/notice/detail/${notice.id}`)}
                  className="board-row"
                >
                  <td className="row-id">{notice.id}</td>
                  <td className="row-title">
                    <span className="title-text">{notice.title}</span>
                  </td>
                  <td>
                    <span className="author-badge">{notice.author || "관리자"}</span>
                  </td>
                  <td className="row-date">
                    {new Date(notice.createdDate).toLocaleDateString('ko-KR')}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default NoticeList;