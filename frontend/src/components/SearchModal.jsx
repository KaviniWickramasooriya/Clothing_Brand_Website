import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { products } from '../data/products';

const SearchModal = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'; // Prevent background scroll
    } else {
      document.body.style.overflow = 'unset';
      setQuery(''); // Clear search when closing
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [isOpen]);

  const results = query.length > 1 
    ? products.filter(p => p.name.toLowerCase().includes(query.toLowerCase()) || p.category.toLowerCase().includes(query.toLowerCase()))
    : [];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="search-overlay"
        >
          <div className="search-container">
            <div className="search-header">
              <input 
                type="text" 
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="SEARCH THE COLLECTION" 
                className="search-input"
              />
              <button onClick={onClose} className="search-close-btn">
                <X size={24} />
              </button>
            </div>

            {query.length > 1 && (
              <motion.div 
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="search-results"
              >
                {results.length > 0 ? (
                  results.map(product => (
                    <Link to={`/product/${product.id}`} onClick={onClose} key={product.id} className="search-result-item">
                      <img src={product.images[0]} alt={product.name} className="search-result-img" />
                      <div className="search-result-info">
                        <p className="search-result-name">{product.name}</p>
                        <p className="search-result-cat">{product.category}</p>
                      </div>
                      <p className="search-result-price">${product.price.toLocaleString()}</p>
                    </Link>
                  ))
                ) : (
                  <div className="search-no-results">
                    <p>No results found for "{query}"</p>
                  </div>
                )}
              </motion.div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default SearchModal;