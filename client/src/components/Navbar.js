import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Navbar.css';


function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
  <nav className="navbar">
    <div>
      <Link to="/">Home</Link>
      <Link to="/destinations">Destinations</Link>
      <Link to="/map">Map View</Link>

      {token && <Link to="/dashboard">Dashboard</Link>}
    </div>
    <div>
      {token ? (
        <button onClick={handleLogout}>Logout</button>
      ) : (
        <>
          <Link to="/login">Login</Link>
          <Link to="/register">Register</Link>
        </>
      )}
    </div>
  </nav>
);

}

export default Navbar;
