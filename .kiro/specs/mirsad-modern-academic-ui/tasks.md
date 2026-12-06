# خطة التنفيذ: MIRṢĀD Modern Academic UI

## نظرة عامة

تحديث `mirsad/styles.css` بالكامل إلى نمط أكاديمي احترافي، مع تعديلات بسيطة على `app.js` فقط لوظيفة sidebar toggle وحفظ حالته. لا توجد أدوات build أو مكتبات خارجية — vanilla JS/CSS SPA.

**ترتيب التنفيذ:** نظام التصميم الأساسي أولاً (الألوان، الطباعة، المسافات) ثم تطبيقه على المكونات بالتسلسل.

---

## المهام

- [ ] 1. استبدال نظام الألوان وتعريف CSS Variables الكاملة
  - [ ] 1.1 استبدال `@import` في أعلى `styles.css` من `Noto Sans Arabic` إلى `IBM Plex Sans Arabic` (weights 400,500,600,700)
    - الرابط: `https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&display=swap`
    - _المتطلبات: 4.1_

  - [ ] 1.2 استبدال كتلة `:root` الكاملة بالنظام الأكاديمي الجديد
    - **الألوان الأساسية:** `--color-primary: #7C3AED`, `--color-primary-dark: #6D28D9`, `--color-primary-light: #A78BFA`, `--color-primary-bg: rgba(124,58,237,0.1)`, `--color-secondary: #F59E0B`, `--color-secondary-dark: #D97706`
    - **الألوان المحايدة:** `--color-grey-50` إلى `--color-grey-900` (10 متغيرات)
    - **الألوان المميزة:** `--color-accent-orange: #EA580C`, `--color-accent-emerald: #059669`, `--color-accent-navy: #1E3A8A`
    - **ألوان الحالات:** `--status-active: #059669`, `--status-paused: #F59E0B`, `--status-error: #EA580C`, `--status-inactive: #64748B`, `--status-new: #7C3AED`
    - **ألوان الأولوية:** `--priority-high: #EA580C`, `--priority-medium: #F59E0B`, `--priority-low: #64748B`
    - **الألوان الدلالية:** `--bg-primary: #FFFFFF`, `--bg-surface: #FFFFFF`, `--bg-surface-alt: #F8FAFC`, `--bg-hover: rgba(124,58,237,0.05)`, `--border-default: #DDE3ED`, `--border-focus: #7C3AED`, `--border-error: #EA580C`, `--text-primary: #0F172A`, `--text-secondary: #475569`, `--text-tertiary: #64748B`, `--text-inverse: #FFFFFF`
    - **ألوان الشريط الجانبي:** `--sidebar-bg: #0D1B2A`, `--sidebar-text: #E2E8F0`, `--sidebar-text-secondary: #94A3B8`, `--sidebar-active-bg: rgba(124,58,237,0.15)`, `--sidebar-active-border: #7C3AED`, `--sidebar-hover-bg: rgba(226,232,240,0.08)`
    - **ألوان البيانات المحاكاة:** `--simulated-bg: #FEF3C7`, `--simulated-text: #92400E`, `--simulated-border: #FDE68A`
    - _المتطلبات: 1.1, 1.2, 1.3, 1.4, 1.5, 1.6, 1.7, 1.8, 16.1–16.7_

  - [ ] 1.3 تعريف نظام الطباعة في `:root`
    - `--font-primary: 'IBM Plex Sans Arabic', -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif`
    - `--font-mono: 'Cascadia Code', 'Fira Code', monospace`
    - أحجام: `--text-xs: 0.75rem` إلى `--text-4xl: 2.25rem` (8 مستويات)
    - أوزان: `--font-regular: 400`, `--font-medium: 500`, `--font-semibold: 600`, `--font-bold: 700`
    - ارتفاع أسطر: `--leading-tight: 1.25` إلى `--leading-loose: 1.75` (5 مستويات)
    - تحديث `font-family` في `:root` لاستخدام `var(--font-primary)`
    - _المتطلبات: 4.1, 4.2, 4.3_

  - [ ] 1.4 تعريف أنظمة المسافات والظلال والحدود والانتقالات في `:root`
    - المسافات: `--space-xs: 0.25rem` إلى `--space-4xl: 2.5rem` (الموجود يبقى، تحقق من القيم)
    - ظلال: `--shadow-subtle: 0 1px 3px rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.04)`, `--shadow-medium: 0 4px 12px rgba(0,0,0,0.1), 0 2px 4px rgba(0,0,0,0.06)`, `--shadow-strong: 0 10px 30px rgba(0,0,0,0.15), 0 4px 8px rgba(0,0,0,0.08)`
    - حدود: `--radius-sm: 4px`, `--radius-md: 6px`, `--radius-lg: 8px`, `--radius-xl: 12px`, `--radius-full: 9999px`, `--border-width: 1px`, `--border-width-thick: 2px`, `--border-width-accent: 3px`
    - انتقالات: `--transition-fast: 150ms ease`, `--transition-base: 200ms ease`, `--transition-slow: 300ms ease`, `--transition-slower: 400ms ease`
    - _المتطلبات: 5.1, 17.2–17.5, 18.1, 18.7_

