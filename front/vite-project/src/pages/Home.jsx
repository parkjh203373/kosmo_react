import React from 'react';
import { Link } from 'react-router-dom';
import { Wheat, Clock, Award, ShieldCheck, ChevronRight } from 'lucide-react';
import Card from '../components/common/Card';
import './Home.css';

// Signature product items (Best 3)
const SIGNATURE_PRODUCTS = [
  {
    id: 1,
    title: "탕종 밀크 식빵",
    description: "국산 1A등급 원유와 프랑스 고메버터로 반죽하여 하루 종일 촉촉하고 부드러운 시그니처 식빵",
    price: 6500,
    image: "/images/milk_bread.png",
    tag: "Best"
  },
  {
    id: 2,
    title: "지리산 천연꿀 식빵",
    description: "지리산 아카시아 천연 벌집 꿀을 반죽에 넣어 은은한 단맛และ 향긋한 풍미가 가득한 식빵",
    price: 7500,
    image: "/images/honey_bread.png",
    tag: "Signature"
  },
  {
    id: 3,
    title: "공주 알밤 식빵",
    description: "달콤하고 고소한 충남 공주 알밤을 아낌없이 가득 채워 묵직하고 든든한 영양 만점 식빵",
    price: 7800,
    image: "/images/chestnut_bread.png",
    tag: "New"
  }
];

