import { Navigate } from "react-router-dom";
import { toast } from "react-toastify";

function AdminProtectedRoute({ children }) {

  const user = JSON.parse(localStorage.getItem("user"));

  console.log(user)
  if (!user || user.role !== "admin"){
    toast.error("Only Admine Can access the page");
    return <Navigate to="/" replace />;
  }

  return children;
}

export default AdminProtectedRoute;