import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Search, User, ShoppingBag, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../context/CartContext';
import SearchModal from './SearchModal'; // IMPORT SEARCH MODAL

const Navbar = () => {
  const location = useLocation();
  const isHome = location.pathname === '/';
  const [isScrolled, setIsScrolled] = useState(!isHome);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false); // ADD SEARCH STATE
  const { cartItems } = useCart();

  useEffect(() => { setIsScrolled(!isHome); }, [location.pathname, isHome]);

  useEffect(() => {
    const handleScroll = () => { if (isHome) setIsScrolled(window.scrollY > 50); };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isHome]);

  useEffect(() => { setIsMobileMenuOpen(false); setIsSearchOpen(false); }, [location]);
  const totalItems = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <>
      <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
        <div className="nav-container">
          <div className="nav-left">
            <Link to="/" className="nav-link">Shop</Link>
            <Link to="/shop" className="nav-link">Collection</Link>
            <Link to="/about" className="nav-link">About</Link>
          </div>

          <Link to="/" className="nav-logo" style={{ lineHeight: 0 }}>
            <img src="https://z-cdn-media.chatglm.cn/files/12fe0c90-202a-4830-a28b-03e4298253ad.jpg?auth_key=1886376192-e0292a6d5e764a31b7dc31dc65d47ecb-0-88a2a34a2a5d527c7a922f50b4a769de" alt="Diorá Logo" className="nav-logo-img" />
          </Link>

          <div className="nav-right">
            {/* HOOKED UP SEARCH */}
            <button onClick={() => setIsSearchOpen(true)} className="nav-icon desktop-icon"><Search size={20} /></button>
            
            {/* HOOKED UP PROFILE */}
            <Link to="/profile" className="nav-icon desktop-icon"><User size={20} /></Link>
            
            <Link to="/cart" className="nav-icon" style={{ position: 'relative' }}>
              <ShoppingBag size={20} />
              {totalItems > 0 && (
                <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} className="cart-badge">{totalItems}</motion.span>
              )}
            </Link>
            
            <button className="hamburger" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="mobile-menu">
              <div className="mobile-menu-inner">
                <Link to="/shop" className="mobile-menu-link">Shop</Link>
                <Link to="/about" className="mobile-menu-link">About</Link>
                <Link to="/profile" className="mobile-menu-link">My Account</Link>
                <div className="mobile-menu-icons">
                  <button onClick={() => setIsSearchOpen(true)} className="nav-icon"><Search size={20} /></button>
                  <Link to="/profile" className="nav-icon"><User size={20} /></Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* RENDER SEARCH MODAL */}
      <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </>
  );
};

export default Navbar;