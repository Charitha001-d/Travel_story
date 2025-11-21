import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useFavorites } from '../context/FavoritesContext';
import './Dashboard.css';

function Dashboard() {
  const navigate = useNavigate();
  
  // Get user info from localStorage (must be saved on login)
  const storedUser = JSON.parse(localStorage.getItem('user')) || { id: '', name: '', email: '' };
  const [user, setUser] = useState(storedUser);
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({ name: user.name, email: user.email });

  // Favorites from context (array of destination IDs)
  const { favorites, loading: loadingFavorites } = useFavorites();

  // Local state for full destination details
  const [savedDestinations, setSavedDestinations] = useState([]);
  const [loadingDetails, setLoadingDetails] = useState(false);
  const [error, setError] = useState(null);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  const handleChange = (e) => {
    setEditForm({ ...editForm, [e.target.name]: e.target.value });
  };

  const handleSave = () => {
    setUser(editForm);
    localStorage.setItem('user', JSON.stringify({ ...user, ...editForm }));
    setIsEditing(false);
  };

  // Fetch full details for all favorite destinations by their IDs
  useEffect(() => {
    if (favorites.length === 0) {
      setSavedDestinations([]);
      return;
    }

    const fetchDetails = async () => {
      setLoadingDetails(true);
      setError(null);

      try {
       
        const promises = favorites.map(id =>
          axios.get(`http://localhost:5000/api/destinations/${id}`).then(res => res.data)
        );
        const results = await Promise.all(promises);
        setSavedDestinations(results);
      } catch (err) {
        setError('Failed to load destination details.');
        console.error(err);
      } finally {
        setLoadingDetails(false);
      }
    };

    fetchDetails();
  }, [favorites]);

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h2>Welcome, {user.name || 'Traveler'} 👋</h2>
        <button onClick={handleLogout}>Logout</button>
      </div>

      <div className="dashboard-grid">
        {/* Profile Section */}
        <div className="dashboard-card profile-card">
          <img src="https://i.pravatar.cc/100" alt="avatar" className="avatar" />

          {isEditing ? (
            <div className="edit-form">
              <input
                type="text"
                name="name"
                value={editForm.name}
                onChange={handleChange}
                placeholder="Name"
              />
              <input
                type="email"
                name="email"
                value={editForm.email}
                onChange={handleChange}
                placeholder="Email"
              />
              <button onClick={handleSave}>Save</button>
              <button onClick={() => setIsEditing(false)}>Cancel</button>
            </div>
          ) : (
            <>
              <h3>{user.name}</h3>
              <p><strong>Email:</strong> {user.email}</p>
              <button onClick={() => setIsEditing(true)}>Edit Profile</button>
            </>
          )}
        </div>

        {/* Upcoming Trips */}
        <div className="dashboard-card">
          <h3>Upcoming Trips</h3>
          <p>No trips booked yet.</p>
        </div>

        {/* Saved Destinations */}
        <div className="dashboard-card">
          <h3>Saved Destinations ({favorites.length})</h3>
          {(loadingFavorites || loadingDetails) ? (
            <p>Loading saved destinations...</p>
          ) : error ? (
            <p style={{ color: 'red' }}>{error}</p>
          ) : savedDestinations.length === 0 ? (
            <p>You haven't saved any destinations yet.</p>
          ) : (
            <ul className="saved-list">
              {savedDestinations.map((dest) => (
                <li key={dest._id} className="saved-item">
                  <h4>{dest.name}</h4>
                  <img
                    src={dest.image}
                    alt={dest.name}
                    style={{ width: '150px', borderRadius: '8px' }}
                  />
                  <p>{dest.description}</p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
