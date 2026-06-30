import { useParams} from "react-router-dom";
import { residentData } from "../data/residents";
import { useNavigate } from "react-router-dom";

import "./ResidentDetails.css";
import {
  FiEdit,
  FiHome,
  FiCreditCard,
  FiCalendar,
  FiRefreshCw,
  FiHeadphones,
  FiFileText,
  FiShield,
  
} from "react-icons/fi";


function ResidentDetails() {
  const navigate = useNavigate();
 
  const { id } = useParams();
  

  const resident = residentData.find(
    (item) => item.id === Number(id)
  );

  if (!resident) {
    return <h2>Resident Not Found</h2>;
  }

  return (
    
    <div className="resident-page">
      

      <div className="profile-hero">
        <img
          className="profile-bg"
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200"
          alt="home"
        />

        <div className="hero-overlay"></div>

        <div className="profile-info">
          <img src={resident.imageUrl} alt={resident.name} />

          <div>
            <h1>{resident.name}</h1>
            <p>
              {resident.occupation} • {resident.ageGender} years old
            </p>
          </div>
        </div>
      </div>

      <div className="details-layout">
        <div className="left-content">
          <div className="detail-card">
            <div className="card-title">
              <h2>Resident Profile</h2>
              <button>
                <FiEdit /> Edit Profile
              </button>
            </div>

            <div className="profile-grid">
              <div>
                <span>Identity</span>
                <p>{resident.ageGender}</p>
              </div>

              <div>
                <span>Occupation</span>
                <p>{resident.occupation}</p>
              </div>

              <div>
                <span>Religion / Affiliation</span>
                <p>{resident.religion}</p>
              </div>

              <div>
                <span>Contact Number</span>
                <p>{resident.contact}</p>
              </div>

              <div>
                <span>City</span>
                <p>{resident.city}</p>
              </div>

              <div>
                <span>Email</span>
                <p>{resident.email}</p>
              </div>
            </div>
          </div>

          <div className="detail-card">
            <div className="card-title">
              <h2>Lease & Billing</h2>
              <span className="active-pill">AUTO-PAY ACTIVE</span>
            </div>

            <div className="billing-grid">
              <div className="billing-box">
                <FiCreditCard />
                <div>
                  <span>Payment Method</span>
                  <p>Visa **** 4242</p>
                </div>
              </div>

              <div className="billing-box green">
                <FiCalendar />
                <div>
                  <span>Membership Since</span>
                  <p>{resident.purchaseDate}</p>
                </div>
              </div>

              <div className="billing-box gray">
                <FiCalendar />
                <div>
                  <span>Last Purchase</span>
                  <p>{resident.purchaseDate}</p>
                </div>
              </div>

              <div className="billing-box">
                <FiRefreshCw />
                <div>
                  <span>Last Login</span>
                  <p>{resident.lastLogin}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="right-content">
          <div className="plan-card">
            <div className="plan-top">
              <FiHome />
              <span>ACTIVE</span>
            </div>

            <h2>Homey {resident.currentPlan}</h2>
            <p>{resident.bio}</p>

            <button onClick={() => navigate("/subscription")}>
  Manage Subscription
</button>
          </div>

          <div className="help-card">
            <h2>Quick Help</h2>

            <div className="help-item">
              <FiHeadphones />
              <span>Contact Concierge</span>
              <b>›</b>
            </div>

            <div className="help-item">
              <FiFileText />
              <span>Lease Agreement</span>
              <b>›</b>
            </div>

            <div className="help-item">
              <FiShield />
              <span>Privacy Settings</span>
              <b>›</b>
            </div>
          </div>

          <div className="view-card">
            <img
              src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600"
              alt="current view"
            />
            <div>
              <h3>Your Current View</h3>
              <p>Apt 4B, The Terraces</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ResidentDetails;