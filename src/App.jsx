import { useState } from "react";
import { Routes, Route, Link } from "react-router-dom";
import RecordList from "./components/RecordList";
import PostList from "./components/PostList";
import Login from "./components/login";
import Register from "./components/Register";
import ProtectedRoute from "./components/ProtectedRoute";
import AppointmentForm from "./components/AppointmentForm";
import ProfileMenu from "./components/ProfileMenu";
import ProfilePage from "./ProfilePage";

function Home() {
  return <h1>寵物預約系統</h1>;
}

function App() {
  const [loggedIn, setLoggedIn] = useState(false);

  // 初始化前端使用者
  const [users, setUsers] = useState([
  { username: "0", password: "0", name: "測試使用者", email: "test@example.com", role: "customer" },
  { username: "1", password: "1", name: "管理者", email: "admin@example.com", role: "admin" }
]);


  const [currentUser, setCurrentUser] = useState(null);
  const [records, setRecords] = useState([]);
  const [posts, setPosts] = useState([]);
  const [showRegister, setShowRegister] = useState(false);

  // 新增預約紀錄
  const handleAddRecord = (data) => {
    if (!currentUser) return;
    setRecords([...records, { ...data, owner: currentUser.username , status: "待確認" }]);
  };
  const handleConfirmRecord = (record) => {
  setRecords(records.map(r => 
    r === record ? { ...r, status: "已確認" } : r
  ));
};

  // 新增貼文
  const handleAddPost = (newPostOrArray, isUpdate = false) => {
    if (isUpdate) {
      setPosts(newPostOrArray);
    } else {
      setPosts([...posts, { ...newPostOrArray, owner: currentUser?.username || "匿名" }]);
    }
  };
  const handleDeletePost = (post) => {
    setPosts(posts.filter(p => p !== post));
  };
// 管理者
const pendingRecords = currentUser?.role === "admin"
  ? records.filter(r => r.status === "待確認")
  : currentUser
    ? records.filter(r => r.owner === currentUser.username && r.status === "待確認")
    : [];

const confirmedRecords = currentUser
  ? records.filter(r => r.status === "已確認" && (currentUser.role === "admin" || r.owner === currentUser.username))
  : [];

  const filteredPosts = posts;

  const handleLogout = () => {
    setLoggedIn(false);
    setCurrentUser(null);
  };

  // 尚未登入
  if (!loggedIn) {
    return showRegister ? (
      <Register
        users={users}
        setUsers={setUsers}
        onSwitchToLogin={() => setShowRegister(false)}
      />
    ) : (
      <Login
        users={users} // ✅ 確保這裡傳入父元件 users
        onLoginSuccess={(user) => {
          setCurrentUser(user);
          setLoggedIn(true); // ✅ 必須有
        }}
        onSwitchToRegister={() => setShowRegister(true)}
      />
    );
  }

  // 已登入
  return (
    <>
      <nav>
        <Link to="/home">主畫面</Link> |{" "}
        {currentUser.role === "customer" && <Link to="/appointments">預約表單</Link>} |{" "}
        <Link to="/records">預約紀錄</Link> |{" "}
        <Link to="/posts">寵物論壇</Link> |{" "}
        {currentUser && <ProfileMenu currentUser={currentUser} onLogout={handleLogout} />}
      </nav>

      <Routes>
        <Route
          path="/home"
          element={<ProtectedRoute loggedIn={loggedIn}><Home /></ProtectedRoute>}
        />
        <Route
          path="/profile"
          element={<ProtectedRoute loggedIn={loggedIn}><ProfilePage currentUser={currentUser} /></ProtectedRoute>}
        />
        <Route
          path="/appointments"
          element={
            <ProtectedRoute loggedIn={loggedIn}>
              {currentUser.role === "customer" ? (
                <AppointmentForm onAddRecord={handleAddRecord} />
              ) : (
                <h2>管理者無法新增預約</h2>
              )}
            </ProtectedRoute>
          }
        />
        <Route
          path="/records"
          element={
            <ProtectedRoute loggedIn={loggedIn}>
              <div>
                <RecordList
                  records={pendingRecords}
                  currentUser={currentUser}
                  onConfirm={handleConfirmRecord}
                  title="待確認預約"

                />
                <RecordList
                  records={confirmedRecords}
                  currentUser={currentUser}
                  onConfirm={null} 
                  title="已完成預約"// 已確認不用按鈕
                />
              </div>
            </ProtectedRoute>
          }
        />

        <Route
          path="/posts"
          element={
            <ProtectedRoute loggedIn={loggedIn}>
              <PostList
                posts={filteredPosts}
                onAddPost={handleAddPost}
                onDeletePost={handleDeletePost}
                currentUser={currentUser}
              />
            </ProtectedRoute>
          }
        />
      </Routes>
    </>
  );
}
export default App;
