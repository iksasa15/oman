/**
 * سِراج (Siraj) — Design Tokens المركزية
 * المصدر الوحيد للألوان والمسافات والخطوط (بدل تكرارها في المكونات)
 */

export const siraj = {
  name: 'سِراج',
  nameEn: 'Siraj',
  meaning: 'المصباح/الفانوس — ضوء يكشف الفرص والمخاطر',

  brand: {
    emerald900: '#0B3D2E',
    emerald600: '#16694E',
    emerald100: '#E4F2EB',
    gold500: '#B8862E',
    gold100: '#FBF1DE',
  },

  semantic: {
    ok: '#16694E',
    okSoft: '#E4F2EB',
    alert: '#B3261E',
    alertSoft: '#FBEAE9',
    warn: '#B8862E',
    warnSoft: '#FBF1DE',
  },

  neutral: {
    sand50: '#FAF8F3',
    sand100: '#F1EDE3',
    ink900: '#1C2321',
    ink600: '#4B5450',
    ink300: '#D8D3C6',
    charcoal950: '#12140F',
    paper: '#FFFCFA',
  },

  /** الوضع الداكن — خلفيات اجتماعات المساء */
  dark: {
    sand: '#12140F',
    sand100: '#1A1D17',
    paper: '#1C1F18',
    ink: '#F1EDE3',
    muted: '#9AA39A',
    line: '#2E3228',
  },

  typography: {
    arabic: "'IBM Plex Sans Arabic', 'Tajawal', system-ui, sans-serif",
    latin: "'Inter', system-ui, sans-serif",
    sizes: {
      h1: '32px',
      h2: '24px',
      h3: '18px',
      body: '15px',
      caption: '13px',
    },
    lineHeight: 1.6,
  },

  spacing: {
    xs: '4px',
    sm: '8px',
    md: '16px',
    lg: '24px',
    xl: '32px',
    '2xl': '48px',
  },

  radius: {
    sharp: '2px',
    card: '6px',
    cut: '8px',
  },

  blueprintOpacity: 0.035,
} as const

export function confidenceColor(percent: number, target: number): string {
  const ratio = target > 0 ? percent / target : 0
  if (ratio >= 1) return siraj.semantic.ok
  if (ratio >= 0.85) return siraj.semantic.warn
  if (ratio >= 0.55) return siraj.semantic.warn
  return siraj.semantic.alert
}

export type SirajTokens = typeof siraj
