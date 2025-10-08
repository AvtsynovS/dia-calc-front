import type { NotificationArgsProps } from 'antd';
import type { ReactNode } from 'react';

type NotificationPlacement = NotificationArgsProps['placement'];

type NotificationType = 'success' | 'info' | 'warning' | 'error';

export type NotificationProps = {
  message: string;
  description: string;
  type?: NotificationType;
  placement?: NotificationPlacement;
  icon?: ReactNode;
  showProgress?: boolean;
  pauseOnHover?: boolean;
};