- [ ] 2. تطبيق نظام الطباعة على العناصر الأساسية
  - [ ] 2.1 تحديث `body` وعناصر الإدخال
    - `body`: `font-size: var(--text-base)`, `color: var(--text-primary)`, `background: var(--bg-primary)`
    - `button, input, select, textarea`: `font: inherit` (موجود — تحقق)
    - _المتطلبات: 4.5_

  - [ ] 2.2 تطبيق styles على العناوين h1–h4
    - `h1`: `font-size: var(--text-3xl)`, `font-weight: var(--font-bold)`, `line-height: var(--leading-tight)`, `color: var(--text-primary)`
    - `h2`: `font-size: var(--text-2xl)`, `font-weight: var(--font-semibold)`, `line-height: var(--leading-snug)`
    - `h3`: `font-size: var(--text-xl)`, `font-weight: var(--font-semibold)`
    - `h4`: `font-size: var(--text-lg)`, `font-weight: var(--font-medium)`
    - _المتطلبات: 4.4_

  - [ ] 2.3 تطبيق النص الثانوي وخصائص tabular-nums
    - `.text-secondary, .meta, small`: `color: var(--text-secondary)`, `font-size: var(--text-sm)`
    - أعمدة الجداول الرقمية والبيانات الإحصائية: `font-variant-numeric: tabular-nums`
    - `line-height` للـ body: `var(--leading-relaxed)` (1.625)
    - _المتطلبات: 4.5, 4.6, 4.7_

- [ ] 3. إعادة تصميم الشريط الجانبي (Sidebar)
  - [ ] 3.1 تطبيق الخلفية الداكنة والألوان الجديدة على `.sidebar`
    - `background: var(--sidebar-bg)`, `border-left-color: rgba(226,232,240,0.1)`
    - تحديث `.brand-copy b` و `.workspace-label` لاستخدام `var(--sidebar-text)` و `var(--sidebar-text-secondary)`
    - إزالة الخلفية البيضاء `background: #fff` من `.sidebar`
    - _المتطلبات: 2.1_

  - [ ] 3.2 تطبيق nav items المضغوطة
    - `.nav-link`: `padding: var(--space-sm) var(--space-lg)`, `font-size: var(--text-sm)`, `color: var(--sidebar-text)`, `border-inline-start: 2px solid transparent`
    - `.nav-link:hover`: `background: var(--sidebar-hover-bg)`, إزالة `color: var(--teal)`
    - `.nav-link.active`: `background: var(--sidebar-active-bg)`, `border-inline-start-color: var(--sidebar-active-border)`, `color: var(--color-primary-light)`, إزالة `background: var(--teal)` و `box-shadow`
    - `.nav-count`: `background: var(--color-primary)`, `color: white`, `min-width: 20px`, `height: 20px`, `border-radius: var(--radius-full)`, `font-size: var(--text-xs)`
    - `.nav-link.active .nav-count`: `background: rgba(255,255,255,0.2)`
    - _المتطلبات: 2.2, 2.3, 2.4, 2.5_

  - [ ] 3.3 إضافة وظيفة collapse/expand في `app.js` وتطبيق CSS المرتبط
    - **في `styles.css`:** إضافة `.sidebar.collapsed { width: 0; overflow: hidden; }` وتعديل transition على `.sidebar` ليصبح `transition: width var(--transition-slow)`
    - **في `styles.css`:** media query جديدة `@media(max-width: 768px)` — تعديل `.sidebar` لـ `width: 0` افتراضياً و `.sidebar.open { width: 260px }`
    - **في `app.js`:** إضافة دالة `toggleSidebar()` تبدّل class `.open` على mobile و `.collapsed` على desktop
    - **في `app.js`:** إضافة دالة `saveSidebarState(state)` باستخدام `localStorage.setItem('sidebarCollapsed', state)`
    - **في `app.js`:** إضافة `loadSidebarState()` تُطبّق الحالة المحفوظة عند `DOMContentLoaded`
    - تعديل زر hamburger الموجود (`.mobile-menu`) لاستدعاء `toggleSidebar()`
    - _المتطلبات: 2.6, 2.7_

