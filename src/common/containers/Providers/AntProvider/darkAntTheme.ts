import type { ThemeConfig } from 'antd';

// TODO (savtsynov) Данные цвета указаны в качестве примера
export const darkAntTheme: ThemeConfig = {
  token: {
    colorBgContainer: 'rgb(0, 0, 0)',
  },
  components: {
    Button: {
      defaultBg: 'rgb(126, 49, 214)',
    },
  },
};
