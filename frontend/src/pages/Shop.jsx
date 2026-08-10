import { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { SlidersHorizontal, X } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';

const Shop = () => {
  const [searchParams] = useSearchParams();
  const initialCat = searchParams.get('cat') || 'All';
  
  const [selectedCategory, setSelectedCategory] = useState(initialCat);
  const [selectedSize, setSelectedSize] = useState('All');
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const categories = ['All', 'Outerwear', 'Dresses', 'Knitwear', 'Tops', 'Bottoms'];
  const sizes = ['All', 'XS', 'S', 'M', 'L', 'XL'];

  const filteredProducts = useMemo(() => {
    return products.filter(p => {
      const catMatch = selectedCategory === 'All' || p.category === selectedCategory;
      const sizeMatch = selectedSize === 'All' || p.sizes.includes(selectedSize);
      return catMatch && sizeMatch;
    });
  }, [selectedCategory, selectedSize]);

  return (
    <div className="shop-page">
      <div className="section">
        <div className="section-top-row">
          <div>
            <p className="section-label">Collection</p>
            <h1 className="section-title">{selectedCategory}</h1>
          </div>
          <button onClick={() => setIsFilterOpen(true)} className="mobile-filter-btn">
            <SlidersHorizontal size={14} />
            <span>Filters</span>
          </button>
        </div>

        <div className="shop-layout">
          <aside className="shop-sidebar">
            <div className="sidebar-sticky">
              <h3 className="filter-title">Category</h3>
              <div className="filter-list">
                {categories.map(cat => (
                  <button key={cat} onClick={() => setSelectedCategory(cat)} className={`filter-link ${selectedCategory === cat ? 'active' : ''}`}>{cat}</button>
                ))}
              </div>
              <h3 className="filter-title">Size</h3>
              <div className="size-grid">
                {sizes.map(size => (
                  <button key={size} onClick={() => setSelectedSize(size)} className={`size-btn ${selectedSize === size ? 'active' : ''}`}>{size}</button>
                ))}
              </div>
            </div>
          </aside>

          <div className="shop-grid-container">
            <motion.div layout className="product-grid">
              <AnimatePresence>
                {filteredProducts.map(product => <ProductCard key={product.id} product={product} />)}
              </AnimatePresence>
            </motion.div>
            {filteredProducts.length === 0 && (
              <div style={{ textAlign: 'center', padding: '5rem 0' }}>
                <p className="card-price">No products found matching your criteria.</p>
              </div>
            )}
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isFilterOpen && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setIsFilterOpen(false)} className="drawer-overlay" />
            <motion.div initial={{ x: '-100%' }} animate={{ x: 0 }} exit={{ x: '-100%' }} transition={{ type: 'tween', duration: 0.3 }} className="drawer-panel">
              <div className="drawer-header">
                <h2 className="drawer-title">Filters</h2>
                <button onClick={() => setIsFilterOpen(false)}><X size={24} /></button>
              </div>
              <div style={{ marginBottom: '2.5rem' }}>
                <h3 className="filter-title">Category</h3>
                <div className="filter-list">
                  {categories.map(cat => (
                    <button key={cat} onClick={() => { setSelectedCategory(cat); setIsFilterOpen(false); }} className={`filter-link ${selectedCategory === cat ? 'active' : ''}`}>{cat}</button>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="filter-title">Size</h3>
                <div className="size-grid">
                  {sizes.map(size => (
                    <button key={size} onClick={() => { setSelectedSize(size); setIsFilterOpen(false); }} className={`size-btn ${selectedSize === size ? 'active' : ''}`}>{size}</button>
                  ))}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Shop;