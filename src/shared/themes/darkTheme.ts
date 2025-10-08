import { boxShadows } from './constants/boxShadows';
import { borderRadius,darkBorders, fontSize, spaces } from './constants';

import type { DefaultTheme } from 'styled-components';

import './_colors/darkThemeColors.css';

export const darkTheme: DefaultTheme = {
  colors: {
    default: 'rgb(215, 215, 215)',
    primary: 'rgb(255, 255, 255)',
    secondary: 'rgb(255, 255, 255)',
    link: 'rgb(27, 107, 236)',
    success: 'rgb(19, 168, 46)',
    warning: 'rgb(238, 119, 15)',
    error: 'rgb(219, 21, 21)',
    disabled: 'rgb(148, 148, 149)',
    black: 'rgb(0, 0, 0)',
    white: 'rgb(255, 255, 255)',
  },
  bg: {
    default: 'rgb(0, 24, 44)',
    primary: 'rgb(3, 39, 72)',
    secondary: 'rgb(0, 0, 0)',
    link: 'transparent',
    success: 'rgb(234, 248, 234)',
    warning: 'rgb(255, 248, 224)',
    error: 'rgb(250, 231, 232)',
    disabled: 'rgb(233, 230, 230)',
    black: 'rgb(0, 0, 0)',
    white: 'rgb(255, 255, 255)',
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
        default: `1px solid rgb(107, 148, 171)`,
      },
    },
    avatar: {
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
  },
  spaces: spaces,
  borders: darkBorders,
  fontSize: fontSize,
  borderRadius: borderRadius,
  boxShadows: boxShadows,
};
