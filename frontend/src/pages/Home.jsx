import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';

const Home = () => {
  const newArrivals = products.slice(0, 8);

  return (
    <div>
      {/* HERO - Using Storefront Image */}
      <section className="hero">
        <div className="hero-bg">
          <img 
            src="https://z-cdn-media.chatglm.cn/files/fe269afd-9c7f-40c4-93de-1886ac4b5682.jpg?auth_key=1886376192-12ff1decaa6c4fda80b7bfebfa8b6825-0-7afa3c21ffcc793a2d57d09cbaa89b26" 
            alt="Diorá Storefront" 
            style={{ objectPosition: 'center center' }}
          />
          <div className="hero-overlay"></div>
        </div>
        <div className="hero-content">
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }} className="hero-subtitle">Est. 2026</motion.p>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.4 }} className="hero-title">The Art of<br />Elegance</motion.h1>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.6 }}>
            <Link to="/shop" className="hero-cta">Shop the Collection</Link>
          </motion.div>
        </div>
      </section>

      {/* INTERIOR BOUTIQUE SECTION */}
      <section className="section">
        <div className="section-header">
          <p className="section-label">The Boutique</p>
          <h2 className="section-title">A Timeless Experience</h2>
        </div>
        <div style={{ position: 'relative', aspectRatio: '21/9', overflow: 'hidden' }}>
          <img 
            src="https://z-cdn-media.chatglm.cn/files/34706869-7aff-4bdb-878f-ec4ff983b81e.jpg?auth_key=1886376192-84ef56ff4c0f40d4959c4024d34cad8c-0-94e3c24480f62102d721cf0a5695a42e" 
            alt="Diorá Interior" 
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </div>
      </section>

      {/* LIFESTYLE & PACKAGING SECTION */}
      <section className="lifestyle-section">
        <div className="lifestyle-container">
          <div className="section-header">
            <p className="section-label">Beyond Fashion</p>
            <h2 className="section-title">The World of Diorá</h2>
          </div>
          <div className="lifestyle-grid">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="lifestyle-card">
              <img src="https://z-cdn-media.chatglm.cn/files/89fb1b20-a4b2-4371-b458-a86d6671347d.jpg?auth_key=1886376192-48891890531b42ed870d42c08cc6bc66-0-36cc548351bd520d51646fa542f4c4fa" alt="Diorá Perfume" />
              <div className="lifestyle-overlay"></div>
              <div className="lifestyle-content">
                <h3 className="lifestyle-title">Fragrance</h3>
                <p className="lifestyle-subtitle">Discover our essence</p>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="lifestyle-card">
              <img src="https://z-cdn-media.chatglm.cn/files/8cb9d50a-c6a3-4664-884a-c3346a217fa6.jpg?auth_key=1886376192-8f236fab2cec44c2af3bf79ee0b36168-0-076010828d0faed9261f00dcff1ea399" alt="Diorá Packaging" />
              <div className="lifestyle-overlay"></div>
              <div className="lifestyle-content">
                <h3 className="lifestyle-title">Luxury Packaging</h3>
                <p className="lifestyle-subtitle">Unboxing the art</p>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }} className="lifestyle-card">
              <img src="https://z-cdn-media.chatglm.cn/files/fa24522d-99da-43c4-9c24-d0107e28772f.jpg?auth_key=1886376192-701844aeac774a2a9d1108d0d19d85bb-0-82aff807b45cbe7c0f7b9ecd814f7f16" alt="Diorá Accessories" />
              <div className="lifestyle-overlay"></div>
              <div className="lifestyle-content">
                <h3 className="lifestyle-title">Accessories</h3>
                <p className="lifestyle-subtitle">The final details</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* NEW ARRIVALS (Uses your clothing tag image for products) */}
      <section className="section-bg-gray">
        <div className="section">
          <div className="section-top-row">
            <div>
              <p className="section-label">Just Landed</p>
              <h2 className="section-title">New Arrivals</h2>
            </div>
            <Link to="/shop" className="view-all-link">View All</Link>
          </div>
          <div className="product-grid">
            {newArrivals.map(product => <ProductCard key={product.id} product={product} />)}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;