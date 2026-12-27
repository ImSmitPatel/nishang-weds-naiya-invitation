import React from 'react';
import ReactDOM from 'react-dom/client';
import { inject } from '@vercel/analytics';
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

// Visitor totals only (Vercel Web Analytics). Every visit is reported as the home page,
// so guest names in links like /en/amit-patel never appear in the statistics.
inject({
  mode: import.meta.env.PROD ? 'production' : 'development', // development only logs, nothing is sent
  beforeSend: (event) => ({ ...event, url: `${window.location.origin}/` }),
});
