import { useParams} from "react-router-dom";
import { candidatesData } from "../Data/Flatmates";
import "./FlatmatesDetails.css";
import {  FiUser, FiHome, FiHeart,FiPhone, FiMessageCircle } from "react-icons/fi";

function FlatmatesDetails() {
  const { id } = useParams();
  
  const flatmate = candidatesData.find(
    (item) => item.id === Number(id)
  );

  if (!flatmate) {
    return <h2>Flatmate Not Found</h2>;
  }

  return (
    <div className="flatmate-profile-page">
      
    <div className="profile-card-flatmate">
        <div className="profile-top-flatmate">
          <img src={flatmate.image} alt={flatmate.name} />

  <div className="profile-info-content">
    <h1>{flatmate.name}</h1>

    <div className="ref-line">
      <span>Ref ID: {flatmate.refId}</span>

      <button className="call-icon-btn">
        <FiPhone />
      </button>

      <button className="chat-icon-btn">
        <FiMessageCircle />
      </button>
    </div>

    <p className="city-text">{flatmate.city}</p>
  </div>
</div>
        <div className="profile-section">
          <h2><FiUser /> Personal Details</h2>

          <div className="profile-grid-flatmate">
            <div>
              <label>Name</label>
              <p>{flatmate.name}</p>
            </div>

            <div>
              <label>Age</label>
              <p>{flatmate.age} years</p>
            </div>

            <div>
              <label>Gender</label>
              <p>{flatmate.gender}</p>
            </div>

            <div>
              <label>Occupation</label>
              <p>{flatmate.occupation}</p>
            </div>

            <div>
              <label>Religion / Affiliation</label>
              <p>{flatmate.religion}</p>
            </div>

            <div>
              <label>City</label>
              <p>{flatmate.city}</p>
            </div>

            <div>
              <label>Email</label>
              <p>{flatmate.email || "flatmate@example.com"}</p>
            </div>

            <div>
              <label>Contact No</label>
              <p>{flatmate.contact || "+91 98765 43210"}</p>
            </div>
          </div>
        </div>

        <div className="profile-section">
          <h2><FiHome /> Flat Preferences</h2>

          <div className="profile-grid-flatmate">
            <div>
              <label>Moving Date</label>
              <p>{flatmate.movingDate}</p>
            </div>

            <div>
              <label>Budget</label>
              <p>{flatmate.budget} / Monthly</p>
            </div>

            <div>
              <label>Flat Type</label>
              <p>{flatmate.flat}</p>
            </div>

            <div>
              <label>Occupancy</label>
              <p>{flatmate.occupancy}</p>
            </div>

            <div>
              <label>Preferred Gender</label>
              <p>{flatmate.preferredGender || "Any"}</p>
            </div>

            <div>
              <label>Status</label>
              <p>{flatmate.note}</p>
            </div>
          </div>
        </div>

        <div className="profile-section">
          <h2><FiHeart /> Habits & Amenities</h2>

          <div className="profile-grid-flatmate">
            <div>
              <label>Habits</label>
              <p>{flatmate.habits || "Clean, friendly, working professional"}</p>
            </div>

            <div>
              <label>Subscription Plan</label>
              <p>{flatmate.subscriptionPlan || "Premium Plan"}</p>
            </div>
          </div>

          <div className="amenities-profile">
            {flatmate.amenities.map((item, index) => (
              <span key={index}>{item}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default FlatmatesDetails;