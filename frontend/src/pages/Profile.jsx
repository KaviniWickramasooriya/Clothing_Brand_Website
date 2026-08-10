import { motion } from 'framer-motion';
import { User, Package, LogOut } from 'lucide-react';

const Profile = () => {
  return (
    <div className="pdp-page">
      <div className="section" style={{ paddingTop: '8rem' }}>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <p className="section-label">Account</p>
          <h1 className="section-title" style={{ marginBottom: '4rem' }}>My Profile</h1>
        </motion.div>

        <div className="profile-layout">
          {/* Left Column: Navigation */}
          <div className="profile-sidebar">
            <button className="profile-nav-link active">
              <User size={18} />
              <span>Personal Info</span>
            </button>
            <button className="profile-nav-link">
              <Package size={18} />
              <span>Order History</span>
            </button>
            <div style={{ marginTop: '2rem', borderTop: '1px solid var(--color-gray-200)', paddingTop: '2rem' }}>
              <button className="profile-nav-link" style={{ color: 'var(--color-charcoal)' }}>
                <LogOut size={18} />
                <span>Sign Out</span>
              </button>
            </div>
          </div>

          {/* Right Column: Content */}
          <div className="profile-content">
            <div className="profile-card">
              <h3 className="profile-card-title">Personal Information</h3>
              <div className="profile-grid-form">
                <div className="profile-field">
                  <label>First Name</label>
                  <input type="text" defaultValue="Alexandra" disabled />
                </div>
                <div className="profile-field">
                  <label>Last Name</label>
                  <input type="text" defaultValue="Dupont" disabled />
                </div>
                <div className="profile-field" style={{ gridColumn: '1 / -1' }}>
                  <label>Email Address</label>
                  <input type="email" defaultValue="alexandra@diora.com" disabled />
                </div>
                <div className="profile-field" style={{ gridColumn: '1 / -1' }}>
                  <label>Phone Number</label>
                  <input type="tel" defaultValue="+33 1 23 45 67 89" disabled />
                </div>
              </div>
              <button className="profile-edit-btn">Edit Details</button>
            </div>

            <div className="profile-card" style={{ marginTop: '2rem' }}>
              <h3 className="profile-card-title">Recent Orders</h3>
              <div className="profile-empty-orders">
                <Package size={32} style={{ color: 'var(--color-gray-300)', marginBottom: '1rem' }} />
                <p>You have no recent orders.</p>
                <a href="/shop" className="view-all-link" style={{ display: 'inline-block', marginTop: '1rem' }}>Start Shopping</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;