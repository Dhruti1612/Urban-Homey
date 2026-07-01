import "./Subscription.css";
import { FaCheckCircle, FaTimesCircle, FaRegBadge } from "react-icons/fa";

function Subscription() {
  return (
    <div className="subscription-page-plans">
      <main className="container-plans">
        <section className="header-plans">
          <h1>Manage Subscription</h1>
          <p>
            Choose the perfect plan to accelerate your real estate journey.
            Whether you're an individual homeowner or a large scale agency, we
            have a tier for you.
          </p>
        </section>

        <div className="top-row-plans">
          <div className="current-plan-plans">
            <div className="badge-plans">
              <FaRegBadge />
            </div>
            <div>
              <span>CURRENT PLAN</span>
              <h3>Basic Tier</h3>
            </div>
          </div>

          <div className="billing-plans">
            <div className="toggle-plans">
              <button className="selected-plans">Monthly</button>
              <button>Yearly</button>
            </div>
            <p>Save 20% with yearly billing</p>
          </div>
        </div>

        <section className="plans-plans">
          <div className="plan-card-plans">
            <h3>Basic</h3>
            <p>Essential tools for individual sellers and seekers.</p>
            <h2>Free</h2>

            <ul>
              <li><FaCheckCircle /> Up to 3 active listings</li>
              <li><FaCheckCircle /> Standard support (48h response)</li>
              <li><FaCheckCircle /> 5 Contact credits / month</li>
              <li className="disabled-plans"><FaTimesCircle /> No Professional photography</li>
            </ul>

            <button className="disabled-btn-plans">Current Active Plan</button>
          </div>

          <div className="plan-card-plans premium-plans">
            <span className="best-plans">BEST VALUE</span>
            <h3>Premium Pro</h3>
            <p>Designed for active agents and power users.</p>
            <h2><small>$</small>49<span>/mo</span></h2>

            <ul>
              <li><FaCheckCircle /> Unlimited active listings</li>
              <li><FaCheckCircle /> Priority support (4h response)</li>
              <li><FaCheckCircle /> 50 Contact credits / month</li>
              <li><FaCheckCircle /> Professional photo editing</li>
              <li><FaCheckCircle /> Verified Pro Badge</li>
            </ul>

            <button className="primary-btn-plans">Upgrade to Pro</button>
          </div>

          <div className="plan-card-plans">
            <h3>Enterprise</h3>
            <p>Complete solution for agencies and brokerage firms.</p>
            <h2><small>$</small>129<span>/mo</span></h2>

            <ul>
              <li><FaCheckCircle /> Multi-agent dashboard</li>
              <li><FaCheckCircle /> 24/7 dedicated account manager</li>
              <li><FaCheckCircle /> Unlimited contact credits</li>
              <li><FaCheckCircle /> Custom branding & subdomains</li>
              <li><FaCheckCircle /> API Access for integrations</li>
            </ul>

            <button className="outline-btn-plans">Contact Sales</button>
          </div>
        </section>

        <section className="faq-plans">
          <h2>Frequently Asked Questions</h2>

          <div className="faq-grid-plans">
            <div>
              <h4>Can I cancel anytime?</h4>
              <p>
                Yes, you can cancel your monthly or yearly subscription at any
                time through your account settings. You'll retain access until
                the end of your billing period.
              </p>
            </div>

            <div>
              <h4>What are contact credits?</h4>
              <p>
                Credits are used to reveal the direct contact information of
                high-intent buyers or lead sources. Each tier includes a set
                amount that refreshes monthly.
              </p>
            </div>
          </div>
        </section>
      </main>
      </div>
  );
}

export default Subscription;