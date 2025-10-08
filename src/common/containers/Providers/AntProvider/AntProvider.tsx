import { type PropsWithChildren,useMemo } from 'react';
import { ConfigProvider, theme as themeKit, type ThemeConfig } from 'antd';

import { antConfigRu } from './antConfigRu';
import { darkAntTheme } from './darkAntTheme';
import { lightAntTheme } from './lightAntTheme';

enum SupportedTheme {
  LIGHT = 'light',
  DARK = 'dark',
}

type AntProviderProps = {
  theme: SupportedTheme;
};

export const AntProvider = ({
  theme,
  children,
}: PropsWithChildren<AntProviderProps>) => {
  const antdTheme: ThemeConfig = useMemo(() => {
    const { darkAlgorithm, defaultAlgorithm } = themeKit;
    const algorithm =
      theme === SupportedTheme.DARK ? darkAlgorithm : defaultAlgorithm;

    return {
      algorithm,
      ...(theme === SupportedTheme.DARK ? darkAntTheme : lightAntTheme),
    };
  }, [theme]);

  return (
    <ConfigProvider locale={antConfigRu} theme={antdTheme}>
      {children}
    </ConfigProvider>
  );
};
