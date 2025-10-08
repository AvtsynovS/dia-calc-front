import { useCallback, useMemo } from 'react';
import { notification } from 'antd';

import { NotificationContext } from './NotificationContext';

import type { NotificationProps } from './types';
import type { PropsWithChildren } from 'react';

export const NotificationProvider = ({ children }: PropsWithChildren) => {
  const [api, contextHolder] = notification.useNotification();

  const showNotification = useCallback(
    ({
      type = 'info',
      placement = 'topRight',
      showProgress = false,
      pauseOnHover = false,
      ...rest
    }: NotificationProps) => {
      api[type]({
        ...rest,
        placement,
        showProgress,
        pauseOnHover,
      });
    },
    [api],
  );

  const notificationContextValue = useMemo(
    () => ({ showNotification }),
    [showNotification],
  );

  return (
    <NotificationContext.Provider value={notificationContextValue}>
      {contextHolder}
      {children}
    </NotificationContext.Provider>
  );
};