- [ ] 4. إعادة تصميم الشريط العلوي (Header / Topbar)
  - [ ] 4.1 تعديل `.topbar` للتصميم الأكاديمي المضغوط
    - `height: 56px` (من 69px), `background: var(--bg-surface)`, `border-bottom: 1px solid var(--border-default)`
    - إزالة `background: rgba(250,249,245,.92)`, تعديل `padding: 0 var(--space-lg)`
    - `backdrop-filter: blur(8px)` (يبقى)
    - _المتطلبات: 3.1, 3.2, 3.4_

  - [ ] 4.2 تحديث `.global-search` وعناصر Header
    - `.global-search`: `border-color: var(--border-default)`, `border-radius: var(--radius-md)`, `height: 32px`
    - `.global-search input:focus` (أو الحاوي): `border-color: var(--border-focus)`, `border-width: var(--border-width-thick)`
    - `.icon-button`: `color: var(--text-secondary)`
    - `.bell-button i` (notification dot): `background: var(--status-error)`, `border-color: var(--bg-surface)`
    - `.top-avatar`: `background: var(--color-primary-bg)`, `color: var(--color-primary)`
    - _المتطلبات: 3.3, 3.5_

  - [ ] 4.3 تعديل responsive behavior للـ header على mobile في media queries
    - في media query الموجودة `max-width: 650px`: تغيير `height: 58px` إلى `height: 56px`
    - تأكد من إخفاء global search input على mobile وعرض أيقونة بدلاً منه (موجود — تحقق وعدّل إن لزم)
    - _المتطلبات: 3.6_

- [ ] 5. إعادة تصميم الأزرار (Buttons)
  - [ ] 5.1 تحديث `.btn` الأساسي
    - `padding: var(--space-sm) var(--space-lg)` (من `0 14px`), `height: auto` (إزالة `height: 36px` الصارم)
    - `border-radius: var(--radius-md)`, `font-size: var(--text-sm)`, `border-color: var(--border-default)`
    - `transition: all var(--transition-base)`, إزالة `transform: translateY(-1px)` من hover
    - `.btn:hover`: `box-shadow: var(--shadow-subtle)`
    - `.btn:focus`: `outline: 2px solid var(--color-primary)`, `outline-offset: 2px`
    - _المتطلبات: 7.1, 7.6, 7.7_

  - [ ] 5.2 تحديث أنواع الأزرار
    - `.btn-primary`: `background: var(--color-primary)`, `border-color: var(--color-primary)`, إزالة `background: var(--teal)`
    - `.btn-primary:hover`: `background: var(--color-primary-dark)`, إزالة `background: #205d6d`
    - إضافة `.btn-secondary`: `background: transparent`, `color: var(--color-primary)`, `border: 1px solid var(--color-primary)`, hover: `background: var(--color-primary-bg)`
    - إضافة `.btn-danger`: `background: var(--status-error)`, `color: white`, `border: none`, hover: `background: #C2410C`
    - `.btn-small` / `.btn-sm`: `padding: 0.375rem var(--space-md)`, `font-size: var(--text-xs)`
    - `.btn-quiet`: `background: transparent`, `border-color: transparent`
    - _المتطلبات: 7.2, 7.3, 7.4, 7.5_

