# وثيقة التصميم التقني — MIRṢĀD Modern Academic UI

## نظرة عامة (Overview)

تهدف هذه الوثيقة إلى تقديم تصميم تقني شامل لتحديث واجهة منصة MIRṢĀD بنمط أكاديمي احترافي حديث. التصميم يركز على:

- **لوحة ألوان أكاديمية جديدة** بعيداً عن الألوان التقليدية (teal/navy)
- **واجهة مختصرة (Compact UI)** مع كثافة معلومات أعلى بنسبة 30-40%
- **نظام تصميم متسق** يشمل الألوان، الطباعة، المسافات، الظلال، والانتقالات
- **الحفاظ الكامل** على جميع الوظائف الحالية للمنصة
- **تصميم متجاوب** يعمل على جميع الأجهزة (desktop, tablet, mobile)
- **دعم كامل للغة العربية** (RTL) والتعدد اللغوي

### فلسفة التصميم

التصميم يتبع مبدأ **"Elegant over Flashy, Sophisticated over Trendy"**:
- تصميم نظيف ومسطح (flat) مع حد أدنى من الظلال
- ألوان هادئة واحترافية تعكس البيئة الأكاديمية
- طباعة واضحة مع تسلسل هرمي واضح
- مساحات مختصرة لزيادة كثافة المعلومات
- انتقالات سلسة دون مبالغة

---

## البنية المعمارية (Architecture)

### نظرة عامة على البنية

النظام مبني كتطبيق صفحة واحدة (SPA) بدون أدوات build خارجية:

```
┌─────────────────────────────────────────────────┐
│           MIRṢĀD Web Application                │
│  (Single Page Application - Vanilla JS)         │
├─────────────────────────────────────────────────┤
│                                                 │
│  ┌──────────────┐  ┌───────────────────────┐  │
│  │   app.js     │  │      styles.css       │  │
│  │              │  │                       │  │
│  │ - Routing    │  │ - CSS Variables       │  │
│  │ - State Mgmt │  │ - Component Styles    │  │
│  │ - Event      │  │ - Responsive Layout   │  │
│  │   Handlers   │  │ - Animations          │  │
│  └──────────────┘  └───────────────────────┘  │
│         │                     │                 │
│         └──────────┬──────────┘                 │
│                    ↓                            │
│         ┌──────────────────┐                   │
│         │   localStorage   │                   │
│         │  (State Store)   │                   │
│         └──────────────────┘                   │
└─────────────────────────────────────────────────┘
```

### استراتيجية التنفيذ

التحديث يتم على مرحلتين:

**المرحلة 1: نظام التصميم (Design System)**
- تعريف جميع CSS Variables في `:root`
- إنشاء نظام الألوان الأكاديمي الكامل
- تعريف أنظمة الطباعة والمسافات والظلال
- إنشاء utility classes قابلة لإعادة الاستخدام

**المرحلة 2: تطبيق النمط على المكونات**
- تحديث أنماط جميع المكونات (buttons, cards, forms, tables)
- تطبيق Compact UI spacing
- تحديث Header و Sidebar
- ضمان الاستجابة (Responsive Design)

### القيود والافتراضات

**القيود:**
- لا يمكن استخدام أدوات build (Webpack, Vite, etc.)
- لا يمكن استخدام مكتبات CSS خارجية (Bootstrap, Tailwind)
- يجب أن يعمل على المتصفحات الحديثة فقط (ES6+ support)
- يجب الحفاظ على جميع الوظائف الحالية دون تغيير

**الافتراضات:**
- المتصفحات تدعم CSS Variables (--variable syntax)
- المتصفحات تدعم Flexbox و CSS Grid
- الخط 'IBM Plex Sans Arabic' سيتم تحميله من Google Fonts أو CDN
- LocalStorage متاح ويعمل بشكل صحيح

---

## المكونات والواجهات (Components and Interfaces)

### نظام التصميم الأساسي

#### 1. نظام الألوان (Color System)

نظام الألوان يتكون من عدة فئات:

**الألوان الأساسية (Primary Colors):**
```css
--color-primary: #7C3AED;        /* Scholarly Purple */
--color-primary-dark: #6D28D9;   /* Darker Purple for hover */
--color-primary-light: #A78BFA;  /* Lighter Purple for backgrounds */
--color-primary-bg: rgba(124, 58, 237, 0.1); /* Transparent bg */

--color-secondary: #F59E0B;      /* Warm Gold */
--color-secondary-dark: #D97706;
--color-secondary-light: #FCD34D;
```

**الألوان المحايدة (Neutral Colors):**
```css
--color-grey-50: #F8FAFC;        /* Lightest grey */
--color-grey-100: #F1F5F9;
--color-grey-200: #E2E8F0;
--color-grey-300: #CBD5E1;
--color-grey-400: #94A3B8;
--color-grey-500: #64748B;       /* Medium grey */
--color-grey-600: #475569;
--color-grey-700: #334155;
--color-grey-800: #1E293B;
--color-grey-900: #0F172A;       /* Darkest grey */
```

