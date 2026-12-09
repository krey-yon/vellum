const theme = {
  colors: {
    ink: {
      paper: '#070812',
      50: '#10111d', 100: '#171925', 200: '#232635', 300: '#343849',
      400: '#555a70', 500: '#7e849a', 600: '#a4a9ba', 700: '#c2c6d2',
      800: '#e0e2e9', 900: '#f4f5f8', 950: '#ffffff',
    },
    note: {
      onyx: { bg: '#1a1c2a', accent: '#8b8fa8' },
      ocean: { bg: '#102633', accent: '#55b9d0' },
      forest: { bg: '#172a25', accent: '#70bd91' },
      plum: { bg: '#292038', accent: '#b591dc' },
      wine: { bg: '#351e2b', accent: '#df829c' },
      copper: { bg: '#33251e', accent: '#db9a65' },
      midnight: { bg: '#1b2140', accent: '#8d9bed' },
      emerald: { bg: '#16302c', accent: '#58c4a7' },
      gold: { bg: '#342d1b', accent: '#d9b95e' },
      violet: { bg: '#27213d', accent: '#a894ee' },
      teal: { bg: '#173033', accent: '#5dc2bd' },
      slate: { bg: '#222936', accent: '#9ba9c0' },
    },
    action: { DEFAULT: '#7569f6', press: '#6255e8' },
  },
  typography: {
    fontFamily: {
      sans: ['"SF Pro Display"', '"SF Pro Text"', '-apple-system', 'BlinkMacSystemFont', '"Helvetica Neue"', 'Arial', 'sans-serif'],
      mono: ['"SFMono-Regular"', '"SF Mono"', 'ui-monospace', 'Menlo', 'Consolas', 'monospace'],
    },
  },
  motion: { ease: { outQuart: [0.25, 1, 0.5, 1], outExpo: [0.16, 1, 0.3, 1], spring: [0.22, 1, 0.36, 1] } },
  spacing: { note: { defaultWidth: 280, defaultHeight: 240, minWidth: 220, minHeight: 150, maxWidth: 560, maxHeight: 640 } },
  canvas: { grid: { size: 32 } },
  storage: { theme: 'spatial-notes:theme' },
}

export default theme

