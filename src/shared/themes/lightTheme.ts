import { boxShadows } from './constants/boxShadows';
import { borderRadius,fontSize, lightBorders, spaces } from './constants';

import type { DefaultTheme } from 'styled-components';

import './_colors/lightThemeColors.css';

export const lightTheme: DefaultTheme = {
  colors: {
    default: 'var(--color-default)',
    primary: 'var(--color-primary)',
    secondary: 'var(--color-secondary)',
    link: 'var(--color-link)',
    success: 'var(--status-success-2)',
    warning: 'var(--status-warning-2)',
    error: 'var(--status-error-2)',
    disabled: 'var(--color-disabled)',
    black: 'var(--black)',
    white: 'var(--white)',
  },
  bg: {
    default: 'var(--color-bg-default)',
    primary: 'var(--color-bg-primary)',
    secondary: 'var(--color-bg-secondary)',
    link: 'transparent',
    success: 'var(--status-success-3)',
    warning: 'var(--status-warning-3)',
    error: 'var(--status-error-3)',
    disabled: 'var(--color-bg-disabled)',
    black: 'var(--black)',
    white: 'var(--white)',
  },
  controls: {
    card: {
      color: {
        default: 'rgb(78, 142, 177)',
      },
      bg: {
        default: 'rgb(28, 43, 54)',
        active: 'rgb(42, 64, 81)',
      },
      border: {
        default: `1px solid rgb(75, 102, 118)`,
      },
    },
    avatar: {
      color: {
        default: 'rgb(78, 142, 177)',
      },
      bg: {
        default: 'rgb(112, 139, 155)',
        link: 'rgb(231, 243, 255)',
        error: 'var(--status-error-3)',
        warning: 'var(--status-warning-3)',
        success: 'var(--status-success-3)',
      },
      border: {
        default: `1px solid rgb(75, 102, 118)`,
      },
    },
  },
  spaces: spaces,
  borders: lightBorders,
  fontSize: fontSize,
  borderRadius: borderRadius,
  boxShadows: boxShadows,
};
