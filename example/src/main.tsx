import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';

import {ScrollExample} from './ScrollExample/ScrollExample';

const appRoot = document.getElementById('appRoot');

if (!appRoot) {
  throw new Error('Failed to find the app root element');
}

createRoot(appRoot).render(
  <StrictMode>
    <ScrollExample />
  </StrictMode>,
);