- [ ] 6. إعادة تصميم البطاقات (Cards)
  - [ ] 6.1 تحديث `.info-card`, `.panel`, `.stat-card` بالنمط الجديد
    - `.info-card`: `border-color: var(--border-default)`, `border-radius: var(--radius-md)`, `padding: var(--space-lg)`, `box-shadow: var(--shadow-subtle)`, `transition: box-shadow var(--transition-base)`
    - `.info-card:hover`: `box-shadow: var(--shadow-medium)`
    - `.panel`: نفس التعديلات، `border-color: var(--border-default)`, إزالة اللون القديم `var(--line)`
    - `.stat-card`: `border-color: var(--border-default)`, `padding: var(--space-lg)`, `box-shadow: var(--shadow-subtle)`
    - _المتطلبات: 6.1, 6.2, 6.3, 6.4, 6.5, 6.6_

  - [ ] 6.2 تحديث ألوان الأيقونات داخل البطاقات والمساحات الداخلية
    - `.stat-icon.teal`: تغيير إلى `.stat-icon.primary { background: var(--color-primary-bg); color: var(--color-primary) }`
    - `.stat-icon.gold`: `background: rgba(245,158,11,0.1)`, `color: var(--color-secondary)`
    - `.stat-icon.green`: `background: rgba(5,150,105,0.1)`, `color: var(--status-active)`
    - `.stat-num`: `color: var(--text-primary)`, تعديل `.stat-head`: `color: var(--text-secondary)`
    - تخفيض `.info-card-top margin-bottom` إلى `var(--space-md)` وgap داخلي إلى `var(--space-md)`
    - _المتطلبات: 6.7, 1.5_

- [ ] 7. إعادة تصميم النماذج والمدخلات (Forms)
  - [ ] 7.1 تحديث `.form-field input`, `.form-field select`, `.form-field textarea`
    - `padding: var(--space-sm)` (من `9px 10px`), `border-color: var(--border-default)`, `border-radius: var(--radius-md)`
    - `color: var(--text-primary)`, `font-size: var(--text-sm)`
    - `:focus`: `border-color: var(--border-focus)`, `border-width: var(--border-width-thick)`, `box-shadow: 0 0 0 3px var(--color-primary-bg)`, إزالة `border-color: #80a59e`
    - إضافة `.form-input.error, .form-field input.error`: `border-color: var(--border-error)`, `border-width: var(--border-width-thick)`
    - إضافة `.form-error { color: var(--status-error); font-size: var(--text-sm); margin-top: var(--space-xs) }`
    - _المتطلبات: 8.1, 8.2, 8.3, 8.4, 8.5_

  - [ ] 7.2 تحديث `.form-field label` والتباعد بين الحقول
    - `font-size: var(--text-sm)`, `font-weight: var(--font-medium)`, `color: var(--text-secondary)`, إزالة `color: #577075`
    - `.form-field margin-bottom`: `var(--space-lg)` (يبقى 12px — تحقق من التوافق)
    - _المتطلبات: 8.6, 8.7_

- [ ] 8. إعادة تصميم الجداول (Tables)
  - [ ] 8.1 تطبيق أنماط الجداول الأكاديمية
    - `.record-list` و `.record-row`: `border-color: var(--border-default)`, `padding: var(--space-sm) 0`
    - تطبيق alternating rows عبر `.record-list .record-row:nth-child(even) { background: var(--bg-surface-alt) }`
    - `.record-row:hover`: `background: var(--bg-hover)`, إزالة `background: #fbfcf9`
    - `.record-title`: `color: var(--text-primary)`, إزالة `color: #294b55`
    - `.record-description`: `color: var(--text-secondary)`
    - _المتطلبات: 9.1, 9.2, 9.3, 9.4, 9.5, 9.6_

  - [ ] 8.2 تطبيق styles على panel-head الجداول وtabular-nums
    - `.panel-head`: `border-bottom: 1px solid var(--border-default)`, `background: var(--bg-surface-alt)`, padding: `var(--space-sm) var(--space-md)`
    - `.panel-title`: `color: var(--text-primary)`, `font-size: var(--text-sm)`, `font-weight: var(--font-semibold)`
    - أعمدة الأرقام في `.record-row` (مثل العدد والتاريخ): `font-variant-numeric: tabular-nums`
    - `.list-panel-head`: `background: var(--bg-surface-alt)`, `border-color: var(--border-default)`
    - _المتطلبات: 9.3, 9.7, 4.7_

  - [ ] 8.3 تعديل responsive behavior للجداول في media queries الموجودة
    - تأكد من وجود `overflow-x: auto` على حاوي الجدول عند `max-width: 650px`
    - إخفاء `.record-date` على mobile (موجود — تحقق)
    - إخفاء `.record-description` على mobile (موجود — تحقق)
    - _المتطلبات: 12.4_

