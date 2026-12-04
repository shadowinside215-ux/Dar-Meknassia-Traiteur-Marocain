import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { initMediaAcceleration } from './utils/mediaPreloader';

// Warm Cache-First storage and eagerly decode all lightweight site images on startup
initMediaAcceleration();

createRoot(document.getElementById('root')!).render(<App />);
