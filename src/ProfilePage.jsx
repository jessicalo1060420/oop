export default function ProfilePage({ currentUser }) {
  if (!currentUser) {
    return <p>請先登入</p>;
  }

  return (
    <div>
      <h2>個人資料</h2>
      <p>帳號：{currentUser.username}</p>
    </div>
  );
}
