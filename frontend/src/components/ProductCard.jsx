import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useCart } from '../context/CartContext';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  const handleQuickAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, product.sizes[0], product.colors[0]);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.6 }}
      className="product-card"
    >
      <Link to={`/product/${product.id}`}>
        <div className="card-image-container">
          <img src={product.images[0]} alt={product.name} className="card-img card-img-main" />
          <img src={product.images[1]} alt={product.name} className="card-img card-hover-img" />
          <motion.button 
            initial={{ opacity: 0, y: 20 }}
            whileHover={{ scale: 1.02 }}
            onClick={handleQuickAdd}
            className="quick-add-btn"
          >
            Quick Add
          </motion.button>
        </div>
        <div className="card-info">
          <h3 className="card-name">{product.name}</h3>
          <p className="card-price">${product.price.toLocaleString()}</p>
        </div>
      </Link>
    </motion.div>
  );
};

export default ProductCard;