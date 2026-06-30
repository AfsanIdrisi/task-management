import '@mui/material/styles';

declare module '@mui/material/styles' {
  interface Palette {
    brandBrand?: Palette['primary'];
    accent?: Palette['primary'];
  }
  interface PaletteOptions {
    brandBrand?: PaletteOptions['primary'];
    accent?: PaletteOptions['primary'];
  }

  interface SimplePaletteColorOptions {
    brandDark?: string;
  }
  interface PaletteColor {
    brandDark?: string;
  }
}

declare module '@mui/material/Button' {
  interface ButtonPropsColorOverrides {
    brandBrand: true;
    accent: true;
  }
}
