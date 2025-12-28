import { useState } from "react";

export default function Register({ onRegisterSuccess, onSwitchToLogin, users, setUsers }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");

  const handleRegister = (e) => {
    e.preventDefault();
    setError("");

    if (!username || !password || !name || !email||!phone) {
      setError("請填寫完整資料");
      return;
    }

    if (users.some(u => u.phone === phone)) {
      setError("帳號已存在");
      return;
    }

    const newUser = { username, password, name,phone,email };
    setUsers(prev => [...prev, newUser]);
    alert("註冊成功！請登入");
    onSwitchToLogin(); // 切換回登入頁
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
    width: '360px',
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
    textAlign: 'center'
  }}>
    <h2 style={{ color: '#333' }}>註冊</h2>

    <form onSubmit={handleRegister} style={{ display: 'flex', flexDirection: 'column', gap: '15px', textAlign: 'left' }}>
      <label>
        <h3 style={{ marginBottom: '5px', color: '#555', fontSize: '14px' }}>帳號</h3>
        <input
          type="text"
          placeholder="帳號"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
          style={{
            width: '100%',
            padding: '10px',
            borderRadius: '6px',
            border: '1px solid #ccc',
            fontSize: '14px'
          }}
        />
      </label>

      <label>
        <h3 style={{ marginBottom: '5px', color: '#555', fontSize: '14px' }}>密碼</h3>
        <input
          type="password"
          placeholder="密碼"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          style={{
            width: '100%',
            padding: '10px',
            borderRadius: '6px',
            border: '1px solid #ccc',
            fontSize: '14px'
          }}
        />
      </label>

      <label>
        <h3 style={{ marginBottom: '5px', color: '#555', fontSize: '14px' }}>姓名</h3>
        <input
          type="text"
          placeholder="姓名"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          style={{
            width: '100%',
            padding: '10px',
            borderRadius: '6px',
            border: '1px solid #ccc',
            fontSize: '14px'
          }}
        />
      </label>

      <label>
        <h3 style={{ marginBottom: '5px', color: '#555', fontSize: '14px' }}>手機號碼</h3>
        <input
          type="tel"
          placeholder="手機號碼"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          required
          style={{
            width: '100%',
            padding: '10px',
            borderRadius: '6px',
            border: '1px solid #ccc',
            fontSize: '14px'
          }}
        />
      </label>

      <label>
        <h3 style={{ marginBottom: '5px', color: '#555', fontSize: '14px' }}>Email</h3>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          style={{
            width: '100%',
            padding: '10px',
            borderRadius: '6px',
            border: '1px solid #ccc',
            fontSize: '14px'
          }}
        />
      </label>

      <button
        type="submit"
        style={{
          marginTop: '10px',
          padding: '12px',
          borderRadius: '8px',
          border: 'none',
          backgroundColor: '#4CAF50',
          color: '#fff',
          fontSize: '16px',
          cursor: 'pointer',
          transition: '0.3s'
        }}
        onMouseOver={(e) => (e.currentTarget.style.backgroundColor = '#45a049')}
        onMouseOut={(e) => (e.currentTarget.style.backgroundColor = '#4CAF50')}
      >
        註冊
      </button>
    </form>

    {error && <p style={{ color: 'red', fontSize: '14px' }}>{error}</p>}

    <button
      onClick={onSwitchToLogin}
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
      onMouseOver={(e) => {
        e.currentTarget.style.backgroundColor = '#4CAF50';
        e.currentTarget.style.color = '#fff';
      }}
      onMouseOut={(e) => {
        e.currentTarget.style.backgroundColor = '#fff';
        e.currentTarget.style.color = '#4CAF50';
      }}
    >
      返回登入
    </button>
  </div>
</div>

  );
}
