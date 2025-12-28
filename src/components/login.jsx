import { useState } from "react";

export default function Login({ users, onLoginSuccess, onSwitchToRegister }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    setError("");

    // ✅ 從 props.users 找使用者
    const user = users.find(u => u.username === username);
    if (!user) return setError("帳號不存在");
    if (user.password !== password) return setError("密碼錯誤");

    onLoginSuccess(user); // ✅ 登入成功
  };

  return (
    <div style={{
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  minHeight: '100vh',
  backgroundColor: '#f0f2f5',
  fontFamily: 'Arial, sans-serif'
}}>
  <div style={{
    backgroundColor: '#fff',
    padding: '40px',
    borderRadius: '12px',
    boxShadow: '0 6px 18px rgba(0,0,0,0.1)',
    width: '320px',
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
    textAlign: 'center'
  }}>
    <h2 style={{ color: '#333' }}>登入</h2>

    <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
      <input
        type="text"
        placeholder="帳號"
        value={username}
        onChange={e => setUsername(e.target.value)}
        required
        style={{
          padding: '10px',
          borderRadius: '6px',
          border: '1px solid #ccc',
          fontSize: '14px'
        }}
      />
      <input
        type="password"
        placeholder="密碼"
        value={password}
        onChange={e => setPassword(e.target.value)}
        required
        style={{
          padding: '10px',
          borderRadius: '6px',
          border: '1px solid #ccc',
          fontSize: '14px'
        }}
      />
      <button
        type="submit"
        style={{
          padding: '12px',
          borderRadius: '8px',
          border: 'none',
          background: 'linear-gradient(90deg, #4CAF50, #45a049)',
          color: '#fff',
          fontSize: '16px',
          cursor: 'pointer',
          transition: '0.3s'
        }}
        onMouseOver={e => e.currentTarget.style.opacity = 0.9}
        onMouseOut={e => e.currentTarget.style.opacity = 1}
      >
        登入
      </button>
    </form>

    {error && <p style={{ color: 'red', fontSize: '14px' }}>{error}</p>}

    <button
      onClick={onSwitchToRegister}
      style={{
        marginTop: '10px',
        padding: '10px',
        borderRadius: '8px',
        border: '1px solid #4CAF50',
        backgroundColor: '#fff',
        color: '#4CAF50',
        fontSize: '14px',
        cursor: 'pointer',
        transition: '0.3s'
      }}
      onMouseOver={e => {
        e.currentTarget.style.backgroundColor = '#4CAF50';
        e.currentTarget.style.color = '#fff';
      }}
      onMouseOut={e => {
        e.currentTarget.style.backgroundColor = '#fff';
        e.currentTarget.style.color = '#4CAF50';
      }}
    >
      註冊新帳號
    </button>
  </div>
</div>

  );
}
