import { createRoot } from 'react-dom/client';
import { Normalize } from 'styled-normalize';

import { Providers } from '@shared';

import { AppContent } from './AppContent';

import '@ant-design/v5-patch-for-react-19';

createRoot(document.getElementById('root')!).render(
  <>
    <Normalize />
    <Providers>
      <AppContent />
    </Providers>
  </>,
);
