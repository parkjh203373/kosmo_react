import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { User, AlertCircle, ShoppingBag, ShieldCheck, Heart } from 'lucide-react';
import '../../pages/Member.css';

function MyPage({ user }) {
  const navigate = useNavigate();

  // Mock Purchase History for My Page
  const mockOrders = [
    {
      id: "PM-20260528-09",
      date: "2026-05-28",
      items: "탕종 밀크 식빵 1개, 공주 알밤 식빵 1개",
      totalPrice: 14300,
      status: "수령 대기",
      bakingTime: "2026-05-29 오전 10:30 (예약 수령)"
    },
    {
      id: "PM-20260520-04",
      date: "2026-05-20",
      items: "지리산 천연꿀 식빵 1개, 얼그레이 밀크 스프레드 1개",
      totalPrice: 16500,
      status: "수령 완료",
      bakingTime: "2026-05-20 오후 14:00 (수령 완료)"
    }
  ];

  if (!user) {
    return (
      <div className="member-page container page-fade-in flex-center">
        <div className="member-card">
          <AlertCircle size={40} className="warning-icon" />
          <h2>로그인이 필요합니다</h2>
          <p className="card-desc">마이페이지는 회원 로그인 후 이용 가능합니다.</p>
          <Link to="/member/login" className="btn btn-primary btn-block">로그인 페이지로 이동</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="member-page container page-fade-in mypage-layout">
      {/* Profile Card */}
      <div className="profile-section-card">
        <div className="profile-user-avatar">
          <User size={36} className="avatar-icon" />
        </div>
        
        <div className="profile-user-details">
          <div className="profile-username-row">
            <span className="profile-name">{user.name}</span>
            <span className="profile-role-badge">{user.role === 'admin' ? '관리자' : '일반 회원'}</span>
          </div>
          <span className="profile-email">{user.email}</span>
          <span className="profile-phone">{user.phone}</span>
        </div>

        <hr className="profile-divider-line" />

        {/* Membership Grade Card */}
        <div className="membership-grade-card">
          <div className="grade-card-header">
            <Heart className="grade-heart" size={16} />
            <span>회원 등급</span>
          </div>
          <span className="membership-grade-name">{user.grade}</span>
          <p className="grade-benefit">
            {user.grade === '마스터 베이커' 
              ? '최고 권한의 관리자 계정입니다.' 
              : user.grade === '골든 식빵' 
              ? '식빵 예약 시 5% 상시 할인 혜택이 적용됩니다.' 
              : '식빵 첫 예약 시 무료 수제 잼 증정 쿠폰 제공!'}
          </p>
        </div>

        {/* Allergy Summary */}
        <div className="allergy-summary-box">
          <div className="allergy-summary-header">
            <ShieldCheck className="shield-icon" size={16} />
            <span>등록된 식품 알레르기</span>
          </div>
          <div className="allergy-badges">
            {user.allergies && user.allergies.length > 0 ? (
              user.allergies.map(allergy => (
                <span key={allergy} className="allergy-badge-item">{allergy}</span>
              ))
            ) : (
              <span className="no-allergy-text">등록된 식품 알레르기 유발원이 없습니다.</span>
            )}
          </div>
        </div>
      </div>

      {/* Orders and Content Area */}
      <div className="mypage-content-area">
        {/* Reservation/Order History */}
        <div className="mypage-section-card">
          <h3 className="section-title-mypage">
            <ShoppingBag size={20} className="inline-icon" /> 식빵 당일 수령 예약 내역
          </h3>
          
          <div className="orders-list">
            {mockOrders.map(order => (
              <div key={order.id} className="order-item-card">
                <div className="order-item-header">
                  <span className="order-id-label">예약번호 {order.id}</span>
                  <span className={`order-status-tag ${order.status === '수령 완료' ? 'received' : 'waiting'}`}>
                    {order.status}
                  </span>
                </div>
                <div className="order-item-details">
                  <h4 className="order-title-text">{order.items}</h4>
                  <p className="order-time-text">예약 수령일: {order.bakingTime}</p>
                  <div className="order-price-row">
                    <span className="order-price-label">결제 금액</span>
                    <span className="order-price-val">{order.totalPrice.toLocaleString()}원</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default MyPage;
