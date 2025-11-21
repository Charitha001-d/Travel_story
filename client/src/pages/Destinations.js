import React, { useState, useEffect } from 'react';
import axios from 'axios';
import FavoriteIcon from '../components/FavoriteIcon';
import './Destinations.css';

function Destinations() {
  const [destinations, setDestinations] = useState([]);
  const [formData, setFormData] = useState({ name: '', image: '', description: '' });
  const [message, setMessage] = useState('');

  // For editing
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({ name: '', image: '', description: '' });

  // Fetch all destinations on load
  useEffect(() => {
    axios.get('http://localhost:5000/api/destinations')
      .then(res => setDestinations(res.data))
      .catch(err => console.error('Error fetching destinations:', err));
  }, []);

  // Handle input change for adding new destination
  const handleChange = e => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Submit new destination
  const handleSubmit = async e => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:5000/api/destinations', formData);
      setDestinations([...destinations, res.data.destination]);
      setMessage('Destination added!');
      setFormData({ name: '', image: '', description: '' });
    } catch {
      setMessage('Error adding destination');
    }
  };

  // Delete a destination
  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/destinations/${id}`);
      setDestinations(destinations.filter(dest => dest._id !== id));
      setMessage('Destination deleted');
    } catch {
      setMessage('Failed to delete destination');
    }
  };

  // Start editing a destination
  const startEdit = (dest) => {
    setEditingId(dest._id);
    setEditForm({ name: dest.name, image: dest.image, description: dest.description });
    setMessage('');
  };

  // Handle change in edit form
  const handleEditChange = (e) => {
    setEditForm({ ...editForm, [e.target.name]: e.target.value });
  };

  // Submit edit form
  const submitEdit = async (e, id) => {
    e.preventDefault();
    try {
      const res = await axios.put(`http://localhost:5000/api/destinations/${id}`, editForm);
      setDestinations(destinations.map(dest => (dest._id === id ? res.data.destination : dest)));
      setEditingId(null);
      setMessage('Destination updated!');
    } catch {
      setMessage('Failed to update destination');
    }
  };

  return (
    <div className="destinations-container">
      <form className="add-destination-form" onSubmit={handleSubmit}>
        <h2>Travel Destinations</h2>
        {message && <p>{message}</p>}
        <input
          name="name"
          placeholder="Destination Name"
          value={formData.name}
          onChange={handleChange}
          required
        />
        <input
          name="image"
          placeholder="Image URL"
          value={formData.image}
          onChange={handleChange}
          required
        />
        <textarea
          name="description"
          placeholder="Description"
          value={formData.description}
          onChange={handleChange}
        />
        <button type="submit">Add Destination</button>
      </form>

      <hr />

      <div className="destination-grid">
        {destinations.map((dest) => (
          <div key={dest._id} className="destination-card">
            <div className="card-image-container">
              <img src={dest.image} alt={dest.name} />
              <div className="favorite-icon-overlay">
                <FavoriteIcon destinationId={dest._id} />
              </div>
            </div>
            <div className="card-content">
              <h3>{dest.name}</h3>
              <p>{dest.description}</p>

              <div className="card-buttons">
                <button onClick={() => handleDelete(dest._id)}>Delete</button>
                <button onClick={() => startEdit(dest)}>Edit</button>
              </div>

              {editingId === dest._id && (
                <form onSubmit={(e) => submitEdit(e, dest._id)}>
                  <input
                    name="name"
                    value={editForm.name}
                    onChange={handleEditChange}
                    required
                  />
                  <input
                    name="image"
                    value={editForm.image}
                    onChange={handleEditChange}
                    required
                  />
                  <textarea
                    name="description"
                    value={editForm.description}
                    onChange={handleEditChange}
                  />
                  <button type="submit">Save</button>
                  <button type="button" onClick={() => setEditingId(null)}>Cancel</button>
                </form>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Destinations;