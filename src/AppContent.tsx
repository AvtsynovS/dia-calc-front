import { BrowserRouter, Route, Routes } from 'react-router';

import { HomePage } from '@modules/main';
import { ErrorPage, Layout } from '@shared';

export const AppContent = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="*" element={<ErrorPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};
