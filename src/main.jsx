import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

const googleSiteVerification = import.meta.env.VITE_GOOGLE_SITE_VERIFICATION;

if (typeof document !== 'undefined' && googleSiteVerification) {
  let verificationMeta = document.querySelector('meta[name="google-site-verification"]');

  if (!verificationMeta) {
    verificationMeta = document.createElement('meta');
    verificationMeta.setAttribute('name', 'google-site-verification');
    document.head.appendChild(verificationMeta);
  }

  verificationMeta.setAttribute('content', googleSiteVerification);
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
