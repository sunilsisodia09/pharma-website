import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import LoginModal from './components/LoginModal';
import RegisterPage from './components/RegisterPage';
import SearchBar from './Pages/SearchBar';
import PharmaChapters from './Pages/PharmaChapters';
import Home from './components/Home';
import './App.css';

const AppWrapper = () => {
  const location = useLocation();
  const [user, setUser] = useState(null);
  const [isLoginOpen, setLoginOpen] = useState(false);
  const [isRegisterOpen, setRegisterOpen] = useState(false);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    } else {
      setLoginOpen(true);
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('user');
    setUser(null);
    setLoginOpen(true);
  };


  const handleLoginSuccess = (loggedInUser) => {
    setUser(loggedInUser);
    setLoginOpen(false);
  };

  
  return (
    <>
      <Navbar user={user} onLogout={handleLogout} />
      <SearchBar />

      {isLoginOpen && (
        <LoginModal
          isOpen={isLoginOpen}
          onClose={() => setLoginOpen(false)}
          openRegister={() => {
            setLoginOpen(false);
            setRegisterOpen(true);
          }}
          onLoginSuccess={handleLoginSuccess}
        />
      )}

      {isRegisterOpen && (
        <RegisterPage
          isOpen={isRegisterOpen}
          onClose={() => setRegisterOpen(false)}
          openLogin={() => {
            setRegisterOpen(false);
            setLoginOpen(true);
          }}
        />
      )}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/subject/:subjectSlug" element={<PharmaChapters />} />
      </Routes>

      <Footer />
    </>
  );
};

const App = () => (
  <Router>
    <AppWrapper />
  </Router>
);

export default App;
