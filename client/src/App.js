import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Register from './pages/Register';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Destinations from './pages/Destinations';
import Home from './pages/Home';
import { FavoritesProvider } from './context/FavoritesContext';
import MapView from './pages/MapView';


function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem('token'));
  const [userId, setUserId] = useState(null);
  const [authToken, setAuthToken] = useState(localStorage.getItem('token'));

  useEffect(() => {
    const handleStorageChange = () => {
      const token = localStorage.getItem('token');
      setAuthToken(token);
      setIsLoggedIn(!!token);

      // You may store user info in localStorage too, e.g. user id after login
      const user = localStorage.getItem('user'); // stored as JSON string
      if (user) {
        const parsedUser = JSON.parse(user);
        setUserId(parsedUser.id || parsedUser._id);
      } else {
        setUserId(null);
      }
    };

    // Initialize on mount
    handleStorageChange();

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  return (
    <FavoritesProvider userId={userId} authToken={authToken}>
      <Router>
        <Navbar isLoggedIn={isLoggedIn} />
        <Routes>
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login setIsLoggedIn={setIsLoggedIn} />} />
          <Route
            path="/dashboard"
            element={isLoggedIn ? <Dashboard /> : <Navigate to="/login" />}
          />
          <Route
            path="/destinations"
            element={isLoggedIn ? <Destinations /> : <Navigate to="/login" />}
          />
          <Route path="/" element={<Home />} />
          <Route path="/map" element={<MapView />} />
          <Route
            path="*"
            element={<Navigate to={isLoggedIn ? "/dashboard" : "/login"} />}
          />
        </Routes>
      </Router>
    </FavoritesProvider>
  );
}

export default App;
