# سِراج — القسم 1.2 · 1.3 · 1.4

مرجع تطبيق الهوية البصرية في الكود.

## 1.2 لوحة الألوان

| الاسم | Hex | CSS / Token |
|---|---|---|
| Emerald 900 | `#0B3D2E` | `--color-forest-2` · `siraj.brand.emerald900` |
| Emerald 600 | `#16694E` | `--color-forest` / `--color-ok` · `siraj.brand.emerald600` |
| Emerald 100 | `#E4F2EB` | `--color-emerald-100` / `--color-ok-soft` |
| Gold 500 | `#B8862E` | `--color-gold` |
| Gold 100 | `#FBF1DE` | `--color-gold-100` |
| Deep Red | `#B3261E` | `--color-alert` |
| Alert Soft | `#FBEAE9` | `--color-alert-soft` |
| Sand 50 | `#FAF8F3` | `--color-sand` |
| Sand 100 | `#F1EDE3` | `--color-sand-100` |
| Ink 900 | `#1C2321` | `--color-ink` |
| Ink 600 | `#4B5450` | `--color-muted` |
| Ink 300 | `#D8D3C6` | `--color-line` |
| Charcoal 950 | `#12140F` | `--color-charcoal` |

الدلالة: أخضر اعتماد · أحمر إيقاف · ذهبي تنبيه إداري — **لا تُغيّر المعنى**.

## 1.3 التايبوغرافيا

| العنصر | التطبيق |
|---|---|
| عربي | IBM Plex Sans Arabic — Body 15px / LH 1.6 |
| أرقام/إنجليزي | Inter عبر `.font-latin` |
| مالية | `omr()` و`latinNum()` بأرقام `en-US` + `.siraj-money` (محاذاة يمين) |
| H1/H2/H3 | `.siraj-h1` 32px · `.siraj-h2` 24px · `.siraj-h3` 18px · Caption 13px |

## 1.4 عناصر بصرية

| العنصر | الصنف / المكوّن |
|---|---|
| زاوية القص 8px | `.siraj-cut` على بطاقات الحالة |
| مخطط هندسي | `.siraj-blueprint` على `/` فقط |
| مؤشر الثقة | `IcvGauge` / `ConfidenceRing` — تدرّج أحمر→ذهبي→أخضر |
| ختم الحالة | `.siraj-stamp` عند نتيجة الفاتورة |

الملفات: `src/theme/tokens.ts` · `src/index.css` · `src/components/IcvGauge.tsx` · `src/lib/format.ts`
