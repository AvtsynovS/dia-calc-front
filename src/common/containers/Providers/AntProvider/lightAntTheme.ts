import type { ThemeConfig } from 'antd';

// TODO (savtsynov) Данные цвета указаны в качестве примера
export const lightAntTheme: ThemeConfig = {
  token: {
    colorBgContainer: 'rgb(255, 255, 255)',
  },
  components: {
    Button: {
      defaultBg: 'rgb(255, 255, 255)',
    },
  },
};
