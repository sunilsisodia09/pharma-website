import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom'; // <-- import useNavigate
import {
  FaBars,
  FaTimes,
  FaBell,
  FaSearch,
} from 'react-icons/fa';
import LoginModal from './LoginModal';
import './Navbar.css';

const Navbar = () => {
  const navigate = useNavigate(); // <-- useNavigate hook

  const [searchQuery, setSearchQuery] = useState('');
  const [showSearch, setShowSearch] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const handleCloseSearch = () => {
    setSearchQuery('');
    setShowSearch(false);
  };

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
    document.body.style.overflow = menuOpen ? 'auto' : 'hidden';
  };

  const goToHome = () => {
    navigate('/');
    setMenuOpen(false); // close sidebar if open
  };

  const goToAbout = () => {
    navigate('/about');
    setMenuOpen(false);
  };

  return (
    <div className="navbar">
      {/* ---------- Top Bar ---------- */}
      <div className="top-navbar">
        <div className="hamburger-icon" onClick={toggleMenu}>
          {menuOpen ? <FaTimes /> : <FaBars />}
        </div>

        <div className="nav-left desktop-only">
          <div className="nav-link" onClick={goToHome}>Home</div>
          <div className="nav-link" onClick={goToAbout}>About Us</div>
        </div>

        <div className="nav-logo" onClick={goToHome}>PharmaGyaan</div>

        <div className="nav-right">
          <div className="desktop-only">
            {showSearch ? (
              <div className="search-box-1">
                <FaSearch className="icon-left" />
                <input
                  type="text"
                  placeholder="Search..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <FaTimes className="icon-right" onClick={handleCloseSearch} />
              </div>
            ) : (
              <FaSearch
                className="icon"
                onClick={() => setShowSearch(true)}
              />
            )}
          </div>

          <FaBell className="icon" onClick={() => setShowLogin(true)} />
          <button
            className="sign-in-btn-1"
            onClick={() => setShowLogin(true)}
          >
            Sign In
          </button>
        </div>
      </div>

      {/* ---------- Sidebar & backdrop ---------- */}
      {menuOpen && (
        <div className="sidebar-backdrop" onClick={toggleMenu}></div>
      )}

      <div className={`sidebar ${menuOpen ? 'show' : ''}`}>
        <div className="sidebar-close-icon" onClick={toggleMenu}>
          <FaTimes />
        </div>

        <div className="nav-left">
          <div className="nav-link" onClick={goToHome}>Home</div>
          <div className="nav-link" onClick={goToAbout}>About Us</div>
        </div>

        {showSearch && (
          <div className="search-box-1" style={{ width: '100%' }}>
            <FaSearch className="icon-left" />
            <input
              type="text"
              placeholder="Search..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <FaTimes className="icon-right" onClick={handleCloseSearch} />
          </div>
        )}
      </div>

      <LoginModal
        isOpen={showLogin}
        onClose={() => setShowLogin(false)}
      />
    </div>
  );
};

export default Navbar;
