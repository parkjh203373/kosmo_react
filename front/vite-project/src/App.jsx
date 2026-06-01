import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/common/Layout';
import Home from './pages/Home';
import Products from './pages/Products';

// Notice Route Components
import NoticeList from './components/notice/list';
import NoticeDetail from './components/notice/detail';
import NoticeWrite from './components/notice/write';

// QnA Route Components
import QnaList from './components/qna/list';
import QnaDetail from './components/qna/detail';
import QnaWrite from './components/qna/write';

// Member Route Components
import MemberLogin from './pages/member/login';
import MemberSignup from './pages/member/signup';
import MyPage from './pages/member/mypage';

// Initial Mock Databases (Fallback for QnA)
const INITIAL_QNAS = [
  {
    id: 2,
    title: "알레르기가 있는데 달걀이 안 들어간 빵이 있을까요?",
    content: "저희 아이가 달걀 알레르기가 있어서 조심스러운데요.\n팡드미 식빵 중 혹시 달걀이 안 들어가는 메뉴가 어떤 것인지 알고 싶습니다.",
    author: "김민아",
    createdDate: "2026-05-27T15:20:00Z",
    isSecret: false,
    replies: [
      {
        author: "관리자",
        content: "안녕하세요, 김민아 고객님! 팡드미입니다.\n\n달걀 알레르기가 있는 아이를 위해 문의해 주셔서 감사합니다.\n저희 대표 메뉴인 '탕종 밀크 식빵', '지리산 천연꿀 식빵', '미니 올리브 바질 식빵' 등은 반죽에 달걀이 전혀 들어가지 않습니다.\n\n다만, 프랑스 브리오슈 식빵과 일부 디저트 식빵은 노른자가 들어가므로 피해주셔야 합니다.\n또한 동일한 제조 시설에서 달걀을 사용하므로 민감할 경우 미량 교차오염이 있을 수 있으니 주의를 부탁드립니다.\n\n더 궁금한 점이 있으시면 언제든지 문의해 주세요. 감사합니다!",
        createdDate: "2026-05-27T16:05:00Z"
      }
    ]
  },
  {
    id: 1,
    title: "단체 주문 가격 할인 혜택 문의드립니다.",
    content: "회사 세미나 간식용으로 탕종 밀크 식빵 30개를 예약 주문하려고 합니다.\n30개 이상 주문 시 단체 할인이 적용되는지 궁금합니다.\n금요일 아침 9시까지 배송이나 매장 수령이 가능한지도 확인 부탁드립니다.",
    author: "박상우",
    createdDate: "2026-05-25T11:10:00Z",
    isSecret: true,
    password: "1234",
    replies: [
      {
        author: "관리자",
        content: "안녕하세요, 박상우 고객님!\n회사 단체 주문 문의 감사드립니다.\n\n30개 이상 단체 주문의 경우 10% 할인이 적용되며, 필요 시 개별 커팅 및 포장 작업 서비스도 지원해 드립니다.\n또한 이번 주 금요일 오전 9시 매장 수령은 당연히 가능하십니다. (해당 분량은 첫 배킹 타임인 오전 8시 30분에 맞춰 신선하게 준비해 드립니다.)\n\n상세 일정 및 결제 영수증 발급 등을 위해 매장(02-1234-5678)으로 전화 연락 주시거나 마이페이지 연락처로 연락 드리겠습니다. 감사합니다!",
        createdDate: "2026-05-25T13:40:00Z"
      }
    ]
  }
];

