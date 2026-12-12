import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
// Self-hosted fonts (no Google Fonts request; unicode-range means Gujarati files load only when needed)
import '@fontsource/great-vibes/400.css';
import '@fontsource/cormorant-garamond/500.css';
import '@fontsource/cormorant-garamond/600.css';
import '@fontsource/cormorant-garamond/700.css';
import '@fontsource/cormorant-garamond/500-italic.css';
import '@fontsource/eb-garamond/400.css';
import '@fontsource/eb-garamond/500.css';
import '@fontsource/noto-serif-gujarati/400.css';
import '@fontsource/noto-serif-gujarati/600.css';
import '@fontsource/hind-vadodara/400.css';
import '@fontsource/playfair-display/500.css';
import '@fontsource/hind-vadodara/500.css';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