- [ ] 9. إعادة تصميم الشارات (Badges)
  - [ ] 9.1 تحديث `.status-badge` وأنواعها
    - تعريف نمط أساسي: `font-size: var(--text-xs)`, `padding: 0.125rem var(--space-sm)`, `border-radius: var(--radius-sm)`, `font-weight: var(--font-medium)`
    - `.status-badge.review` → إعادة تسمية أو إضافة: `background: rgba(245,158,11,0.1)`, `color: var(--status-paused)`, `border: 1px solid var(--status-paused)`
    - `.status-badge.selected`: `background: rgba(5,150,105,0.1)`, `color: var(--status-active)`, `border: 1px solid var(--status-active)`
    - `.status-badge.analysis`: `background: var(--color-primary-bg)`, `color: var(--color-primary)`, `border: 1px solid var(--color-primary-light)`
    - `.status-badge.published`: `background: rgba(5,150,105,0.1)`, `color: var(--status-active)`, `border: 1px solid var(--status-active)`
    - _المتطلبات: 10.1, 10.2, 10.3, 10.7_

  - [ ] 9.2 تحديث `.priority` وإضافة شارات الأولوية والعدد
    - `.priority` (high): `background: rgba(234,88,12,0.1)`, `color: var(--priority-high)`, `border: 1px solid var(--priority-high)`, إزالة `color: #a16e3a`
    - `.priority.normal` (low): `background: rgba(100,116,139,0.1)`, `color: var(--priority-low)`, `border: 1px solid var(--priority-low)`
    - إضافة `.priority.medium`: `background: rgba(245,158,11,0.1)`, `color: var(--priority-medium)`, `border: 1px solid var(--priority-medium)`
    - `.nav-count` و `.badge-count` (count badges): `min-width: 20px`, `height: 20px`, `border-radius: var(--radius-full)`, `display: flex`, `align-items: center`, `justify-content: center`
    - إضافة `.badge-simulated`: `background: var(--simulated-bg)`, `color: var(--simulated-text)`, `border: 1px solid var(--simulated-border)`
    - تحديث `.relevance`: استخدام `var(--status-active)` و `rgba(5,150,105,0.1)` للقيم المرتفعة، `var(--status-paused)` للمتوسطة
    - _المتطلبات: 10.4, 10.5, 10.6_

- [ ] 10. إعادة تصميم بطاقات الإحصائيات (KPI / Stat Cards)
  - [ ] 10.1 تطبيق تصميم KPI Cards بالحد العلوي الملون
    - `.stat-card`: إضافة `border-top: 3px solid var(--color-primary)` كافتراضي
    - `.stat-card.alert`: `border-top-color: var(--status-error)`
    - `.stat-card.success`: `border-top-color: var(--status-active)`
    - `.stat-num`: `color: var(--text-primary)`, `font-size: var(--text-3xl)` (من 24px)
    - `.stat-head span` (label): `color: var(--text-secondary)`, `font-size: var(--text-sm)`
    - `.stat-foot`: `color: var(--text-secondary)`, `font-size: var(--text-xs)`
    - `.stat-foot .trend`: `color: var(--status-active)`, إزالة `color: #498468`
    - _المتطلبات: 15.1, 15.2, 15.3, 15.4, 15.5, 15.6, 15.7_

- [ ] 11. إعادة تصميم أشرطة التقدم (Progress Bars)
  - [ ] 11.1 تحديث `.progress-track` و `.progress-value`
    - `.progress-track`: `height: 6px` (من 7px), `background: var(--bg-surface-alt)`, إزالة `background: #eff1ed`
    - `.progress-value`: إزالة `background: linear-gradient(...)`, استبدال بـ class-based أو inline style
    - إضافة `.progress-fill.low { background: var(--status-inactive) }`, `.progress-fill.medium { background: var(--color-secondary) }`, `.progress-fill.high { background: var(--color-primary) }`
    - إضافة `transition: width var(--transition-slower)` على `.progress-value` / `.progress-fill`
    - _المتطلبات: 13.2, 13.3, 13.4, 13.5_

  - [ ] 11.2 تحديث النص المرتبط بأشرطة التقدم
    - `.coverage-top strong`: `color: var(--color-primary)` (من `#2f6c61`)
    - `.coverage-top span`: `color: var(--text-secondary)`, `font-size: var(--text-sm)`
    - إضافة عرض `(X/Y items)` بجانب النسبة بـ `font-size: var(--text-xs)`, `color: var(--text-tertiary)`
    - _المتطلبات: 13.6, 13.7_