// Initial Notices fallback state
const INITIAL_NOTICES_FALLBACK = [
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

function App() {
  // Authentication State (initialized from localStorage)
  const [user, setUser] = useState(() => {
    try {
      const savedUser = localStorage.getItem('user');
      return savedUser ? JSON.parse(savedUser) : null;
    } catch (e) {
      console.warn("Failed to parse user from localStorage", e);
      return null;
    }
  });

  // Client states
  const [notices, setNotices] = useState([]);
  const [qnas, setQnas] = useState(INITIAL_QNAS);

  // Fetch notices from Spring Boot backend on mount/auth state change
  useEffect(() => {
    if (!user || !user.accessToken) {
      setNotices([]);
      return;
    }

    fetch("http://localhost:8080/notice/list", {
      headers: {
        "Authorization": `Bearer ${user.accessToken}`
      }
    })
      .then((r) => {
        if (!r.ok) throw new Error("Backend response not OK");
        return r.json();
      })
      .then((data) => {
        // Sort descending by id
        const sortedData = data.sort((a, b) => b.id - a.id);
        setNotices(sortedData);
      })
      .catch((err) => {
        console.warn("Backend notice fetch failed:", err.message);
        setNotices([]);
      });
  }, [user]);

  // Authentication Handlers (persisted to localStorage)
  const handleLogin = (loggedInUser) => {
    setUser(loggedInUser);
    localStorage.setItem('user', JSON.stringify(loggedInUser));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  const handleRegister = (registeredUser) => {
    setUser(registeredUser);
    localStorage.setItem('user', JSON.stringify(registeredUser));
  };

  // Notice client addition (POSTs to backend and updates state)
  const handleAddNotice = (newNotice) => {
    fetch("http://localhost:8080/notice/add", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(newNotice)
    })
      .then((r) => {
        if (!r.ok) throw new Error("Backend save failed");
        return r.json();
      })
      .then((savedNotice) => {
        setNotices(prev => [savedNotice, ...prev]);
      })
      .catch((err) => {
        console.warn("Backend notice add failed, saving to local state only:", err.message);
        // Fallback local update if backend is offline/has issues
        setNotices(prev => [
          {
            ...newNotice,
            id: prev.length > 0 ? Math.max(...prev.map(n => n.id)) + 1 : 1
          },
          ...prev
        ]);
      });
  };

  const handleDeleteNotice = (id) => {
    setNotices(prev => prev.filter(n => n.id !== id));
  };

  // QnA Handlers
  const handleAddQna = (newQna) => {
    const qnaWithId = {
      ...newQna,
      id: qnas.length > 0 ? Math.max(...qnas.map(q => q.id)) + 1 : 1
    };
    
    setQnas(prev => [qnaWithId, ...prev]);

    // Mock Admin Auto-Response after 2 seconds to simulate interactive server
    setTimeout(() => {
      setQnas(prevQnas => 
        prevQnas.map(qna => {
          if (qna.id === qnaWithId.id) {
            const autoReply = {
              author: "관리자",
              content: `안녕하세요, ${qna.author} 고객님! 팡드미 식빵 전문점을 찾아주셔서 대단히 감사합니다.\n\n남겨주신 문의 내용('${qna.title}')이 등록되었습니다.\n저희 베이커리 쉐프가 문의 사항 확인 후 1:1 상담 답변을 오늘 영업시간 내에 신속히 답변해 드리도록 하겠습니다.\n\n(참고: 당일 예약 변경이나 취소, 배송 시간 급한 변경은 매장 번호 02-1234-5678로 직접 연락 주시면 즉각 처리가 가능합니다.)`,
              createdDate: new Date().toISOString()
            };
            return {
              ...qna,
              replies: [...(qna.replies || []), autoReply]
            };
          }
          return qna;
        })
      );
    }, 2000);
  };

  const handleAddReply = (qnaId, newReply) => {
    setQnas(prev => prev.map(qna => {
      if (qna.id === qnaId) {
        return {
          ...qna,
          replies: [...(qna.replies || []), newReply]
        };
      }
      return qna;
    }));
  };

  const handleDeleteQna = (id) => {
    setQnas(prev => prev.filter(q => q.id !== id));
  };

  return (
    <BrowserRouter>
      <Layout user={user} onLogout={handleLogout}>
        <Routes>
          {/* Main Home Route */}
          <Route path="/" element={<Home notices={notices} qnas={qnas} />} />
          
          {/* Product Introduction Route */}
          <Route path="/products" element={<Products />} />
          
          {/* Notice Routes (separate URL endpoints) */}
          <Route 
            path="/notice" 
            element={user ? <NoticeList notices={notices} user={user} /> : <Navigate to="/member/login" replace />} 
          />
          <Route 
            path="/notice/detail/:id" 
            element={user ? <NoticeDetail notices={notices} user={user} onDeleteNotice={handleDeleteNotice} /> : <Navigate to="/member/login" replace />} 
          />
          <Route 
            path="/notice/write" 
            element={user ? <NoticeWrite user={user} onAddNotice={handleAddNotice} /> : <Navigate to="/member/login" replace />} 
          />
          
          {/* Q&A Routes (separate URL endpoints) */}
          <Route 
            path="/qna" 
            element={<QnaList qnas={qnas} user={user} />} 
          />
          <Route 
            path="/qna/detail/:id" 
            element={
              <QnaDetail 
                qnas={qnas} 
                onAddReply={handleAddReply} 
                onDeleteQna={handleDeleteQna} 
                user={user} 
              />
            } 
          />
          <Route 
            path="/qna/write" 
            element={<QnaWrite user={user} onAddQna={handleAddQna} />} 
          />

          {/* Member Management Routes (separate URL endpoints) */}
          <Route 
            path="/member/login" 
            element={<MemberLogin onLogin={handleLogin} />} 
          />
          <Route 
            path="/member/signup" 
            element={<MemberSignup onRegister={handleRegister} />} 
          />
          <Route 
            path="/member/mypage" 
            element={<MyPage user={user} />} 
          />

          {/* Redirect undefined routes to Home */}
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
