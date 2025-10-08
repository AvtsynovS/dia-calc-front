import {
  NotificationProvider,
  TanQueryClientProvider,
} from '@common/containers';

import { AntWrapper } from '../containers/AntWrapper/AntWrapper';
import { IntlWrapper } from '../localization';
import { ThemeWrapper } from '../themes/ThemeWrapper';

import type { PropsWithChildren } from 'react';

export const Providers = ({ children }: PropsWithChildren) => {
  return (
    <ThemeWrapper>
      <AntWrapper>
        <IntlWrapper>
          <NotificationProvider>
            <TanQueryClientProvider>{children}</TanQueryClientProvider>
          </NotificationProvider>
        </IntlWrapper>
      </AntWrapper>
    </ThemeWrapper>
  );
};
