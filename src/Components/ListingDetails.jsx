import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import listings from "../data/listingsData";
import "./ListingDetails.css";

import {
  FiArrowLeft,
  FiMapPin,
  FiUser,
  FiCalendar,
  FiFileText,
  FiHome,
  FiBriefcase,
  FiUsers,
  FiShield,
  
} from "react-icons/fi";

import {
  MdKingBed,
  MdBathroom,
  MdOutlinePets,
  MdOutlineBalcony,
  MdApartment,
} from "react-icons/md";

import {
  FaCar,
  FaRulerCombined,
  FaCompass,
} from "react-icons/fa";

import { GiSofa } from "react-icons/gi";

function ListingDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [currentImage, setCurrentImage] = useState(0);


  const listing = listings.find((item) => item.id === Number(id));

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % listing.images.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [listing.images.length]);
  if (!listing) {
    return (
      <div style={{ padding: "40px" }}>
        <h1>Listing Not Found</h1>
      </div>
    );
  }

  
  

  return (
    <>
    
    <div className="details-container">
      <button className="back-btn" onClick={() => navigate(-1)}>
  <FiArrowLeft />
  Back to Listings
</button>

      <div className="details-header">
  <h1>
    <FiHome /> {listing.flatType}
  </h1>

  <p>
    <FiMapPin /> {listing.location}
  </p>
</div>

      <div className="hero-section">
        {/* Carousel */}
        <div className="image-slider">
          <img
            src={listing.images[currentImage]}
            alt="Property"
            className="hero-image"
          />

          <button
            className="slider-btn left"
            onClick={() =>
              setCurrentImage(
                currentImage === 0
                  ? listing.images.length - 1
                  : currentImage - 1,
              )
            }
          >
            ❮
          </button>

          <button
            className="slider-btn right"
            onClick={() =>
              setCurrentImage((currentImage + 1) % listing.images.length)
            }
          >
            ❯
          </button>
        </div>

        {/* Right Card */}
        <div className="hero-info">
          <h1 className="rent-overview">Rent Overview</h1>

          <h2 className="rent-price">
            {listing.rent}
            <span>/month</span>
          </h2>

          <span className="status-pill">{listing.status}</span>

          <div className="quick-info">
            <div>
  <h4>
    <FiUser /> Client
  </h4>
  <p>{listing.name}</p>
</div>

<div>
  <h4>
    <FiShield /> Deposit
  </h4>
  <p>{listing.deposit}</p>
</div>

<div>
  <h4>
    <FiCalendar /> Move In
  </h4>
  <p>{listing.moveIn}</p>
</div>

<div>
  <h4>
    <FiFileText /> Lease
  </h4>
  <p>{listing.lease}</p>
</div>
          </div>

          <div className="hero-buttons">
            <button className="contact-btn">Contact Owner</button>

            <button className="visit-btn">Schedule Visit</button>
          </div>
        </div>
      </div>

      <h2 className="section-title">Property Details</h2>

      <div className="details-grid">
        <div className="detail-card">
  <h3><GiSofa /> Furnishing</h3>
  <p>{listing.furnishing}</p>
</div>

<div className="detail-card">
  <h3><FiBriefcase /> Occupation</h3>
  <p>{listing.occupation}</p>
</div>

<div className="detail-card">
  <h3><FiUsers /> Available For</h3>
  <p>{listing.availableFor}</p>
</div>

<div className="detail-card">
  <h3><FiHome /> Monthly Rent</h3>
  <p>{listing.rent}</p>
</div>

<div className="detail-card">
  <h3><MdKingBed /> Bedrooms</h3>
  <p>{listing.bedrooms}</p>
</div>

<div className="detail-card">
  <h3><MdBathroom /> Bathrooms</h3>
  <p>{listing.bathrooms}</p>
</div>

<div className="detail-card">
  <h3><FaRulerCombined /> Area</h3>
  <p>{listing.area}</p>
</div>

<div className="detail-card">
  <h3><FaCar /> Parking</h3>
  <p>{listing.parking}</p>
</div>

<div className="detail-card">
  <h3><MdApartment /> Floor</h3>
  <p>{listing.floor}</p>
</div>

<div className="detail-card">
  <h3><FaCompass /> Facing</h3>
  <p>{listing.facing}</p>
</div>

<div className="detail-card">
  <h3><MdOutlinePets /> Pet Friendly</h3>
  <p>{listing.petFriendly}</p>
</div>

<div className="detail-card">
  <h3><MdOutlineBalcony /> Balcony</h3>
  <p>{listing.balcony}</p>
</div>

<div className="detail-card">
  <h3><FiShield /> Security</h3>
  <p>{listing.security}</p>
</div>

<div className="detail-card">
  <h3><FiCalendar /> Property Age</h3>
  <p>{listing.propertyAge}</p>
</div>
      </div>

      <div className="description-card">
        <h2>Description</h2>

        <p>{listing.description || "No description available."}</p>
      </div>

      <div className="preferences-card">
        <h2>Tenant Preferences</h2>

        <div className="preferences-grid">
          <div className="pref-item">
            <h4>Preferred Tenants</h4>
            <p>{listing.preferredTenants}</p>
          </div>

          <div className="pref-item">
            <h4>Smoking</h4>
            <p>{listing.smoking}</p>
          </div>

          <div className="pref-item">
            <h4>Drinking</h4>
            <p>{listing.drinking}</p>
          </div>

          <div className="pref-item">
            <h4>Food Preference</h4>
            <p>{listing.foodPreference}</p>
          </div>
        </div>
      </div>

      <div className="amenities-card">
        <h2>Amenities</h2>

        <div className="amenities">
          {listing.amenities?.map((item, index) => (
            <span key={index} className="amenity-tag">
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
    </>
  );
}

export default ListingDetails;