**الألوان المميزة (Accent Colors):**
```css
--color-accent-orange: #EA580C;  /* Burnt Orange */
--color-accent-emerald: #059669; /* Dark Emerald */
--color-accent-navy: #1E3A8A;    /* Deep Navy Blue */
--color-cream: #FFFEF2;          /* Warm Cream */
--color-ivory: #FEFCF3;          /* Soft Ivory */
```

**ألوان الحالات (Status Colors):**
```css
--status-active: #059669;        /* Dark Emerald - Active/Success */
--status-paused: #F59E0B;        /* Warm Gold - Paused/Warning */
--status-error: #EA580C;         /* Burnt Orange - Error/Critical */
--status-inactive: #64748B;      /* Grey - Inactive/Disabled */
--status-new: #7C3AED;           /* Purple - New/In Progress */
```

**ألوان الأولوية (Priority Colors):**
```css
--priority-high: #EA580C;        /* Burnt Orange */
--priority-medium: #F59E0B;      /* Warm Gold */
--priority-low: #64748B;         /* Grey */
```

**الألوان الدلالية (Semantic Colors):**
```css
--bg-primary: #FFFFFF;           /* Main background */
--bg-surface: #FFFFFF;           /* Card/surface background */
--bg-surface-alt: #F8FAFC;       /* Alternate surface (table rows) */
--bg-hover: rgba(124, 58, 237, 0.05); /* Hover state background */

--border-default: #DDE3ED;       /* Default border color */
--border-focus: #7C3AED;         /* Focus state border */
--border-error: #EA580C;         /* Error state border */

--text-primary: #0F172A;         /* Main text color */
--text-secondary: #475569;       /* Secondary text color */
--text-tertiary: #64748B;        /* Tertiary text color */
--text-inverse: #FFFFFF;         /* White text on dark backgrounds */
```

**ألوان الشريط الجانبي (Sidebar - Dark Theme):**
```css
--sidebar-bg: #0D1B2A;           /* Dark background */
--sidebar-text: #E2E8F0;         /* Light text */
--sidebar-text-secondary: #94A3B8; /* Secondary text */
--sidebar-active-bg: rgba(124, 58, 237, 0.15); /* Active item bg */
--sidebar-active-border: #7C3AED; /* Active item border */
--sidebar-hover-bg: rgba(226, 232, 240, 0.08); /* Hover bg */
```

**ألوان شارات البيانات المحاكاة:**
```css
--simulated-bg: #FEF3C7;         /* Warm amber background */
--simulated-text: #92400E;       /* Dark amber text */
--simulated-border: #FDE68A;     /* Light amber border */
```

#### 2. نظام الطباعة (Typography System)

**الخطوط:**
```css
--font-primary: 'IBM Plex Sans Arabic', -apple-system, BlinkMacSystemFont, 
                'Segoe UI', system-ui, sans-serif;
--font-mono: 'Cascadia Code', 'Fira Code', 'Monaco', 'Consolas', monospace;
```

**أحجام الخطوط:**
```css
--text-xs: 0.75rem;    /* 12px */
--text-sm: 0.875rem;   /* 14px */
--text-base: 1rem;     /* 16px */
--text-lg: 1.125rem;   /* 18px */
--text-xl: 1.25rem;    /* 20px */
--text-2xl: 1.5rem;    /* 24px */
--text-3xl: 1.875rem;  /* 30px */
--text-4xl: 2.25rem;   /* 36px */
```

**أوزان الخطوط:**
```css
--font-regular: 400;
--font-medium: 500;
--font-semibold: 600;
--font-bold: 700;
```

**ارتفاع الأسطر:**
```css
--leading-tight: 1.25;
--leading-snug: 1.375;
--leading-normal: 1.5;
--leading-relaxed: 1.625;
--leading-loose: 1.75;
```

**التسلسل الهرمي للعناوين:**
```css
/* h1 */
font-size: var(--text-3xl);    /* 30px */
font-weight: var(--font-bold);
line-height: var(--leading-tight);

/* h2 */
font-size: var(--text-2xl);    /* 24px */
font-weight: var(--font-semibold);
line-height: var(--leading-snug);

/* h3 */
font-size: var(--text-xl);     /* 20px */
font-weight: var(--font-semibold);
line-height: var(--leading-normal);

/* h4 */
font-size: var(--text-lg);     /* 18px */
font-weight: var(--font-medium);
line-height: var(--leading-normal);

/* body */
font-size: var(--text-base);   /* 16px */
font-weight: var(--font-regular);
line-height: var(--leading-relaxed); /* 1.625 for readability */
```

#### 3. نظام المسافات (Spacing System)

نظام مسافات مختصر لزيادة كثافة المعلومات:

```css
--space-xs: 0.25rem;   /* 4px */
--space-sm: 0.5rem;    /* 8px */
--space-md: 0.75rem;   /* 12px */
--space-lg: 1rem;      /* 16px */
--space-xl: 1.25rem;   /* 20px */
--space-2xl: 1.5rem;   /* 24px */
--space-3xl: 2rem;     /* 32px */
--space-4xl: 2.5rem;   /* 40px */
```

