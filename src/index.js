/**
 * Application Entry Point
 *
 * This file is the first JavaScript file that runs when the app loads.
 * It connects the React component tree to the DOM element with id="root"
 * in public/index.html.
 *
 * React 18 uses createRoot() instead of the older ReactDOM.render().
 * StrictMode enables extra development checks (double-rendering effects, etc.).
 */

import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';

// Find the mount point defined in public/index.html
const root = ReactDOM.createRoot(document.getElementById('root'));

// Render the App component inside StrictMode
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
