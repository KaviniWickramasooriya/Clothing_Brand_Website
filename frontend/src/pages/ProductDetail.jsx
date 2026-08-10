import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronDown, Check, Loader2 } from 'lucide-react';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';

const ProductDetail = () => {
  const { id } = useParams();
  const product = products.find(p => p.id === parseInt(id));
  const { addToCart } = useCart();

  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [isAdding, setIsAdding] = useState(false);
  const [openAccordion, setOpenAccordion] = useState(null);

  if (!product) return <div className="pdp-page"><div className="section" style={{ paddingTop: '7rem' }}><p className="card-price">Product not found.</p></div></div>;

  const handleAddToCart = () => {
    if (!selectedSize || !selectedColor) return;
    setIsAdding(true);
    setTimeout(() => {
      addToCart(product, selectedSize, selectedColor);
      setIsAdding(false);
    }, 800);
  };

  const getSwatchColor = (color) => {
    switch(color) {
      case 'Onyx': return '#0F0F0F';
      case 'Charcoal': return '#363636';
      case 'Champagne': return '#D4AF37';
      case 'Champagne-light': return '#F7EED6';
      default: return '#ccc';
    }
  };

  return (
    <div className="pdp-page">
      <div className="section">
        <div className="pdp-breadcrumb">
          <Link to="/shop">Shop</Link> / {product.name}
        </div>

        <div className="pdp-layout">
          <div className="pdp-gallery">
            <div className="pdp-main-image">
              <motion.img key={selectedImage} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }} src={product.images[selectedImage]} alt={product.name} />
            </div>
            <div className="pdp-thumbnails">
              {product.images.map((img, index) => (
                <button key={index} onClick={() => setSelectedImage(index)} className={`pdp-thumbnail ${selectedImage === index ? 'active' : ''}`}>
                  <img src={img} alt="" />
                </button>
              ))}
            </div>
          </div>

          <div className="pdp-info">
            <h1 className="pdp-title">{product.name}</h1>
            <p className="pdp-price">${product.price.toLocaleString()}</p>

            <div style={{ marginBottom: '2rem' }}>
              <p className="pdp-label">Color: <span>{selectedColor}</span></p>
              <div className="color-swatches">
                {product.colors.map(color => (
                  <button key={color} onClick={() => setSelectedColor(color)} className={`swatch ${selectedColor === color ? 'active' : ''}`} style={{ backgroundColor: getSwatchColor(color) }}>
                    {selectedColor === color && <Check size={16} style={{ color: color === 'Champagne-light' ? '#1f2937' : '#fff' }} />}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ marginBottom: '2.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                <p className="pdp-label">Size</p>
                <button className="pdp-sublabel">Size Guide</button>
              </div>
              <div className="pdp-sizes">
                {product.sizes.map(size => (
                  <button key={size} onClick={() => setSelectedSize(size)} className={`pdp-size-btn ${selectedSize === size ? 'active' : ''}`}>{size}</button>
                ))}
              </div>
            </div>

            <motion.button whileTap={{ scale: 0.98 }} onClick={handleAddToCart} disabled={!selectedSize || !selectedColor || isAdding} className="add-to-cart-btn">
              {isAdding ? <Loader2 className="animate-spin" size={18} /> : <span>Add to Bag</span>}
            </motion.button>

            <div className="accordion">
              {['Description', 'Shipping', 'Care'].map((section) => (
                <div key={section} className="accordion-item">
                  <button onClick={() => setOpenAccordion(openAccordion === section ? null : section)} className="accordion-header">
                    <span className="accordion-title">{section}</span>
                    <ChevronDown size={16} className={`accordion-icon ${openAccordion === section ? 'open' : ''}`} />
                  </button>
                  <motion.div initial={false} animate={{ height: openAccordion === section ? 'auto' : 0, opacity: openAccordion === section ? 1 : 0 }} transition={{ duration: 0.3 }} style={{ overflow: 'hidden' }}>
                    <p className="accordion-content">
                      {section === 'Description' && product.description}
                      {section === 'Shipping' && product.shipping}
                      {section === 'Care' && product.care}
                    </p>
                  </motion.div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;