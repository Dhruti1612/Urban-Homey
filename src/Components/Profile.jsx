import "./Profile.css";
import {
  FiMail,
  FiPhone,
  FiMapPin,
  FiEdit,
  FiLogOut,
  FiHome,
  FiHeart,
  FiCalendar,
  FiShield,
} from "react-icons/fi";

function Profile() {
  const user = {
    name: "Dhruti Choudhari",
    role: "Tenant",
    email: "dhruti@gmail.com",
    phone: "+91 9876543210",
    location: "Pune, India",
    verified: true,
    image: "https://i.pravatar.cc/150?img=32",
    savedProperties: 12,
    scheduledVisits: 3,
    myListings: 2,
  };

  return (
    <>
    

      <div className="profile-page">
        <div className="profile-card">
          <div className="profile-top">
            <img src={user.image} alt={user.name} />

            <h1>{user.name}</h1>
            <p>{user.role}</p>

            <span className={user.verified ? "verified-badge" : "pending-badge"}>
              <FiShield />
              {user.verified ? "Verified User" : "Verification Pending"}
            </span>
          </div>

          <div className="profile-info">
            <div>
              <FiMail />
              <span>{user.email}</span>
            </div>

            <div>
              <FiPhone />
              <span>{user.phone}</span>
            </div>

            <div>
              <FiMapPin />
              <span>{user.location}</span>
            </div>
          </div>

          <div className="profile-stats">
            <div>
              <FiHeart />
              <h3>{user.savedProperties}</h3>
              <p>Saved Properties</p>
            </div>

            <div>
              <FiCalendar />
              <h3>{user.scheduledVisits}</h3>
              <p>Scheduled Visits</p>
            </div>

            <div>
              <FiHome />
              <h3>{user.myListings}</h3>
              <p>My Listings</p>
            </div>
          </div>

          <div className="profile-actions">
            <button className="edit-btn">
              <FiEdit />
              Edit Profile
            </button>

            <button className="logout-btn">
              <FiLogOut />
              Logout
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default Profile;