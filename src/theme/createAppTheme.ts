import { createTheme, type Theme } from '@mui/material/styles';
import { darkTokens, fontFamilies, lightTokens } from './tokens';

declare module '@mui/material/styles' {
  interface Palette {
    surfaceRecessed: string;
    primarySoft: string;
    warningSoft: string;
    infoSoft: string;
    accentWarm: string;
    accentWarmSoft: string;
  }
  interface PaletteOptions {
    surfaceRecessed?: string;
    primarySoft?: string;
    warningSoft?: string;
    infoSoft?: string;
    accentWarm?: string;
    accentWarmSoft?: string;
  }
}

export function createAppTheme(
  mode: 'light' | 'dark',
  reducedMotion: boolean,
): Theme {
  const t = mode === 'dark' ? darkTokens : lightTokens;

  return createTheme({
    palette: {
      mode,
      background: {
        default: t.background,
        paper: t.surface,
      },
      surfaceRecessed: t.surfaceRecessed,
      primarySoft: t.primarySoft,
      warningSoft: t.warningSoft,
      infoSoft: t.infoSoft,
      accentWarm: t.accentWarm,
      accentWarmSoft: t.accentWarmSoft,
      primary: {
        main: t.primary,
        dark: t.primaryHover,
        contrastText: t.primaryOn,
      },
      secondary: {
        main: t.textSecondary,
      },
      success: {
        main: t.success,
      },
      warning: {
        main: t.warning,
      },
      info: {
        main: t.info,
      },
      text: {
        primary: t.textPrimary,
        secondary: t.textSecondary,
      },
      divider: t.divider,
    },
    shape: {
      borderRadius: 14,
    },
    typography: {
      fontFamily: fontFamilies.sans,
      h1: {
        fontFamily: fontFamilies.serif,
        fontWeight: 500,
        fontSize: 'clamp(1.75rem, 4vw, 2.25rem)',
        lineHeight: 1.2,
        letterSpacing: '-0.015em',
      },
      h2: {
        fontFamily: fontFamilies.serif,
        fontWeight: 500,
        fontSize: 'clamp(1.375rem, 3vw, 1.75rem)',
        lineHeight: 1.25,
        letterSpacing: '-0.01em',
      },
      h3: {
        fontFamily: fontFamilies.sans,
        fontWeight: 700,
        fontSize: '1.125rem',
        lineHeight: 1.35,
        letterSpacing: '-0.01em',
      },
      h4: {
        fontFamily: fontFamilies.sans,
        fontWeight: 600,
        fontSize: '1rem',
        lineHeight: 1.4,
      },
      body1: {
        fontFamily: fontFamilies.sans,
        fontSize: '1rem',
        lineHeight: 1.65,
      },
      body2: {
        fontFamily: fontFamilies.sans,
        fontSize: '0.9rem',
        lineHeight: 1.55,
      },
      caption: {
        fontFamily: fontFamilies.sans,
        fontSize: '0.78rem',
        lineHeight: 1.4,
        letterSpacing: '0.01em',
      },
      button: {
        fontFamily: fontFamilies.sans,
        fontWeight: 600,
        textTransform: 'none',
        letterSpacing: '0.005em',
      },
    },
    transitions: reducedMotion
      ? {
          create: () => 'none',
          duration: {
            shortest: 0,
            shorter: 0,
            short: 0,
            standard: 0,
            complex: 0,
            enteringScreen: 0,
            leavingScreen: 0,
          },
        }
      : {
          duration: {
            shortest: 120,
            shorter: 160,
            short: 200,
            standard: 240,
          },
        },
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          body: {
            backgroundColor: t.background,
            color: t.textPrimary,
            overflowX: 'hidden',
          },
        },
      },
      MuiButton: {
        defaultProps: {
          disableElevation: true,
        },
        styleOverrides: {
          root: {
            minHeight: 44,
            borderRadius: 12,
            paddingLeft: 18,
            paddingRight: 18,
          },
        },
      },
      MuiIconButton: {
        styleOverrides: {
          root: {
            minWidth: 44,
            minHeight: 44,
          },
        },
      },
      MuiPaper: {
        defaultProps: {
          elevation: 0,
        },
        styleOverrides: {
          root: {
            backgroundImage: 'none',
          },
        },
      },
      MuiChip: {
        styleOverrides: {
          root: {
            borderRadius: 10,
            fontWeight: 600,
            transition: 'none',
          },
          colorDefault: {
            backgroundColor: t.surfaceRecessed,
            color: t.textPrimary,
          },
        },
      },
    },
  });
}
