import type { BorderType } from '../types';

import '../_colors/darkThemeColors.css';

// TODO настроить
export const darkBorders: BorderType = {
  default: `1px solid rgb(163, 19, 19)`,
  success: `1px solid var(--status-success-1)`,
  warning: `1px solid var(--status-warning-1)`,
  error: `1px solid var(--status-error-1)`,
};
