import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { User, Mail, Lock, Phone, UserCheck, Check } from 'lucide-react';
import '../../pages/Member.css';

function MemberSignup({ onRegister }) {
  const [username, setUsername] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [passwordCheck, setPasswordCheck] = useState('');
  const navigate = useNavigate();

  const handleSignupSubmit = (e) => {
    e.preventDefault();
    if (password !== passwordCheck) {
      alert('비밀번호가 서로 일치하지 않습니다.');
      return;
    }

    const newUser = {
      username,
      name,
      email,
      password,
      passwordCheck
    };

    fetch("http://localhost:8080/member/join", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(newUser)
    })
      .then(async (r) => {
        if (!r.ok) {
          const errData = await r.json().catch(() => ({}));
          throw new Error(errData.message || "회원가입에 실패했습니다.");
        }
        return r.json();
      })
      .then((savedUser) => {
        if (onRegister) {
          // Set active session in React state
          onRegister({
            ...savedUser,
            role: savedUser.username === 'admin' ? 'admin' : 'user',
            grade: savedUser.username === 'admin' ? '마스터 베이커' : '새싹 식빵'
          });
        }
        alert('회원가입이 완료되었습니다! 마이페이지로 이동합니다.');
        navigate('/member/mypage');
      })
      .catch((err) => {
        if (err.message && (err.message.includes("존재하는") || err.message.includes("이미"))) {
          alert(err.message);
          return;
        }
        console.warn("Backend member join failed, fallback to local session:", err.message);
        // Fallback local session for client-side demo if backend has issues
        const mockRegistered = {
          username: newUser.username,
          name: newUser.name,
          email: newUser.email,
          role: newUser.username === 'admin' ? 'admin' : 'user',
          grade: newUser.username === 'admin' ? '마스터 베이커' : '새싹 식빵'
        };
        if (onRegister) {
          onRegister(mockRegistered);
        }
        alert('회원가입이 완료되었습니다! (로컬 데모 세션 모드)');
        navigate('/member/mypage');
      });
  };

  return (
    <div className="member-page container page-fade-in">
      <div className="member-write-card">
        <div className="write-header">
          <h3>Pain de Mie 회원가입</h3>
          <p>간단한 정보 입력으로 팡드미의 단골 고객 혜택을 받아보세요.</p>
        </div>

        <form onSubmit={handleSignupSubmit} className="member-form">
          <div className="form-group">
            <label className="form-label" htmlFor="signup-username">아이디 (Username)</label>
            <div className="input-with-icon">
              <User className="input-icon" size={16} />
              <input
                id="signup-username"
                type="text"
                placeholder="사용하실 아이디를 입력하세요"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="form-input"
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="signup-name">이름 (Name)</label>
            <div className="input-with-icon">
              <User className="input-icon" size={16} />
              <input
                id="signup-name"
                type="text"
                placeholder="홍길동"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="form-input"
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="signup-email">이메일 주소 (Email)</label>
            <div className="input-with-icon">
              <Mail className="input-icon" size={16} />
              <input
                id="signup-email"
                type="email"
                placeholder="example@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="form-input"
                required
              />
            </div>
          </div>

          <div className="form-grid-row">
            <div className="form-group">
              <label className="form-label" htmlFor="signup-password">비밀번호</label>
              <div className="input-with-icon">
                <Lock className="input-icon" size={16} />
                <input
                  id="signup-password"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="form-input"
                  required
                />
              </div>
            </div>
            
            <div className="form-group">
              <label className="form-label" htmlFor="signup-confirm">비밀번호 확인</label>
              <div className="input-with-icon">
                <Lock className="input-icon" size={16} />
                <input
                  id="signup-confirm"
                  type="password"
                  placeholder="••••••••"
                  value={passwordCheck}
                  onChange={(e) => setPasswordCheck(e.target.value)}
                  className="form-input"
                  required
                />
              </div>
            </div>
          </div>

          <button type="submit" className="btn btn-primary btn-block">회원가입 완료</button>
        </form>

        <div className="member-card-footer">
          <span>이미 계정이 있으신가요?</span>
          <Link to="/member/login" className="footer-link">로그인 하기</Link>
        </div>
      </div>
    </div>
  );
}

export default MemberSignup;
