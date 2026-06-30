import { useState } from "react";
import "./Verification.css";

function Verification() {
  const [submitted, setSubmitted] = useState(false);
  const [fileName, setFileName] = useState("aadhaar_card.jpg");

  return (
    <div className="verification-page">
      {!submitted ? (
        <div className="verification-wrapper">
          {/* Left Side */}
          <div className="verify-left">
            <p className="step-text">STEP 1 OF 3</p>

            <h1>
              Let’s Verify <br />
              <span>It’s You ✨</span>
            </h1>

            <p className="verify-desc">
              Verifying your account helps us keep Homey safe and secure for
              everyone.
            </p>

            <div className="benefit-card">
              <div className="benefit-icon">🛡️</div>
              <div>
                <h4>Secure & Safe</h4>
                <p>Your data is encrypted and completely protected.</p>
              </div>
            </div>

            <div className="benefit-card">
              <div className="benefit-icon">👥</div>
              <div>
                <h4>Trusted Community</h4>
                <p>Verified users create a safer experience for all.</p>
              </div>
            </div>

            <div className="benefit-card">
              <div className="benefit-icon">⚡</div>
              <div>
                <h4>Quick Verification</h4>
                <p>Our team reviews your details as quickly as possible.</p>
              </div>
            </div>

            <div className="room-box">
              <div className="plant">🪴</div>
              <div className="sofa">🛋️</div>
            </div>
          </div>

          {/* Right Side Form */}
          <div className="verify-card">
            <div className="top-icon">🛡️</div>

            <h2>User Verification</h2>
            <p>Please provide your details to get verified</p>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSubmitted(true);
              }}
            >
              <input type="text" placeholder="👤  Full Name" required />
              <input type="email" placeholder="✉️  Email Address" required />
              <input type="tel" placeholder="📞  Phone Number" required />

              <select required>
                <option value="">🪪 Select ID Type</option>
                <option>Aadhaar Card</option>
                <option>PAN Card</option>
                <option>Driving License</option>
              </select>

              <div className="id-buttons">
                <button type="button" className="active-id">
                  ● Aadhaar Card
                </button>
                <button type="button"> ● PAN Card</button>
                <button type="button"> ● Driving License</button>
              </div>

              <label className="upload-area">
                <div className="upload-icon">☁️</div>
                <h4>Upload ID Proof</h4>
                <p>JPG, PNG or PDF Max. 5MB</p>
                <span>Choose File</span>

                <input
                  type="file"
                  accept="image/*,.pdf"
                  onChange={(e) =>
                    setFileName(e.target.files[0]?.name || "aadhaar_card.jpg")
                  }
                />
              </label>

              <div className="file-preview">
                <div>
                  <strong>📄 {fileName}</strong>
                  <p>2.4 MB</p>
                </div>
                <span>×</span>
              </div>

              <div className="secure-note">
                ℹ️ Your documents are safe with us and will only be used for
                verification.
              </div>

              <button className="submit-btn" type="submit">
                🛡️ Verify →
              </button>
            </form>
          </div>
        </div>
      ) : (
        <div className="success-wrapper">
          <div className="success-left">
            <div className="house-success">🏡</div>
            <div className="shield-success">✅</div>
          </div>

          <div className="success-right">
            <span className="submitted-badge">✅ VERIFICATION SUBMITTED</span>

            <h1>
              You’re <span>All Set!</span>
            </h1>

            <p>
              Your verification request has been submitted successfully. Our
              team will review your details and get back to you soon.
            </p>

            <div className="next-box">
              <strong>🔔 What happens next?</strong>
              <p>
                You’ll be notified via email or SMS once your verification is
                approved.
              </p>
            </div>

            <div className="progress-steps">
              <div>
                <div className="step-circle active">📄</div>
                <h4>Submitted</h4>
                <p>Today</p>
              </div>

              <div>
                <div className="step-circle">🔍</div>
                <h4>Under Review</h4>
                <p>1-2 Days</p>
              </div>

              <div>
                <div className="step-circle">🛡️</div>
                <h4>Verified</h4>
                <p>You’ll be notified</p>
              </div>
            </div>

            <button className="back-btn">🏠 Back to Home</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Verification;