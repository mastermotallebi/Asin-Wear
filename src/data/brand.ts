export interface BrandPalette {
  primary: string;
  primaryHover: string;
  primarySoft: string;
  secondary: string;
  background: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  muted: string;
  border: string;
  dark: string;
  darkElevated: string;
}

export interface BrandConfig {
  id: string;
  persianName: string;
  latinName: string;
  domainTitle: string;
  slogan: string;
  description: string;
  previewNotice: string;
  logoUrl?: string;
  palette: BrandPalette;
  searchKeywords: string[];
}

export const BRAND: BrandConfig = {
  id: 'asin-wear',
  persianName: 'آسین',
  latinName: 'Asin Wear',
  domainTitle: 'پوشاک زنانه و دخترانه',
  slogan: 'استایل گرم و روزمره، به سلیقه تو',
  description:
    'پیش‌نمایش فروشگاه اینترنتی آسین (Asin Wear) برای نمایش پوشاک زنانه و دخترانه پاییزه و زمستانه شامل لباس بافت، بامبر، بارانی، دورس و هودی در استایل‌های اسپرت، کژوال و ترند روز.',
  previewNotice: 'پیش‌نمایش طراحی؛ مدل‌ها، قیمت‌ها، سایزبندی و موجودی نمونه هستند.',
  logoUrl: `${import.meta.env.BASE_URL}assets/aistudio/732493904_18126896575612572_5534181285048058162_n_1c28f2ce.jpg`,
  palette: {
    primary: '#083c52',
    primaryHover: '#062e3f',
    primarySoft: 'rgba(8, 60, 82, 0.1)',
    secondary: '#7a6858',
    background: '#faf8f6',
    surface: '#ffffff',
    surfaceAlt: '#eee8e2',
    text: '#083c52',
    muted: '#586c75',
    border: '#e5ded6',
    dark: '#083c52',
    darkElevated: '#0f4c66',
  },
  searchKeywords: [
    'بافت زنانه',
    'بامبر',
    'بارانی پاییزه',
    'هودی اورسایز',
    'دورس کژوال',
    'پافر',
  ],
};

export function getBrandStorageKey(key: string): string {
  return `${BRAND.id}_${key}`;
}

export function applyBrandCssVariables(palette: BrandPalette = BRAND.palette): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.style.setProperty('--brand-primary', palette.primary);
  root.style.setProperty('--brand-primary-hover', palette.primaryHover);
  root.style.setProperty('--brand-primary-soft', palette.primarySoft);
  root.style.setProperty('--brand-secondary', palette.secondary);
  root.style.setProperty('--brand-background', palette.background);
  root.style.setProperty('--brand-surface', palette.surface);
  root.style.setProperty('--brand-surface-alt', palette.surfaceAlt);
  root.style.setProperty('--brand-text', palette.text);
  root.style.setProperty('--brand-muted', palette.muted);
  root.style.setProperty('--brand-border', palette.border);
  root.style.setProperty('--brand-dark', palette.dark);
  root.style.setProperty('--brand-dark-elevated', palette.darkElevated);
}
