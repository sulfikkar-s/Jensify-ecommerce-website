import React from "react";
import { useNavigate } from "react-router-dom";
import "./BlockedPage.css";

function BlockedPage() {

  const navigate = useNavigate();

  return (
    <div className="blocked-page">

      <div className="blocked-card">

        <div className="blocked-icon">🚫</div>

        <h1>Account Blocked</h1>

        <h3>Oops... You got caught! 😅</h3>

        <p>
          Our admin has temporarily blocked your account.
          Looks like you broke one of the house rules.
        </p>

        <div className="blocked-message">
          <p>❌ Shopping Disabled</p>
          <p>❌ Orders Disabled</p>
          <p>❌ Login Restricted</p>
        </div>

        <button onClick={() => navigate("/login")}>
          Back to Login
        </button>

      </div>

    </div>
  );
}

export default BlockedPage;