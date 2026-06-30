import "./Subscription.css";
import { FaCheckCircle, FaTimesCircle, FaRegGem } from "react-icons/fa";

function Subscription() {
  return (
    <div className="subscription-page-plan">
      <div className="subscription-container-plan">
        <h1>Manage Subscription</h1>
        <p className="subtitle-plan">
          Choose the perfect plan for your account.
        </p>

        <div className="plans-plan">
          <div className="plan-card-plan">
            <h2>Basic</h2>
            <p>For normal users</p>
            <h1>Free</h1>

            <ul>
              <li><FaCheckCircle /> 3 Active listings</li>
              <li><FaCheckCircle /> Standard support</li>
              <li><FaCheckCircle /> 5 Contact credits</li>
              <li className="disabled-plan"><FaTimesCircle /> No premium badge</li>
            </ul>

            <button className="current-btn-plan">Current Plan</button>
          </div>

          <div className="plan-card-plan premium-plan">
            <span className="badge-plan">BEST VALUE</span>
            <FaRegGem className="gem-icon-plan" />

            <h2>Premium Pro</h2>
            <p>For active users</p>
            <h1>₹499<span>/mo</span></h1>

            <ul>
              <li><FaCheckCircle /> Unlimited listings</li>
              <li><FaCheckCircle /> Priority support</li>
              <li><FaCheckCircle /> 50 Contact credits</li>
              <li><FaCheckCircle /> Verified Pro Badge</li>
            </ul>

            <button className="upgrade-btn-plan">Upgrade Now</button>
          </div>

          <div className="plan-card-plan">
            <h2>Enterprise</h2>
            <p>For agencies</p>
            <h1>₹1299<span>/mo</span></h1>

            <ul>
              <li><FaCheckCircle /> Multi-user dashboard</li>
              <li><FaCheckCircle /> 24/7 support</li>
              <li><FaCheckCircle /> Unlimited credits</li>
              <li><FaCheckCircle /> Custom branding</li>
            </ul>

            <button className="contact-btn-plan">Contact Sales</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Subscription;