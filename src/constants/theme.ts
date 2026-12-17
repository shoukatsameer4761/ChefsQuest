import { COLORS } from './colors';
import { Dimensions, Platform } from 'react-native';

const { width, height } = Dimensions.get('window');

export const theme = {
  colors: {
    // Primary palette with depth
    primary: COLORS.primary,
    primaryDark: '#A83E2D',
    primaryLight: '#E47B5F',
    
    // Accent colors
    accent: COLORS.accent,
    accentDark: '#C58D2C',
    accentLight: '#F4D48A',
    
    // Secondary palette
    secondary: '#78927A',
    secondaryDark: '#5D765F',
    secondaryLight: '#A8BD91',
    
    // Success, warning, error
    success: '#66845D',
    successLight: '#91AA7E',
    warning: '#D9933B',
    warningLight: '#EDBC70',
    error: '#F44336',
    errorLight: '#E57373',
    
    // Neutral palette
    background: COLORS.white,
    backgroundDark: '#F5EDE1',
    surface: '#FFFCF7',
    surfaceDark: '#F8F1E7',
    
    text: COLORS.black,
    textSecondary: '#766F65',
    textTertiary: '#AFA699',
    border: COLORS.lightGrey,
    borderLight: '#E9DFD1',
    
    // Overlays
    overlay: 'rgba(0, 0, 0, 0.5)',
    overlayLight: 'rgba(0, 0, 0, 0.3)',
    
    // Transparent variations
    primaryTransparent: 'rgba(201, 79, 54, 0.1)',
    accentTransparent: 'rgba(233, 180, 76, 0.16)',
    secondaryTransparent: 'rgba(120, 146, 122, 0.13)',
  },
  
  gradients: {
    primary: ['#C94F36', '#E47B5F'],
    primaryReverse: ['#E47B5F', '#C94F36'],
    accent: ['#E9B44C', '#F4D48A'],
    secondary: ['#78927A', '#A8BD91'],
    success: ['#66845D', '#91AA7E'],
    sunset: ['#C94F36', '#D98A58'],
    ocean: ['#78927A', '#A8BD91'],
    purple: ['#78513C', '#B17B55', '#E9B44C'],
    warm: ['#C94F36', '#E47B5F'],
    cool: ['#78927A', '#536D58'],
    background: ['#F5EDE1', '#FFFCF7'],
  },
  
  typography: {
    // Font families
    fontFamily: {
      primary: 'BalsamiqSans-Bold',
      secondary: 'BalsamiqSans-Regular',
      body: 'Inter-Regular',
      bodyBold: 'Inter-Bold',
    },
    
    // Font sizes
    fontSize: {
      xs: 10,
      sm: 12,
      base: 14,
      md: 16,
      lg: 18,
      xl: 20,
      '2xl': 24,
      '3xl': 28,
      '4xl': 32,
      '5xl': 40,
      '6xl': 48,
    },
    
    // Line heights
    lineHeight: {
      tight: 1.2,
      normal: 1.5,
      relaxed: 1.75,
    },
  },
  
  spacing: {
    xs: 4,
    sm: 8,
    md: 12,
    base: 16,
    lg: 20,
    xl: 24,
    '2xl': 32,
    '3xl': 40,
    '4xl': 48,
    '5xl': 64,
  },
  
  borderRadius: {
    none: 0,
    sm: 4,
    md: 8,
    lg: 12,
    xl: 16,
    '2xl': 20,
    '3xl': 24,
    full: 9999,
  },
  
  shadows: {
    none: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 0 },
      shadowOpacity: 0,
      shadowRadius: 0,
      elevation: 0,
    },
    sm: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 3,
      elevation: 2,
    },
    md: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.15,
      shadowRadius: 6,
      elevation: 4,
    },
    lg: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: 0.2,
      shadowRadius: 10,
      elevation: 8,
    },
    xl: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 12 },
      shadowOpacity: 0.25,
      shadowRadius: 16,
      elevation: 12,
    },
    colored: {
      primary: {
        shadowColor: COLORS.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 6,
      },
      accent: {
        shadowColor: COLORS.accent,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 6,
      },
    },
  },
  
  animation: {
    duration: {
      fast: 150,
      normal: 250,
      slow: 350,
      slower: 500,
    },
    easing: {
      easeIn: 'ease-in',
      easeOut: 'ease-out',
      easeInOut: 'ease-in-out',
      bounce: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
    },
  },
  
  layout: {
    screenWidth: width,
    screenHeight: height,
    isSmallDevice: width < 375,
    isMediumDevice: width >= 375 && width < 414,
    isLargeDevice: width >= 414,
  },
};

export type Theme = typeof theme;

