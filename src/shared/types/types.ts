import type { ReactNode } from 'react';

export type ErrorPageType = {
  title: string;
  status: number;
  children?: ReactNode;
};