- [ ] 12. إعادة تصميم خريطة الطلب-العرض (Demand-Supply Map)
  - [ ] 12.1 تطبيق أنماط خلايا DSM
    - `.dsm-cell` / خلايا جدول الخريطة: `padding: var(--space-sm)`, `border: 1px solid var(--border-default)`, `font-variant-numeric: tabular-nums`
    - `.dsm-cell.zero`: `background: var(--simulated-bg)`, `color: var(--simulated-text)`, `font-weight: var(--font-bold)`
    - `.dsm-cell.has-data`: `background: var(--color-primary-bg)`, `color: var(--color-primary)`, `cursor: pointer`
    - `.dsm-cell.has-data:hover`: `background: rgba(124,58,237,0.2)`
    - `.dsm-header`: `background: var(--bg-surface-alt)`, `font-weight: var(--font-semibold)`
    - _المتطلبات: 14.1, 14.2, 14.3, 14.4, 14.5, 14.6_

  - [ ] 12.2 إضافة responsive behavior لجدول DSM
    - إضافة حاوي `.dsm-table-container { overflow-x: auto }` أو تطبيق على الجدول مباشرة عند `max-width: 768px`
    - `td:first-child, th:first-child`: `position: sticky`, `inset-inline-start: 0`, `background: inherit`, `z-index: 1`
    - _المتطلبات: 14.7_

- [ ] 13. تطبيق التصميم المتجاوب المحدّث (Responsive Design)
  - [ ] 13.1 مراجعة وتحديث media queries الموجودة
    - تعديل breakpoints: `max-width: 1180px` (desktop/wide) → `max-width: 1024px`, `max-width: 650px` → `max-width: 768px` بحيث تتوافق مع المتطلبات
    - بديلاً: إبقاء breakpoints الحالية مع إضافة `@media(max-width: 768px)` كـ breakpoint mobile رئيسي للـ sidebar والـ header
    - _المتطلبات: 12.1_

  - [ ] 13.2 تحديث `.cards-grid` وتخطيط البطاقات
    - `.cards-grid`: `grid-template-columns: repeat(auto-fit, minmax(280px, 1fr))`, `gap: var(--space-lg)`
    - `@media(max-width: 768px)`: `.cards-grid { grid-template-columns: 1fr }`
    - `@media(768px–1024px)`: `.cards-grid { grid-template-columns: repeat(2, minmax(0, 1fr)) }`
    - `.dashboard-upper`, `.dashboard-lower`: تحديث `gap: var(--space-lg)`, تعديل breakpoint الـ stacking إلى 768px
    - _المتطلبات: 12.3, 12.5, 12.6_

  - [ ] 13.3 ضمان minimum touch targets على mobile
    - تأكد من أن `.nav-link`, `.btn`, `.icon-button`, `.bookmark-btn` لها `min-height: 44px` وعرض كافٍ على mobile
    - _المتطلبات: 5.7, 12.7_

- [ ] 14. تطبيق الانتقالات على جميع العناصر التفاعلية
  - [ ] 14.1 تطبيق transitions على المكونات التي لم تُغطَّ بعد
    - `.modal`: `animation: rise var(--transition-base) ease` (يبقى)
    - `.cycle-bubble`: `transition: var(--transition-base)` (يبقى وتحديث القيمة)
    - `.bookmark-btn`: `transition: all var(--transition-base)`
    - `.material-row:hover`, `.record-row:hover`: `transition: background-color var(--transition-fast)`
    - تأكد من أن `prefers-reduced-motion` media query الموجودة في أسفل الملف تُلغي جميع transitions
    - _المتطلبات: 18.2, 18.3, 18.4, 18.5, 18.6, 18.7_

