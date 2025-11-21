import React from 'react';


function MapEmbed() {
  return (
    <div style={{ width: '10000px', maxWidth: 1500, height: 700, margin: '30px auto', borderRadius: 8, overflow: 'hidden', boxShadow: '0 0 8px rgba(0,0,0,0.2)' }}>
      <iframe
        width="100%"
        height="100%"
        frameBorder="0"
        scrolling="no"
        marginHeight="0"
        marginWidth="0"
        src="https://www.openstreetmap.org/export/embed.html?bbox=79.3%2C6.0%2C82.2%2C8.5&layer=mapnik&marker=6.9271%2C79.8612&lang=si"
        title="OpenStreetMap Embed"
      ></iframe>
      <div style={{ textAlign: 'center', marginTop: 8, fontSize: 14 }}>
        <a href="https://www.openstreetmap.org/?mlat=6.9271&mlon=79.8612#map=7/6.75/80.93" target="_blank" rel="noreferrer">
          View Larger Map on OpenStreetMap
        </a>
      </div>
    </div>
  );
}

export default MapEmbed;
