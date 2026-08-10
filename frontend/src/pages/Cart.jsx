import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Minus, Plus, X, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';

const Cart = () => {
  const { cartItems, removeFromCart, updateQuantity, cartTotal } = useCart();

  return (
    <div className="cart-page">
      <div className="section">
        <h1 className="cart-page-title">Shopping Bag</h1>

        {cartItems.length === 0 ? (
          <div className="cart-empty">
            <ShoppingBag size={48} style={{ color: 'var(--color-gray-300)', marginBottom: '1.5rem' }} />
            <p>Your bag is currently empty.</p>
            <Link to="/shop" className="cart-empty-btn">Continue Shopping</Link>
          </div>
        ) : (
          <div className="cart-layout">
            <div>
              <AnimatePresence>
                {cartItems.map(item => (
                  <motion.div key={`${item.id}-${item.selectedSize}-${item.selectedColor}`} layout initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, height: 0, marginBottom: 0 }} className="cart-item">
                    <Link to={`/product/${item.id}`} className="cart-item-image">
                      <img src={item.images[0]} alt={item.name} />
                    </Link>
                    <div className="cart-item-details">
                      <div className="cart-item-top">
                        <div>
                          <Link to={`/product/${item.id}`} className="cart-item-name">{item.name}</Link>
                          <div className="cart-item-meta">
                            <p>Size: {item.selectedSize}</p>
                            <p>Color: {item.selectedColor}</p>
                          </div>
                        </div>
                        <button onClick={() => removeFromCart(item.id, item.selectedSize, item.selectedColor)} className="cart-remove"><X size={18} /></button>
                      </div>
                      <div className="cart-item-bottom">
                        <div className="qty-controls">
                          <button onClick={() => updateQuantity(item.id, item.selectedSize, item.selectedColor, -1)} className="qty-btn"><Minus size={14} /></button>
                          <span className="qty-value">{item.quantity}</span>
                          <button onClick={() => updateQuantity(item.id, item.selectedSize, item.selectedColor, 1)} className="qty-btn"><Plus size={14} /></button>
                        </div>
                        <p className="cart-item-price">${(item.price * item.quantity).toLocaleString()}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            <div className="order-summary">
              <h2 className="summary-title">Order Summary</h2>
              <div className="summary-row"><span>Subtotal</span><span>${cartTotal.toLocaleString()}</span></div>
              <div className="summary-row"><span>Shipping</span><span>{cartTotal >= 500 ? 'Complimentary' : '$25.00'}</span></div>
              <div className="summary-total"><span>Estimated Total</span><span>${(cartTotal >= 500 ? cartTotal : cartTotal + 25).toLocaleString()}</span></div>
              <button className="checkout-btn">Proceed to Checkout</button>
              <Link to="/shop" className="continue-shopping">Continue Shopping</Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;