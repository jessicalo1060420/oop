import { Navigate } from "react-router-dom";

function ProtectedRoute({ loggedIn, children }) {
  if (!loggedIn) {
    return <Navigate to="/" />; // 或其他登入頁
  }
  return children;
}
export default ProtectedRoute;
