import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Addminepage from "../Adminsidebar/Adminpage";
import "./Userlist.css";

function UserList() {

  const [userlist, setUserlist] = useState([]);

  const GetUsers = () => {
    axios
      .get("http://localhost:3001/user")
      .then((res) => setUserlist(res.data))
      .catch((err) => console.log(err));
  };

  useEffect(() => {
    GetUsers();
  }, []);

  const toggleBlock = async (user) => {
    try {

      await axios.patch(
        `http://localhost:3001/user/${user.id}`,
        {
          status:
            user.status === "blocked"
              ? "active"
              : "blocked",
        }
      );

      GetUsers();

    } catch (err) {
      console.log(err);
    }
  };

  if (userlist.length === 0) {
    return <h2>Loading...</h2>;
  }

  return (
    <div className="user-page">

      <Addminepage />

      <div className="user-container">

        <h2>Users</h2>

        <div className="user-grid">

          {userlist.map((user) => (

            <div className="user-card" key={user.id}>

              <h3>{user.name}</h3>

              <p>{user.email}</p>

              <p>
                Role :
                <span
                  style={{
                    fontWeight: "bold",
                    marginLeft: "5px",
                    color: user.role === "admin" ? "#2563eb" : "#555",
                  }}
                >
                  {user.role}
                </span>
              </p>

              <p>
                Status :
                <span
                  style={{
                    color:
                      user.status === "blocked"
                        ? "red"
                        : "green",
                    fontWeight: "bold",
                    marginLeft: "5px",
                  }}
                >
                  {user.status}
                </span>
              </p>

              <Link
                to={`/userDetails/${user.id}`}
                className="view-btn"
              >
                View Details
              </Link>

            {user.role === "admin" ? (
  <p className="admin-label">🛡️ Administrator</p>
) : (
  <>

    <button
      className={
        user.status === "blocked"
          ? "unblock-btn"
          : "block-btn"
      }
      onClick={() => toggleBlock(user)}
    >
      {user.status === "blocked"
        ? "Unblock"
        : "Block"}
    </button>
  </>
)}

            </div>

          ))}

        </div>

      </div>

    </div>
  );
}

export default UserList;