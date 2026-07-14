import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./login.css";

function Login() {

  const navigate = useNavigate();

  const [user, setUser] = useState({
    email: "",
    password: ""
  });

  const [error, setError] = useState("");

  useEffect(() => {

    const checkLogin = async () => {

      const savedUser = JSON.parse(localStorage.getItem("user"));

      if (!savedUser) return;

      try {

        const res = await fetch(
          `http://localhost:3001/user/${savedUser.userId}`
        );

        const data = await res.json();

        if (data.status === "blocked") {

          localStorage.removeItem("user");
          return;

        }

        if (data.role === "admin") {
          navigate("/Admine", { replace: true });
        } else {
          navigate("/", { replace: true });
        }

      } catch (err) {

        localStorage.removeItem("user");

      }

    };

    checkLogin();

  }, [navigate]);

  const handleSubmit = async (e) => {

    e.preventDefault();

    setError("");

    const { email, password } = user;

    if (!email || !password) {
      setError("Please fill all fields");
      return;
    }

    try {

      const res = await fetch(
        `http://localhost:3001/user?email=${email}`
      );

      const users = await res.json();

      if (users.length === 0) {
        setError("Invalid Email");
        return;
      }

      const loggedUser = users[0];

      if (loggedUser.status === "blocked") {

        localStorage.removeItem("user");

        setError("Your account has been blocked by Admin");
        navigate("/blocked");
        return;

      }

      if (loggedUser.password !== password) {

        setError("Wrong Password");

        return;

      }

      const loginUser = {

        userId: loggedUser.id,
        username: loggedUser.name,
        email: loggedUser.email,
        role: loggedUser.role

      };

      localStorage.setItem(
        "user",
        JSON.stringify(loginUser)
      );

      if (loggedUser.role === "admin") {

        navigate("/Admine");

      } else {

        navigate("/");

      }

      setUser({
        email: "",
        password: ""
      });

    } catch (err) {

      console.log(err);

      setError("Server Error");

    }

  };

  return (

    <div className="inter">

      <div className="face">

        <form onSubmit={handleSubmit}>

          <h1>Login</h1>

          {error && (
            <p
              style={{
                color: "red",
                textAlign: "center",
                marginBottom: "10px"
              }}
            >
              {error}
            </p>
          )}

          <input
            type="email"
            placeholder="Enter Email"
            value={user.email}
            onChange={(e) =>
              setUser({
                ...user,
                email: e.target.value
              })
            }
          />

          <input
            type="password"
            placeholder="Enter Password"
            value={user.password}
            onChange={(e) =>
              setUser({
                ...user,
                password: e.target.value
              })
            }
          />

          <button type="submit">
            Login
          </button>

          <p>
            Don't have an account?{" "}
            <span
              style={{
                color: "#00bfff",
                cursor: "pointer",
                fontWeight: "bold"
              }}
              onClick={() => navigate("/signup")}
            >
              Signup
            </span>
          </p>

        </form>

      </div>

    </div>

  );
}

export default Login;