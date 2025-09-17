import React from 'react';
import { useInView } from 'react-intersection-observer';
import './App.css'; 

const LazyImage = ({ src, alt }) => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <div ref={ref} className="image-container">
      {inView ? (
        <img src={src} alt={alt} loading="lazy" />
      ) : (
        <div className="placeholder">Loading...</div>
      )}
    </div>
  );
};

const App = () => {
  const images = Array.from({ length: 100 }, (_, i) => `https://picsum.photos/id/${i + 10}/300/300`);

  return (
    <div className="app">
      <h1></h1>
      <div className="image-grid">
        {images.map((imgSrc, idx) => (
          <LazyImage key={idx} src={imgSrc} alt={`Image ${idx + 1}`} />
        ))}
      </div>
    </div>
  );
};

export default App;