function Home({ notices, qnas }) {
  // Take top 3 for preview
  const recentNotices = notices ? notices.slice(0, 3) : [];
  const recentQnas = qnas ? qnas.slice(0, 3) : [];

  return (
    <div className="home-page page-fade-in">
      
      {/* Hero Banner Section */}
      <section className="hero-section">
        <div className="hero-content">
          <div className="hero-badge">
            <Wheat size={16} /> <span>100% 천연 발효종 & 유기농 밀가루</span>
          </div>
          <h1 className="hero-title">
            매일 아침,<br />
            가장 부드러운 시간
          </h1>
          <p className="hero-subtitle">
            24시간 저온 숙성으로 완성된 슬로우 브레드.<br />
            팡드미 식빵은 건강한 재료와 정성으로 맛의 깊이를 더합니다.
          </p>
          <div className="hero-actions">
            <Link to="/products" className="btn btn-primary btn-lg">
              식빵 보러가기
            </Link>
            <a href="#timetable" className="btn btn-outline btn-lg text-white-btn">
              빵 나오는 시간표
            </a>
          </div>
        </div>
        <div className="hero-image-overlay"></div>
      </section>

      {/* Brand Philosophy Section */}
      <section className="philosophy-section container">
        <div className="section-header">
          <span className="section-tag">OUR PHILOSOPHY</span>
          <h2 className="section-title">팡드미가 고집하는 세 가지 약속</h2>
          <p className="section-desc">가족이 먹는다는 마음으로 타협하지 않는 가치를 전합니다.</p>
        </div>
        <div className="philosophy-grid">
          <div className="philosophy-card">
            <div className="icon-wrapper">
              <Clock size={32} />
            </div>
            <h3>24시간 저온 숙성</h3>
            <p>이스트를 최소화하고 천연 발효종을 사용해 24시간 동안 천천히 숙성하여 소화가 잘되고 쫄깃합니다.</p>
          </div>
          <div className="philosophy-card">
            <div className="icon-wrapper">
              <Award size={32} />
            </div>
            <h3>최고급 프랑스산 버터</h3>
            <p>화학 첨가물이나 가공 버터가 아닌, 자연 방목 우유로 만든 프랑스산 AOP 인증 고메버터만을 사용합니다.</p>
          </div>
          <div className="philosophy-card">
            <div className="icon-wrapper">
              <ShieldCheck size={32} />
            </div>
            <h3>무항생제 & 유기농</h3>
            <p>100% 유기농 밀가루와 무항생제 유정란만을 엄선하여 아이들도 안심하고 먹을 수 있는 빵을 굽습니다.</p>
          </div>
        </div>
      </section>

      {/* Signature Products Section */}
      <section className="signature-section">
        <div className="container">
          <div className="section-header-row">
            <div className="section-header-left">
              <span className="section-tag">SIGNATURE MENU</span>
              <h2 className="section-title">이번 주 인기 시그니처</h2>
            </div>
            <Link to="/products" className="view-more-link">
              전체 메뉴 보기 <ChevronRight size={16} />
            </Link>
          </div>
          <div className="signature-grid">
            {SIGNATURE_PRODUCTS.map(product => (
              <div key={product.id} className="signature-item">
                <Card 
                  image={product.image}
                  title={product.title}
                  description={product.description}
                  price={product.price}
                  tag={product.tag}
                  onClick={() => {}}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timetable Section */}
      <section id="timetable" className="timetable-section container">
        <div className="section-header">
          <span className="section-tag">BAKING TIME</span>
          <h2 className="section-title">갓 구운 따끈한 식빵 나오는 시간</h2>
          <p className="section-desc">오븐에서 갓 나온 가장 맛있는 순간을 만나보세요.</p>
        </div>
        <div className="timetable-card">
          <div className="timetable-row">
            <div className="time-badge">08:30</div>
            <div className="timetable-info">
              <h4>오전 첫 빵 (베이직 라인)</h4>
              <p>탕종 밀크 식빵, 호밀 식빵, 브리오슈 식빵</p>
            </div>
          </div>
          <div className="timetable-row">
            <div className="time-badge">10:30</div>
            <div className="timetable-info">
              <h4>오전 두 번째 빵 (토핑 라인)</h4>
              <p>공주 알밤 식빵, 더블 치즈 식빵, 지리산 천연꿀 식빵</p>
            </div>
          </div>
          <div className="timetable-row">
            <div className="time-badge">13:30</div>
            <div className="timetable-info">
              <h4>오후 마지막 빵 (디저트 라인)</h4>
              <p>초코 리플 식빵, 올리브 바질 식빵, 블루베리 마블 식빵</p>
            </div>
          </div>
          <p className="timetable-tip">* 빵 나오는 시간은 매장 사정에 따라 10~15분 정도 차이가 발생할 수 있으며, 조기 품절될 수 있습니다.</p>
        </div>
      </section>

      {/* Board Summary Sections (Notice & QnA) */}
      <section className="board-summary-section">
        <div className="container board-summary-grid">
          
          {/* Recent Notice Box */}
          <div className="summary-box">
            <div className="summary-header">
              <h3>공지사항</h3>
              <Link to="/notice" className="btn-icon-link">
                더보기 <ChevronRight size={16} />
              </Link>
            </div>
            <div className="summary-list">
              {recentNotices.length > 0 ? (
                recentNotices.map(notice => (
                  <Link key={notice.id} to="/notice" className="summary-item">
                    <span className="summary-title">{notice.title}</span>
                    <span className="summary-date">{new Date(notice.createdDate).toLocaleDateString()}</span>
                  </Link>
                ))
              ) : (
                <div className="summary-empty">등록된 공지사항이 없습니다.</div>
              )}
            </div>
          </div>

          {/* Recent QnA Box */}
          <div className="summary-box">
            <div className="summary-header">
              <h3>질문답변</h3>
              <Link to="/qna" className="btn-icon-link">
                더보기 <ChevronRight size={16} />
              </Link>
            </div>
            <div className="summary-list">
              {recentQnas.length > 0 ? (
                recentQnas.map(qna => (
                  <Link key={qna.id} to="/qna" className="summary-item">
                    <span className="summary-title">
                      {qna.isSecret ? "🔒 비밀글입니다." : qna.title}
                    </span>
                    <span className={`status-badge ${qna.replies && qna.replies.length > 0 ? 'completed' : 'pending'}`}>
                      {qna.replies && qna.replies.length > 0 ? '답변완료' : '답변대기'}
                    </span>
                  </Link>
                ))
              ) : (
                <div className="summary-empty">등록된 질문답변이 없습니다.</div>
              )}
            </div>
          </div>

        </div>
      </section>

    </div>
  );
}

export default Home;
