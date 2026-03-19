import { theme } from 'antd';
import type { ThemeConfig } from 'antd';

export const antdTheme: ThemeConfig = {
  algorithm: theme.defaultAlgorithm,
  token: {
    colorPrimary: '#D4AF37', // Matte Gold
    colorInfo: '#1C2A39',    // Steel Blue
    colorTextBase: '#0F172A',// Slate 900
    fontFamily: '"Inter", sans-serif',
    borderRadius: 2, // Sharper, more architectural corners
  },
  components: {
    Button: {
      colorPrimary: '#D4AF37',
      algorithm: true,
    },
    Card: {
      colorBgContainer: '#FFFFFF',
      colorBorderSecondary: '#E5E7EB',
    }
  }
};