**تطبيق المسافات على المكونات:**
- **Card padding**: `var(--space-lg)` بدلاً من 1.25rem (تخفيض 20%)
- **Button padding**: `var(--space-sm) var(--space-lg)` بدلاً من 0.75rem 1.5rem
- **Form input padding**: `var(--space-sm)` بدلاً من 0.75rem
- **Table cell padding**: `var(--space-sm) var(--space-md)` بدلاً من 0.75rem 1rem
- **Gap between cards**: `var(--space-lg)` بدلاً من 1.5rem

#### 4. نظام الظلال (Shadow System)

ظلال خفيفة وأنيقة:

```css
--shadow-subtle: 0 1px 3px rgba(0, 0, 0, 0.06), 
                 0 1px 2px rgba(0, 0, 0, 0.04);

--shadow-medium: 0 4px 12px rgba(0, 0, 0, 0.1), 
                 0 2px 4px rgba(0, 0, 0, 0.06);

--shadow-strong: 0 10px 30px rgba(0, 0, 0, 0.15), 
                 0 4px 8px rgba(0, 0, 0, 0.08);
```

**تطبيق الظلال:**
- Cards (resting): `var(--shadow-subtle)`
- Cards (hover): `var(--shadow-medium)`
- Modals/Dropdowns: `var(--shadow-strong)`
- Buttons: لا توجد ظلال (flat design)

#### 5. نظام الحدود والزوايا (Borders and Radius)

```css
--radius-sm: 4px;
--radius-md: 6px;
--radius-lg: 8px;
--radius-xl: 12px;
--radius-full: 9999px;  /* للعناصر الدائرية */

--border-width: 1px;
--border-width-thick: 2px;
--border-width-accent: 3px;
```

#### 6. نظام الانتقالات (Transitions)

```css
--transition-fast: 150ms ease;
--transition-base: 200ms ease;
--transition-slow: 300ms ease;
--transition-slower: 400ms ease;
```

**الخصائص القابلة للانتقال:**
- `background-color`, `color`: `var(--transition-base)`
- `border-color`: `var(--transition-fast)`
- `box-shadow`: `var(--transition-base)`
- `transform`: `var(--transition-base)`
- `width`, `height`: `var(--transition-slow)`
- `opacity`: `var(--transition-fast)`

### المكونات الرئيسية

#### 7. الشريط الجانبي (Sidebar Component)

