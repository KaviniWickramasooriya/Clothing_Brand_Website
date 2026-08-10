import { motion } from 'framer-motion';

const About = () => {
  return (
    <div className="pdp-page">
      {/* Top Section: Logo & Philosophy */}
      <div className="section" style={{ paddingTop: '10rem', textAlign: 'center' }}>
        <motion.img 
          initial={{ opacity: 0, scale: 0.9 }} 
          animate={{ opacity: 1, scale: 1 }} 
          transition={{ duration: 0.8 }}
          src="https://z-cdn-media.chatglm.cn/files/12fe0c90-202a-4830-a28b-03e4298253ad.jpg?auth_key=1886376192-e0292a6d5e764a31b7dc31dc65d47ecb-0-88a2a34a2a5d527c7a922f50b4a769de" 
          alt="Diorá Logo" 
          style={{ height: '8rem', width: 'auto', objectFit: 'contain', margin: '0 auto 3rem' }}
        />
        <p className="section-label">Our Heritage</p>
        <h1 className="section-title" style={{ marginBottom: '2rem' }}>The Essence of Diorá</h1>
        <p className="card-price" style={{ maxWidth: '700px', margin: '0 auto', lineHeight: '1.8', fontSize: '1.05rem' }}>
          Founded in 2026, Diorá represents the pinnacle of modern luxury. Every piece is thoughtfully designed and meticulously crafted, blending traditional tailoring with a minimalist aesthetic inspired by the purity of the lotus.
        </p>
      </div>

      {/* Middle Section: Craftsmanship Grid */}
      <div style={{ backgroundColor: 'var(--color-gray-50)', padding: '6rem 0' }}>
        <div className="section">
          <div className="lifestyle-grid" style={{ gridTemplateColumns: '1fr' }}>
            <motion.div 
              initial={{ opacity: 0, x: -20 }} 
              whileInView={{ opacity: 1, x: 0 }} 
              viewport={{ once: true }} 
              className="lifestyle-card" 
              style={{ aspectRatio: '16/9' }}
            >
              <img 
                src="https://z-cdn-media.chatglm.cn/files/bb0e5410-fda5-45ec-8848-97be411acc46.jpg?auth_key=1886376192-58c73298d41d43a6bb977ca4b443a3f10f752e744" 
                alt="Diorá Clothing Details" 
              />
              <div className="lifestyle-overlay"></div>
              <div className="lifestyle-content">
                <h3 className="lifestyle-title">Impeccable Craftsmanship</h3>
                <p className="lifestyle-subtitle">Attention to every stitch</p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Bottom Section: Packaging & Experience */}
      <div className="section">
        <div className="section-header">
          <p className="section-label">The Experience</p>
          <h2 className="section-title">Luxury in Every Detail</h2>
        </div>
        <div className="lifestyle-grid">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="lifestyle-card">
            <img src="https://z-cdn-media.chatglm.cn/files/c441ec2d-ee50-4620-951b-e70101cfe623.jpg?auth_key=1886376192-92c6a32fdb794e6f9979425d6887f33e-0-9ab8527cfe10a30b46a98e296120cadd" alt="Diorá Gift Boxes" />
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="lifestyle-card">
            <img src="https://z-cdn-media.chatglm.cn/files/73c2d283-a55b-4cda-915f-37fd18426f17.jpg?auth_key=1886376192-4023bcbe18fa44898d915d244b4b4f08-0-8f0235ab7e24798dea2ebf3a56894048" alt="Diorá Stationery" />
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default About;