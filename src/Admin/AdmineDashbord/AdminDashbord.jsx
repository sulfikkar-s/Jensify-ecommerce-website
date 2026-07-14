import React, { useEffect, useState } from "react";
import axios from "axios";
import Addminepage from "../Adminsidebar/Adminpage";
import "./AdminDash.css";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

import { Bar } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

function AdminDashboard() {
  const [procount, setProcount] = useState(0);
  const [orderscount, setOrders] = useState(0);
  const [userscount, setUsers] = useState(0);

  useEffect(() => {
    axios
      .get("http://localhost:3001/Sheocategory")
      .then((res) => setProcount(res.data.length))
      .catch((err) => console.log(err));

    axios
      .get("http://localhost:3001/orders")
      .then((res) => setOrders(res.data.length))
      .catch((err) => console.log(err));

    axios
      .get("http://localhost:3001/user")
      .then((res) => setUsers(res.data.length))
      .catch((err) => console.log(err));
  }, []);

  const chartData = {
    labels: ["Products", "Orders", "Users"],
    datasets: [
      {
        label: "Statistics",
        data: [procount, orderscount, userscount],
        backgroundColor: [
          "#3b82f6",
          "#22c55e",
          "#f59e0b",
        ],
        borderRadius: 10,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      title: {
        display: true,
        text: "Admin Dashboard Statistics",
        color: "#222",
        font: {
          size: 18,
        },
      },
    },
    scales: {
      y: {
        beginAtZero: true,
      },
    },
  };

  return (
    <div className="admin-layout">

      <Addminepage />

      <div className="admin-content">

        <h1>Admin Dashboard</h1>

        <div className="cards">

          <div className="card">
            <h3>Total Products</h3>
            <p>{procount}</p>
          </div>

          <div className="card">
            <h3>Total Orders</h3>
            <p>{orderscount}</p>
          </div>

          <div className="card">
            <h3>Total Users</h3>
            <p>{userscount}</p>
          </div>

        </div>

        <div className="chart-box">
          <Bar
            data={chartData}
            options={chartOptions}
          />
        </div>

      </div>

    </div>
  );
}

export default AdminDashboard;