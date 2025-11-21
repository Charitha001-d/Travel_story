import React from 'react';
import './Home.css';

function Home() {
  const topDestinations = [
    {
      name: 'Bali, Indonesia',
      image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb',
    },
    {
      name: 'Paris, France',
      image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34',
    },
    {
      name: 'Santorini, Greece',
      image: 'https://images.unsplash.com/photo-1687719850078-8b6cbee57dab?fm=jpg&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDE3fHx8ZW58MHx8fHx8&ixlib=rb-4.0.3&q=60&w=3000',
    },
    {
      name: 'Santorini, Greece',
      image: 'https://visiblemagazine.s3.amazonaws.com/wp-content/uploads/2023/09/13083637/getty-images-BdHHtHLLcCI-unsplash-scaled.jpeg',
    },
  ];

  return (
    <div>
      <div className="home-hero">
        <div className="hero-content">
          <h1>Welcome to ExploreEase 🌍</h1>
          <p>Discover beautiful destinations, book your next trip, and make unforgettable memories.</p>
          <a href="/login" className="hero-button">Get Started</a>
        </div>
      </div>

      <div className="top-destinations">
        <h2>Top Destinations</h2>
        <div className="destination-cards">
          {topDestinations.map((dest, index) => (
            <div key={index} className="top-card">
              <img src={dest.image} alt={dest.name} />
              <h3>{dest.name}</h3>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Home;