- [ ] 15. تطبيق نظام الأيقونات المتسق
  - [ ] 15.1 تعريف icon sizing CSS variables وتطبيق الألوان
    - إضافة في `:root`: `--icon-sm: 1rem`, `--icon-md: 1.25rem`, `--icon-lg: 1.5rem`
    - `.nav-icon`: `font-size: var(--icon-md)`, `color: var(--sidebar-text-secondary)`
    - `.nav-link.active .nav-icon`: `color: var(--color-primary-light)`
    - `.btn-icon`: `font-size: var(--icon-md)`
    - `.icon-button`: `color: var(--text-secondary)`, `font-size: var(--icon-lg)`
    - _المتطلبات: 11.2, 11.3, 11.4_

  - [ ] 15.2 ضمان RTL support للأيقونات الاتجاهية
    - استخدام `transform: scaleX(-1)` على أيقونات الأسهم الاتجاهية عند `dir="rtl"` أو استخدام `[dir="rtl"] .directional-icon { transform: scaleX(-1) }`
    - التحقق من `.arrow-mini` وأي أيقونات سهم أخرى
    - _المتطلبات: 11.7, 4.6_

- [ ] 16. التحقق من الوظائف والتكامل (Functional Verification)
  - [ ] 16.1 مراجعة جميع CSS class names المُستخدمة في `app.js`
    - قراءة `app.js` وتحديد جميع `classList.add/remove/toggle` و `querySelector` calls
    - التأكد من أن أي class تم تغيير اسمه في CSS لا يزال موجوداً أو تحديث `app.js` بالتوافق
    - _المتطلبات: 19.1, 19.6_

  - [ ] 16.2 اختبار RTL وLogical Properties
    - استبدال أي `padding-left/right`, `margin-left/right`, `border-left/right` متبقية في الكود الجديد بـ logical properties: `padding-inline-start/end`, `margin-inline-start/end`, `border-inline-start/end`
    - تأكد من عمل `dir="rtl"` بشكل صحيح مع جميع المكونات المُحدَّثة
    - _المتطلبات: 4.6, 11.7, 19.4_

  - [ ] 16.3 اختبار التكامل الكامل في المتصفح
    - فتح الموقع والتنقل بين جميع الصفحات (dashboard, needs, domains, sources, materials, analysis, alerts, reports, evaluation)
    - اختبار: search، language switcher (AR/FR/EN)، demo mode toggle، add/edit/delete في جميع النماذج، sidebar toggle وحفظ الحالة، progress bars color coding، DSM table interaction
    - تأكد من عدم وجود أخطاء في browser console
    - _المتطلبات: 19.1, 19.2, 19.3, 19.4, 19.5, 19.6, 19.7_

- [ ] 17. إضافة documentation header في `styles.css`
  - [ ] 17.1 كتابة تعليق توثيقي شامل في أعلى الملف
    - عنوان الملف، اسم المشروع، الإصدار، تاريخ التحديث
    - قائمة بجميع CSS Variables مع hex values والاستخدامات (sections: Colors, Typography, Spacing, Shadows, Borders, Transitions)
    - قائمة breakpoints المستخدمة
    - ملاحظة حول RTL support وlogical properties
    - _المتطلبات: 20.1, 20.2, 20.3, 20.4, 20.5, 20.7_

  - [ ] 17.2 إضافة section comments داخل الملف
    - تعليق `/* === SECTION NAME === */` قبل كل مجموعة مكونات (Sidebar, Header, Buttons, Cards, Forms, Tables, Badges, KPI Cards, Progress Bars, DSM, Responsive, Transitions)
    - _المتطلبات: 20.6_

---

## ملاحظات

- **الملفات المتأثرة:** `mirsad/styles.css` بشكل رئيسي، `mirsad/app.js` فقط لـ sidebar toggle وstate persistence
- **لا property-based testing:** هذا مشروع CSS/UI بحت — اختبر بصرياً في المتصفح بعد كل مهمة
- **الألوان القديمة:** بعد إتمام جميع المهام، تأكد من عدم وجود `var(--teal)`, `var(--teal2)`, `#174a5b`, `#246778`, `#1A3A5C` في المحتوى الرئيسي (يمكن إبقاؤها معرّفة لكن غير مستخدمة)
- **Logical properties:** استخدم `padding-inline-start/end` و `border-inline-start/end` في الكود الجديد تجنباً لمشاكل RTL
