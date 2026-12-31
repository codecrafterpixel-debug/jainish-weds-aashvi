import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { COUPLE_DISPLAY, routeInfo } from './config/weddingConfig';
import { LanguageProvider } from './context/LanguageContext';
import { PhonePreview } from './components/PhonePreview';
import './styles/invitation.css';

document.documentElement.dataset.invitationSide = routeInfo.side;
document.title = `${COUPLE_DISPLAY} | Wedding Invitation`;

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <LanguageProvider>
      <PhonePreview />
    </LanguageProvider>
  </StrictMode>
);
