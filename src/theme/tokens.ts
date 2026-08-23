/**
 * سِراج (Siraj) — Design Tokens المركزية
 * لوحة Majan AI Executive: كحلي · ذهبي · كريمي
 */

export const siraj = {
  name: 'سِراج',
  nameEn: 'Siraj',
  meaning: 'المصباح/الفانوس — ضوء يكشف الفرص والمخاطر',

  brand: {
    /** كحلي Majan — كان emerald */
    emerald900: '#061428',
    emerald600: '#0B1F3A',
    emerald100: '#E8EEF5',
    gold500: '#C5A059',
    gold100: '#F7F0E3',
  },

  semantic: {
    /** أخضر دلالي لحالة الموافقة (الحارس / Fit) */
    ok: '#1A7A55',
    okSoft: '#E4F2EB',
    alert: '#B3261E',
    alertSoft: '#FBEAE9',
    warn: '#C5A059',
    warnSoft: '#F7F0E3',
  },

  neutral: {
    sand50: '#F8F7F3',
    sand100: '#F1EFE8',
    ink900: '#0B1F3A',
    ink600: '#5A6570',
    ink300: '#D8D5CC',
    charcoal950: '#0B1F3A',
    paper: '#FFFFFF',
  },

  /** الوضع الداكن — كحلي عميق لاجتماعات المساء */
  dark: {
    sand: '#061428',
    sand100: '#0A1A30',
    paper: '#0B1F3A',
    ink: '#F1EFE8',
    muted: '#9AA3B0',
    line: '#1E2A3C',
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
