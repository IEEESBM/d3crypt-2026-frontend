import React from 'react';
import { motion } from 'framer-motion';
// IMPORTS
import ieeeLogo from '../assets/ieee_logo.svg'; // Ensure this matches your file name!

const Navbar = () => {
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) element.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <motion.div 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: "circOut" }}
      className="navbar-fixed-wrapper"
    >
      <div className="nav-island">
        
        {/* --- BRAND SECTION (LOGO + TEXT) --- */}
        <div className="d-flex align-items-center gap-2">
          {/* Logo Image */}
          <img 
            src={ieeeLogo} 
            alt="IEEE Logo" 
            style={{ height: '35px', width: 'auto' }} // Adjust height to fit your bar
          />
          
          {/* Text Stack */}
          <div className="d-flex flex-column" style={{ lineHeight: '1' }}>
            <span style={{ fontSize: '1rem', fontWeight: '900', letterSpacing: '1px', color: '#fff' }}>IEEE</span>
            <span style={{ fontSize: '0.5rem', fontWeight: '700', opacity: 0.8, letterSpacing: '2px', color: '#ccc' }}>MANIPAL</span>
          </div>
        </div>

        {/* --- DESKTOP LINKS --- */}
        <div className="d-none d-md-flex gap-3">
          {['HOME', 'FAQs', 'ABOUT', 'RULES', 'CONTACT'].map((item) => (
            <button 
              key={item}
              onClick={() => scrollToSection(item.toLowerCase())}
              className="nav-btn"
            >
              {item}
            </button>
          ))}
        </div>

        {/* --- SIGN IN BUTTON --- */}
        <button className="btn-signin">
          SIGN IN &rarr;
        </button>

      </div>
    </motion.div>
  );
};

export default Navbar;