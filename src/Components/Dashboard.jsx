
import "./Dashboard.css";
import Navbar from "../Components/Navbar";

import {
  FaHome,
  FaUsers,
  FaBuilding,
  FaCrown,
  FaBox,
  FaRocket,
  FaClock,
  FaCheckCircle,
  FaClipboardList,
  FaHeart,
  FaPhoneAlt,
  FaFire,
} from "react-icons/fa";

function Dashboard() {
  const stats = [
    {
      id: 1,
      icon: <FaHome />,
      count: 245,
      title: "Total Flats",
    },
    {
      id: 2,
      icon: <FaUsers />,
      count: 84,
      title: "Flatmates",
    },
    {
      id: 3,
      icon: <FaBuilding />,
      count: 156,
      title: "Tenants",
    },
    {
      id: 4,
      icon: <FaCrown />,
      count: 43,
      title: "Premium Users",
    },
    {
      id: 5,
      icon: <FaBox />,
      count: 98,
      title: "Basic Plans",
    },
    {
      id: 6,
      icon: <FaRocket />,
      count: 67,
      title: "Pro Plans",
    },
    {
      id: 7,
      icon: <FaClock />,
      count: 21,
      title: "Expired Plans",
    },
    {
      id: 8,
      icon: <FaCheckCircle />,
      count: 54,
      title: "Matched Users",
    },
    {
      id: 9,
      icon: <FaClipboardList />,
      count: 120,
      title: "Active Listings",
    },
    {
      id: 10,
      icon: <FaHeart />,
      count: 310,
      title: "Interested Users",
    },
    {
      id: 11,
      icon: <FaPhoneAlt />,
      count: 89,
      title: "Contact Requests",
    },
    {
      id: 12,
      icon: <FaFire />,
      count: 15,
      title: "Trending Listings",
    },
  ];

  return (
    <>
    <Navbar />
    <div className="dashboard-container-dash">
      {/* Header */}
      <div className="dashboard-header-dash">
        <h1>Dashboard</h1>

        <p>
          Monitor listings, users, subscriptions and platform activity.
        </p>
      </div>

      {/* Stats Cards */}
      <div className="stats-grid-dash">
        {stats.map((item) => (
          <div key={item.id} className="stat-card-dash">
            <div className="card-icon-dash">
              {item.icon}
            </div>

            <h2>{item.count}</h2>

            <p>{item.title}</p>
          </div>
        ))}
      </div>

      {/* Summary Cards */}
      <div className="summary-section-dash">
        <div className="summary-card-dash">
          <h3>Total Revenue</h3>
          <h1>₹2.4L</h1>
        </div>

        <div className="summary-card-dash">
          <h3>Monthly Growth</h3>
          <h1>+18%</h1>
        </div>

        <div className="summary-card-dash">
          <h3>New Users</h3>
          <h1>124</h1>
        </div>

        <div className="summary-card-dash">
          <h3>Subscription Renewals</h3>
          <h1>72</h1>
        </div>
      </div>
    </div>
    </>
  );
}

export default Dashboard;