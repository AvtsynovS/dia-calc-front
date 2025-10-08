import { type PropsWithChildren,useContext } from 'react';
import { ThemeContext } from 'shared/themes';

import { AntProvider } from '@common/containers';

export const AntWrapper = ({ children }: PropsWithChildren) => {
  const { currentTheme } = useContext(ThemeContext);

  return <AntProvider theme={currentTheme}>{children}</AntProvider>;
};
