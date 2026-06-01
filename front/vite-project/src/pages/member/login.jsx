import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { User, Lock, AlertCircle } from 'lucide-react';
import '../../pages/Member.css';

function MemberLogin({ onLogin }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    if (!username || !password) return;

    fetch("http://localhost:8080/member/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ username, password })
    })
      .then(async (r) => {
        if (!r.ok) {
          const errData = await r.json().catch(() => ({}));
          throw new Error(errData.message || "로그인 정보가 일치하지 않습니다.");
        }
        return r.json();
      })
      .then((dbUser) => {
        const enrichedUser = {
          ...dbUser,
          role: dbUser.username === 'admin' ? 'admin' : 'user',
          grade: dbUser.username === 'admin' ? '마스터 베이커' : '새싹 식빵',
          phone: '',
          allergies: []
        };
        onLogin(enrichedUser);
        setError('');
        alert(`${enrichedUser.name}님 환영합니다!`);
        navigate('/');
      })
      .catch((err) => {
        console.warn("Backend login failed, checking offline mock credentials:", err.message);
        
        // Offline Fallback Mock Credentials
        let authenticatedUser = null;
        if (username === 'admin' && password === 'admin1234') {
          authenticatedUser = {
            username: 'admin',
            name: '김관리',
            email: 'admin@paindemie.com',
            role: 'admin',
            grade: '마스터 베이커',
            phone: '010-1234-5678',
            allergies: []
          };
        } else if (username === 'user' && password === 'user1234') {
          authenticatedUser = {
            username: 'user',
            name: '이지은',
            email: 'user@paindemie.com',
            role: 'user',
            grade: '골든 식빵',
            phone: '010-9876-5432',
            allergies: ['견과류(아몬드/호두)']
          };
        }

        if (authenticatedUser) {
          onLogin(authenticatedUser);
          setError('');
          alert(`${authenticatedUser.name}님 환영합니다! (로컬 데모 세션)`);
          navigate('/');
        } else {
          setError(err.message || '아이디 또는 비밀번호가 올바르지 않습니다.');
        }
      });
  };

  return (
    <div className="member-page container page-fade-in">
      <div className="member-write-card">
        <div className="write-header">
          <h3>Pain de Mie 로그인</h3>
          <p>팡드미 회원으로 로그인하고 갓 구운 식빵을 예약하세요.</p>
        </div>

        <form onSubmit={handleLoginSubmit} className="member-form">
          {error && (
            <div className="error-alert">
              <AlertCircle size={16} />
              <span>{error}</span>
            </div>
          )}
          <div className="form-group">
            <label className="form-label" htmlFor="login-username">아이디 (Username)</label>
            <div className="input-with-icon">
              <User className="input-icon" size={16} />
              <input
                id="login-username"
                type="text"
                placeholder="아이디를 입력하세요"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="form-input"
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="login-password">비밀번호</label>
            <div className="input-with-icon">
              <Lock className="input-icon" size={16} />
              <input
                id="login-password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="form-input"
                required
              />
            </div>
          </div>

          <button type="submit" className="btn btn-primary btn-block">로그인</button>
        </form>

        <div className="member-card-footer">
          <span>아직 계정이 없으신가요?</span>
          <Link to="/member/signup" className="footer-link">회원가입 하기</Link>
        </div>
        
        <div className="test-accounts-info">
          <p><strong>💡 테스트용 계정 안내</strong></p>
          <p>일반 회원: user / user1234</p>
          <p>관리자 계정: admin / admin1234</p>
        </div>
      </div>
    </div>
  );
}

export default MemberLogin;
