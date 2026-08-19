
import { COLORS } from './colors';
import { SPACING } from './spacing';

export const THEME = {
  colors: COLORS,
  spacing: SPACING,

  radius: {
    small: 10,
    medium: 14,
    card: 18,
    large: 20,
    pill: 999,
  },

  shadow: {
    card: {
      shadowColor: '#000',
      shadowOffset: {
        width: 0,
        height: 4,
      },
      shadowOpacity: 0.08,
      shadowRadius: 12,
      elevation: 4,
    },
  },
};