**الخصائص:**
- Background: `var(--sidebar-bg)` (#0D1B2A - Dark intentionally)
- Width: `260px` (desktop), `0px` (mobile collapsed)
- Transition: `width var(--transition-slow)`
- Position: `fixed`, `height: 100vh`

**العناصر:**

```html
<aside class="sidebar" id="sidebar">
  <div class="sidebar-header">
    <span class="logo">🏛️ MIRṢĀD</span>
    <button class="sidebar-toggle">☰</button>
  </div>
  
  <nav class="sidebar-nav">
    <a href="#" class="nav-item active">
      <span class="nav-icon">📊</span>
      <span class="nav-label">لوحة المعلومات</span>
      <span class="nav-badge">3</span>
    </a>
    <!-- المزيد من عناصر التنقل -->
  </nav>
</aside>
```

**الأنماط:**
```css
.sidebar {
  background: var(--sidebar-bg);
  width: 260px;
  height: 100vh;
  position: fixed;
  left: 0;
  top: 0;
  overflow-y: auto;
  transition: width var(--transition-slow);
  z-index: 1000;
}

.sidebar.collapsed {
  width: 0;
  overflow: hidden;
}

.sidebar-header {
  padding: var(--space-lg);
  border-bottom: 1px solid rgba(226, 232, 240, 0.1);
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.logo {
  color: var(--sidebar-text);
  font-size: var(--text-lg);
  font-weight: var(--font-semibold);
}

.nav-item {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
  padding: var(--space-sm) var(--space-lg); /* تخفيض 30% */
  color: var(--sidebar-text);
  text-decoration: none;
  transition: background-color var(--transition-base);
  border-left: 2px solid transparent;
  font-size: var(--text-sm); /* تخفيض 1-2px */
}

.nav-item:hover {
  background: var(--sidebar-hover-bg);
}

.nav-item.active {
  background: var(--sidebar-active-bg);
  border-left-color: var(--sidebar-active-border);
  color: var(--color-primary-light);
}

.nav-badge {
  margin-inline-start: auto;
  background: var(--color-primary);
  color: white;
  font-size: var(--text-xs);
  font-weight: var(--font-medium);
  padding: 0.125rem var(--space-sm);
  border-radius: var(--radius-full);
  min-width: 20px;
  height: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
}

@media (max-width: 768px) {
  .sidebar {
    width: 0;
  }
  
  .sidebar.open {
    width: 260px;
  }
}
```

#### 8. الشريط العلوي (Header Component)

**الخصائص:**
- Background: `var(--bg-surface)` with subtle border
- Height: `56px` (تخفيض 20-30%)
- Position: `sticky`, `top: 0`, `z-index: 999`

**العناصر:**
```html
<header class="header">
  <button class="hamburger-btn" id="hamburgerBtn">☰</button>
  
  <div class="header-search">
    <input type="text" placeholder="بحث..." class="search-input">
    <span class="search-icon">🔍</span>
  </div>
  
  <div class="header-actions">
    <button class="lang-switcher">العربية</button>
    <button class="notification-btn">
      <span class="icon">🔔</span>
      <span class="badge">5</span>
    </button>
    <button class="user-avatar">👤</button>
  </div>
</header>
```

**الأنماط:**
```css
.header {
  background: var(--bg-surface);
  border-bottom: 1px solid var(--border-default);
  height: 56px;
  display: flex;
  align-items: center;
  padding: 0 var(--space-lg);
  gap: var(--space-lg);
  position: sticky;
  top: 0;
  z-index: 999;
}

.header-search {
  flex: 1;
  max-width: 500px;
  position: relative;
}

.search-input {
  width: 100%;
  padding: var(--space-sm) var(--space-lg);
  padding-inline-end: 2.5rem;
  border: 1px solid var(--border-default);
  border-radius: var(--radius-md);
  font-size: var(--text-sm);
  transition: border-color var(--transition-fast);
}

.search-input:focus {
  outline: none;
  border-color: var(--border-focus);
  border-width: var(--border-width-thick);
}

.search-icon {
  position: absolute;
  inset-inline-end: var(--space-sm);
  top: 50%;
  transform: translateY(-50%);
  color: var(--text-tertiary);
}

.header-actions {
  display: flex;
  align-items: center;
  gap: var(--space-md);
}

.notification-btn {
  position: relative;
}

.notification-btn .badge {
  position: absolute;
  top: -4px;
  inset-inline-end: -4px;
  background: var(--status-error);
  color: white;
  font-size: var(--text-xs);
  padding: 0.125rem var(--space-xs);
  border-radius: var(--radius-full);
  min-width: 18px;
  height: 18px;
  display: flex;
  align-items: center;
  justify-content: center;
}

@media (max-width: 768px) {
  .header-search {
    display: none;
  }
  
  /* عرض أيقونة البحث بدلاً من input */
  .search-icon-mobile {
    display: block;
  }
}
```

#### 9. البطاقات (Card Component)

**الخصائص:**
- Background: `var(--bg-surface)`
- Border: `1px solid var(--border-default)`
- Border-radius: `var(--radius-md)`
- Padding: `var(--space-lg)` (compact)
- Shadow: `var(--shadow-subtle)` (resting), `var(--shadow-medium)` (hover)

**الأنماط:**
```css
.card {
  background: var(--bg-surface);
  border: 1px solid var(--border-default);
  border-radius: var(--radius-md);
  padding: var(--space-lg);
  box-shadow: var(--shadow-subtle);
  transition: box-shadow var(--transition-base);
}

.card:hover {
  box-shadow: var(--shadow-medium);
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: var(--space-md); /* تخفيض 25% */
}

.card-title {
  font-size: var(--text-lg);
  font-weight: var(--font-semibold);
  color: var(--text-primary);
  margin: 0;
}

.card-meta {
  font-size: var(--text-sm);
  color: var(--text-secondary);
  margin-top: var(--space-xs);
}

.card-body {
  margin-bottom: var(--space-md);
}

.card-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: var(--space-md);
  border-top: 1px solid var(--border-default);
}
```

#### 10. الأزرار (Button Component)

**أنواع الأزرار:**

```css
/* Primary Button */
.btn-primary {
  background: var(--color-primary);
  color: var(--text-inverse);
  border: none;
  padding: var(--space-sm) var(--space-lg);
  border-radius: var(--radius-md);
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  cursor: pointer;
  transition: background-color var(--transition-base);
  display: inline-flex;
  align-items: center;
  gap: var(--space-sm);
}

.btn-primary:hover {
  background: var(--color-primary-dark);
}

.btn-primary:focus {
  outline: 2px solid var(--color-primary);
  outline-offset: 2px;
}

/* Secondary Button */
.btn-secondary {
  background: transparent;
  color: var(--color-primary);
  border: 1px solid var(--color-primary);
  padding: var(--space-sm) var(--space-lg);
  border-radius: var(--radius-md);
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  cursor: pointer;
  transition: all var(--transition-base);
}

.btn-secondary:hover {
  background: var(--color-primary-bg);
}

/* Danger Button */
.btn-danger {
  background: var(--status-error);
  color: var(--text-inverse);
  border: none;
  padding: var(--space-sm) var(--space-lg);
  border-radius: var(--radius-md);
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  cursor: pointer;
  transition: background-color var(--transition-base);
}

.btn-danger:hover {
  background: #C2410C; /* darker orange */
}

/* Small Button */
.btn-sm {
  padding: 0.375rem var(--space-md);
  font-size: var(--text-xs);
}

/* Large Button */
.btn-lg {
  padding: var(--space-md) var(--space-xl);
  font-size: var(--text-base);
}

/* Disabled State */
.btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
```

#### 11. النماذج (Form Components)

**Input Fields:**
```css
.form-group {
  margin-bottom: var(--space-lg);
}

.form-label {
  display: block;
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  color: var(--text-secondary);
  margin-bottom: var(--space-xs);
}

.form-input,
.form-textarea,
.form-select {
  width: 100%;
  padding: var(--space-sm);
  border: 1px solid var(--border-default);
  border-radius: var(--radius-md);
  font-size: var(--text-base);
  color: var(--text-primary);
  transition: border-color var(--transition-fast);
}

.form-input:focus,
.form-textarea:focus,
.form-select:focus {
  outline: none;
  border-color: var(--border-focus);
  border-width: var(--border-width-thick);
}

.form-input.error,
.form-textarea.error,
.form-select.error {
  border-color: var(--border-error);
}

.form-error {
  display: block;
  margin-top: var(--space-xs);
  font-size: var(--text-sm);
  color: var(--status-error);
}

.form-textarea {
  min-height: 100px;
  resize: vertical;
}

/* Checkbox & Radio */
.form-checkbox,
.form-radio {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
  cursor: pointer;
}

.form-checkbox input[type="checkbox"],
.form-radio input[type="radio"] {
  width: 18px;
  height: 18px;
  cursor: pointer;
  accent-color: var(--color-primary);
}
```

#### 12. الجداول (Table Component)

**الأنماط:**
```css
.table-container {
  overflow-x: auto;
  border: 1px solid var(--border-default);
  border-radius: var(--radius-md);
}

.table {
  width: 100%;
  border-collapse: collapse;
  font-size: var(--text-sm);
}

.table thead {
  background: var(--bg-surface-alt);
}

.table th {
  padding: var(--space-sm) var(--space-md);
  text-align: start;
  font-weight: var(--font-semibold);
  color: var(--text-primary);
  border-bottom: 2px solid var(--border-default);
}

.table td {
  padding: var(--space-sm) var(--space-md);
  border-bottom: 1px solid var(--border-default);
  color: var(--text-primary);
}

.table tbody tr:nth-child(even) {
  background: var(--bg-surface-alt);
}

.table tbody tr:hover {
  background: var(--bg-hover);
}

/* Numerical columns - tabular nums for alignment */
.table td.number,
.table th.number {
  font-variant-numeric: tabular-nums;
  text-align: end;
}

@media (max-width: 768px) {
  .table th:not(.essential),
  .table td:not(.essential) {
    display: none;
  }
  
  /* First column sticky on mobile */
  .table th:first-child,
  .table td:first-child {
    position: sticky;
    inset-inline-start: 0;
    background: inherit;
  }
}
```

#### 13. الشارات (Badge Component)

**أنواع الشارات:**
```css
.badge {
  display: inline-flex;
  align-items: center;
  padding: 0.125rem var(--space-sm);
  font-size: var(--text-xs);
  font-weight: var(--font-medium);
  border-radius: var(--radius-sm);
  line-height: 1;
}

/* Status Badges */
.badge-active {
  background: rgba(5, 150, 105, 0.1);
  color: var(--status-active);
  border: 1px solid var(--status-active);
}

.badge-paused {
  background: rgba(245, 158, 11, 0.1);
  color: var(--status-paused);
  border: 1px solid var(--status-paused);
}

.badge-error {
  background: rgba(234, 88, 12, 0.1);
  color: var(--status-error);
  border: 1px solid var(--status-error);
}

.badge-inactive {
  background: rgba(100, 116, 139, 0.1);
  color: var(--status-inactive);
  border: 1px solid var(--status-inactive);
}

.badge-new {
  background: var(--color-primary-bg);
  color: var(--color-primary);
  border: 1px solid var(--color-primary-light);
}

/* Priority Badges */
.badge-priority-high {
  background: rgba(234, 88, 12, 0.1);
  color: var(--priority-high);
  border: 1px solid var(--priority-high);
}

.badge-priority-medium {
  background: rgba(245, 158, 11, 0.1);
  color: var(--priority-medium);
  border: 1px solid var(--priority-medium);
}

.badge-priority-low {
  background: rgba(100, 116, 139, 0.1);
  color: var(--priority-low);
  border: 1px solid var(--priority-low);
}

/* Simulated Data Badge */
.badge-simulated {
  background: var(--simulated-bg);
  color: var(--simulated-text);
  border: 1px solid var(--simulated-border);
}

/* Count Badges (circular) */
.badge-count {
  min-width: 20px;
  height: 20px;
  padding: 0 var(--space-xs);
  border-radius: var(--radius-full);
  background: var(--status-error);
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
}
```

#### 14. بطاقات الإحصائيات (KPI Cards)

**الأنماط:**
```css
.kpi-card {
  background: var(--bg-surface);
  border: 1px solid var(--border-default);
  border-top: 3px solid var(--color-primary);
  border-radius: var(--radius-md);
  padding: var(--space-lg);
  box-shadow: var(--shadow-subtle);
}

.kpi-card.alert {
  border-top-color: var(--status-error);
}

.kpi-card.success {
  border-top-color: var(--status-active);
}

.kpi-label {
  font-size: var(--text-sm);
  color: var(--text-secondary);
  margin-bottom: var(--space-xs);
}

.kpi-value {
  font-size: var(--text-3xl);
  font-weight: var(--font-bold);
  color: var(--text-primary);
  line-height: 1.2;
  margin-bottom: var(--space-xs);
}

.kpi-trend {
  display: flex;
  align-items: center;
  gap: var(--space-xs);
  font-size: var(--text-sm);
}

.kpi-trend.up {
  color: var(--status-active);
}

.kpi-trend.down {
  color: var(--status-error);
}

.kpi-trend.flat {
  color: var(--status-inactive);
}
```

#### 15. أشرطة التقدم (Progress Bar)

**الأنماط:**
```css
.progress-container {
  display: flex;
  align-items: center;
  gap: var(--space-md);
}

.progress-bar {
  flex: 1;
  height: 6px;
  background: var(--bg-surface-alt);
  border-radius: var(--radius-sm);
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  transition: width var(--transition-slower);
  border-radius: var(--radius-sm);
}

.progress-fill.low {
  background: var(--status-inactive);
  width: 0%; /* will be set via inline style */
}

.progress-fill.medium {
  background: var(--color-secondary);
}

.progress-fill.high {
  background: var(--color-primary);
}

.progress-label {
  font-size: var(--text-sm);
  color: var(--text-secondary);
  white-space: nowrap;
}

.progress-count {
  font-size: var(--text-xs);
  color: var(--text-tertiary);
}
```

#### 16. خريطة الطلب-العرض (Demand-Supply Map)

**الأنماط:**
```css
.dsm-table {
  width: 100%;
  border-collapse: collapse;
  font-size: var(--text-sm);
}

.dsm-cell {
  padding: var(--space-sm);
  text-align: center;
  border: 1px solid var(--border-default);
  font-variant-numeric: tabular-nums;
  transition: all var(--transition-base);
}

.dsm-cell.zero {
  background: var(--simulated-bg);
  color: var(--simulated-text);
  font-weight: var(--font-bold);
}

.dsm-cell.has-data {
  background: var(--color-primary-bg);
  color: var(--color-primary);
  cursor: pointer;
}

.dsm-cell.has-data:hover {
  background: rgba(124, 58, 237, 0.2);
}

.dsm-header {
  background: var(--bg-surface-alt);
  font-weight: var(--font-semibold);
}

@media (max-width: 768px) {
  .dsm-table-container {
    overflow-x: auto;
  }
  
  .dsm-cell:first-child {
    position: sticky;
    inset-inline-start: 0;
    background: var(--bg-surface);
    z-index: 1;
  }
}
```

---

## نماذج البيانات (Data Models)

### نموذج الحالة (State Model)

نظام إدارة الحالة الحالي يستخدم localStorage. البنية التالية يجب أن تبقى كما هي:

```typescript
interface AppState {
  currentPage: string;
  language: 'ar' | 'fr' | 'en';
  demoMode: boolean;
  sidebarCollapsed: boolean;  // جديد - لحفظ حالة الشريط الجانبي
  
  // Data entities (unchanged)
  items: Item[];
  needs: Need[];
  sources: Source[];
  alerts: Alert[];
}

interface Item {
  id: string;
  code: string;
  description: string;
  category: string;
  status: 'active' | 'paused' | 'archived';
  createdDate: string;
  tags: string[];
}

interface Need {
  id: string;
  itemId: string;
  priority: 'high' | 'medium' | 'low';
  quantity: number;
  dueDate: string;
  status: 'pending' | 'in-progress' | 'fulfilled';
  notes: string;
}

interface Source {
  id: string;
  name: string;
  reliability: number; // 0-100
  coverage: number; // 0-100
  itemsCovered: string[]; // item IDs
  lastUpdate: string;
}

interface Alert {
  id: string;
  type: 'gap' | 'low-coverage' | 'unreliable-source';
  severity: 'high' | 'medium' | 'low';
  message: string;
  relatedItemId?: string;
  timestamp: string;
  read: boolean;
}
```

### CSS Variables Model

جميع متغيرات CSS يجب أن تكون معرفة في `:root`:

```css
:root {
  /* Colors - Primary */
  --color-primary: #7C3AED;
  --color-primary-dark: #6D28D9;
  --color-primary-light: #A78BFA;
  --color-primary-bg: rgba(124, 58, 237, 0.1);
  
  /* ... all other variables as defined above ... */
}
```

---

## معالجة الأخطاء (Error Handling)

### استراتيجية معالجة الأخطاء

نظراً لطبيعة المشروع (تحديث UI بحت)، معالجة الأخطاء تركز على:

#### 1. CSS Fallbacks

**الخطوط:**
```css
font-family: 'IBM Plex Sans Arabic', -apple-system, BlinkMacSystemFont, 
             'Segoe UI', system-ui, sans-serif;
```

إذا فشل تحميل الخط الأساسي، النظام سيستخدم خطوط النظام الافتراضية.

#### 2. Browser Compatibility

**CSS Variables:**
```css
/* Fallback for browsers that don't support CSS variables */
.button {
  background: #7C3AED; /* fallback */
  background: var(--color-primary);
}
```

#### 3. Missing localStorage

```javascript
// في app.js - التحقق من توفر localStorage
function saveState(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.warn('localStorage not available:', e);
    // fallback to memory storage
    window.__appState = window.__appState || {};
    window.__appState[key] = value;
  }
}

function loadState(key, defaultValue) {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch (e) {
    console.warn('localStorage read failed:', e);
    return window.__appState?.[key] || defaultValue;
  }
}
```

#### 4. Responsive Design Fallbacks

```css
/* Fallback for browsers without CSS Grid */
.card-grid {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-lg);
}

@supports (display: grid) {
  .card-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: var(--space-lg);
  }
}
```

#### 5. RTL Support Errors

استخدام logical properties لتجنب مشاكل RTL:

```css
/* بدلاً من left/right */
padding-inline-start: var(--space-lg);
padding-inline-end: var(--space-lg);
margin-inline-start: auto;

/* بدلاً من margin-left */
border-inline-start: 2px solid var(--color-primary);
```

#### 6. User Feedback for Errors

**Form Validation:**
```css
.form-input.error {
  border-color: var(--border-error);
}

.form-error {
  color: var(--status-error);
  font-size: var(--text-sm);
}
```

**Loading States:**
```css
.loading {
  opacity: 0.6;
  pointer-events: none;
  position: relative;
}

.loading::after {
  content: '';
  position: absolute;
  inset: 0;
  background: rgba(255, 255, 255, 0.5);
}
```

---

## استراتيجية الاختبار (Testing Strategy)

نظراً لطبيعة هذا المشروع (تحديث UI/CSS بحت بدون منطق برمجي معقد)، **Property-Based Testing غير مناسب**. سنستخدم استراتيجية اختبار بديلة:

### 1. Visual Regression Testing

استخدام أدوات مثل Percy, Chromatic, أو BackstopJS لالتقاط screenshots ومقارنتها:

**الصفحات المطلوب اختبارها:**
- Dashboard (جميع KPI cards)
- Items List (grid view)
- Item Detail (card details)
- Demand-Supply Map
- Forms (Add/Edit screens)
- Tables (all data tables)
- Mobile views (< 768px)

**الحالات المطلوب اختبارها:**
- Default state
- Hover states
- Focus states
- Error states
- Loading states
- Empty states
- RTL mode (Arabic)
- LTR modes (French, English)

### 2. Manual Testing Checklist

**نظام الألوان:**
- [ ] جميع الألوان من Academic Theme مطبقة بشكل صحيح
- [ ] لا توجد ألوان من Legacy Theme (teal/navy) في المحتوى الرئيسي
- [ ] الشريط الجانبي يحافظ على خلفيته الداكنة
- [ ] الحالات (active, paused, error) لها ألوان صحيحة ومتسقة
- [ ] الأولويات (high, medium, low) لها ألوان صحيحة

**نظام الطباعة:**
- [ ] الخط 'IBM Plex Sans Arabic' يتم تحميله وتطبيقه
- [ ] أحجام العناوين واضحة ومتسلسلة
- [ ] النص الأساسي line-height مريح للقراءة (1.6-1.7)
- [ ] الأرقام في الجداول محاذاة بشكل صحيح (tabular-nums)
- [ ] النصوص العربية تظهر بشكل صحيح (RTL)

**نظام المسافات:**
- [ ] padding الكروت مخفض إلى 1rem
- [ ] padding الأزرار مخفض إلى 0.5rem 1rem
- [ ] padding المدخلات مخفض إلى 0.5rem
- [ ] padding خلايا الجداول مخفض إلى 0.5rem 0.75rem
- [ ] الواجهة تعرض محتوى أكثر بـ 30-40% في نفس المساحة

**المكونات:**
- [ ] الكروت لها ظل خفيف، وظل أقوى عند hover
- [ ] الأزرار تتفاعل بشكل صحيح (hover, focus, disabled)
- [ ] المدخلات تظهر border صحيح عند focus وerror
- [ ] الجداول لها alternating row backgrounds
- [ ] الشارات بحجم صحيح وألوان صحيحة
- [ ] أشرطة التقدم تعرض اللون الصحيح حسب النسبة

**التصميم المتجاوب:**
- [ ] الشريط الجانبي يتحول إلى hamburger على mobile (< 768px)
- [ ] الكروت تتحول إلى عمود واحد على mobile
- [ ] الكروت تتحول إلى عمودين على tablet (768-1024px)
- [ ] الكروت تتحول إلى ثلاثة أعمدة على desktop (> 1024px)
- [ ] الجداول قابلة للتمرير أفقياً على mobile
- [ ] جميع العناصر التفاعلية 44x44px على الأقل على mobile

**الوظائف:**
- [ ] التنقل يعمل بشكل صحيح
- [ ] البحث يعمل بشكل صحيح
- [ ] التبديل بين اللغات يعمل
- [ ] Demo mode يعمل بشكل صحيح
- [ ] جميع النماذج (Add/Edit) تعمل
- [ ] State management (localStorage) يعمل
- [ ] الشريط الجانبي collapse/expand يعمل ويحفظ الحالة

### 3. Browser Compatibility Testing

**المتصفحات المطلوب اختبارها:**
- [ ] Chrome (latest)
- [ ] Firefox (latest)
- [ ] Safari (latest)
- [ ] Edge (latest)

**الميزات المطلوب التحقق منها:**
- [ ] CSS Variables
- [ ] CSS Grid
- [ ] Flexbox
- [ ] Transitions
- [ ] Focus states
- [ ] Logical properties (RTL support)

### 4. Accessibility Testing

**اختبارات الوصول:**
- [ ] جميع العناصر التفاعلية keyboard accessible (Tab navigation)
- [ ] Focus states واضحة ومرئية
- [ ] Contrast ratios مناسبة (WCAG AA)
- [ ] Form labels مرتبطة بشكل صحيح
- [ ] Error messages واضحة وقابلة للقراءة
- [ ] prefers-reduced-motion يعمل بشكل صحيح

### 5. Performance Testing

**القياسات:**
- [ ] CSS file size معقول (< 100KB compressed)
- [ ] تحميل الخطوط لا يسبب FOUT (Flash of Unstyled Text)
- [ ] Transitions سلسة (60fps)
- [ ] لا توجد layout shifts عند التحميل
- [ ] الصور والأيقونات محسنة

### 6. Unit Tests (Optional)

للوظائف JavaScript البسيطة:

```javascript
// Test sidebar toggle
function testSidebarToggle() {
  const sidebar = document.getElementById('sidebar');
  const toggleBtn = document.getElementById('hamburgerBtn');
  
  // Initial state
  assert(!sidebar.classList.contains('open'), 'Sidebar should be closed initially on mobile');
  
  // Click toggle
  toggleBtn.click();
  assert(sidebar.classList.contains('open'), 'Sidebar should open on click');
  
  // Click again
  toggleBtn.click();
  assert(!sidebar.classList.contains('open'), 'Sidebar should close on second click');
}

// Test state persistence
function testStatePersistence() {
  // Set collapsed state
  localStorage.setItem('sidebarCollapsed', 'true');
  
  // Reload page (simulate)
  initializeSidebar();
  
  const sidebar = document.getElementById('sidebar');
  assert(sidebar.classList.contains('collapsed'), 'Sidebar state should persist');
}

// Test language switching
function testLanguageSwitching() {
  const initialLang = document.documentElement.getAttribute('lang');
  
  switchLanguage('fr');
  assert(document.documentElement.getAttribute('lang') === 'fr', 'Language should change to French');
  
  switchLanguage('ar');
  assert(document.documentElement.getAttribute('lang') === 'ar', 'Language should change to Arabic');
  assert(document.documentElement.getAttribute('dir') === 'rtl', 'Direction should be RTL for Arabic');
}
```

### استراتيجية التنفيذ

**مراحل الاختبار:**

1. **Phase 1: Development Testing**
   - Manual testing في المتصفح أثناء التطوير
   - تحقق بصري من كل مكون بعد تطبيق الأنماط

2. **Phase 2: Cross-Browser Testing**
   - اختبار على جميع المتصفحات المدعومة
   - اختبار على أحجام شاشات مختلفة

3. **Phase 3: Regression Testing**
   - Visual regression screenshots قبل وبعد التحديث
   - التأكد من أن جميع الوظائف الحالية لا تزال تعمل

4. **Phase 4: User Acceptance Testing**
   - عرض التصميم الجديد على المستخدمين
   - جمع الملاحظات والتعديل حسب الحاجة

---

## الخلاصة

هذا التصميم يقدم نظام UI شامل لمنصة MIRṢĀD بنمط أكاديمي احترافي، يشمل:

### النظم الأساسية المعرفة:
1. **نظام الألوان**: 40+ CSS variable للألوان
2. **نظام الطباعة**: 7 أحجام خطوط + 4 أوزان
3. **نظام المسافات**: 8 مستويات مسافات مختصرة
4. **نظام الظلال**: 3 مستويات ظلال خفيفة
5. **نظام الانتقالات**: 4 مدد انتقالات

### المكونات المصممة:
1. Sidebar (collapsed/expanded states)
2. Header (responsive search)
3. Cards (hover effects)
4. Buttons (3 variants)
5. Forms (all input types)
6. Tables (responsive, alternating rows)
7. Badges (status, priority, count)
8. KPI Cards (trend indicators)
9. Progress Bars (color-coded)
10. Demand-Supply Map (interactive cells)

### الميزات:
- ✅ تصميم متجاوب كامل (mobile, tablet, desktop)
- ✅ دعم كامل للغة العربية (RTL)
- ✅ Compact UI (كثافة معلومات +30-40%)
- ✅ حفظ جميع الوظائف الحالية
- ✅ Accessibility compliant
- ✅ Performance optimized

### التنفيذ:
الخطوة التالية هي إنشاء ملف `styles.css` الكامل بجميع هذه التعريفات والأنماط، مع تعديلات بسيطة على `app.js` لإضافة وظيفة toggle للشريط الجانبي وحفظ حالته.
