export default function ProfileMenu({ currentUser, onLogout }) {
  if (!currentUser) {
    return <span>尚未登入</span>;
  }

  return (
    <span>
      👤 {currentUser.username}
      {" "}
      <button onClick={onLogout}>登出</button>
    </span>
  );
}
