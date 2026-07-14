import { Navigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

function UserProtectedRoute({ children }) {

  const [loading, setLoading] = useState(true);
  const [isAllowed, setIsAllowed] = useState(false);

  useEffect(() => {

    const checkUser = async () => {

      const user = JSON.parse(localStorage.getItem("user"));

      if (!user) {
        setLoading(false);
        setIsAllowed(false);
        return;
      }

      try {

        const res = await axios.get(
          `http://localhost:3001/user/${user.userId}`
        );

        if (res.data.status === "blocked") {

          console.log("jjjjj")
          localStorage.removeItem("user");
          setIsAllowed(false);
          

        } else {
          console.log(res)
          setIsAllowed(true);

        }

      } catch (err) {

        localStorage.removeItem("user");
        setIsAllowed(false);

      }

      setLoading(false);

    };

    checkUser();

  }, []);

  if (loading) {
    return <h2>Loading...</h2>;
  }

  return isAllowed ? children : <Navigate to="/login" replace />;

}

export default UserProtectedRoute;