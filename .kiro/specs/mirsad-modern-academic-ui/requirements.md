# وثيقة المتطلبات — MIRṢĀD Modern Academic UI

## مقدمة

تهدف هذه الوثيقة إلى تحديد متطلبات تحسينات الواجهة لمنصة MIRṢĀD بتصميم أكاديمي احترافي حديث. التحسينات تشمل لوحة ألوان جديدة كلياً بنمط أكاديمي، واجهة أكثر اختصاراً مع كثافة معلومات أعلى، وتصميم احترافي يناسب بيئة أكاديمية/بحثية راقية، مع الحفاظ على جميع الوظائف الحالية للمنصة.

## المصطلحات (Glossary)

- **UI_System**: نظام الواجهة الأمامية لمنصة MIRṢĀD
- **Color_Palette**: لوحة الألوان الكاملة المُعرَّفة في CSS variables
- **CSS_Variable**: متغير CSS مُعرَّف في `:root` selector
- **Component**: أي عنصر UI قابل لإعادة الاستخدام (button, card, badge, table)
- **Sidebar**: الشريط الجانبي للتنقل
- **Header**: الشريط العلوي للتطبيق
- **Compact_UI**: واجهة مختصرة ذات padding/margin أقل بنسبة 30-40%
- **Information_Density**: نسبة المعلومات المعروضة إلى المساحة المستخدمة
- **Typography_System**: نظام الخطوط والأحجام والأوزان
- **Spacing_System**: نظام المسافات (padding, margin, gap)
- **Academic_Theme**: نمط التصميم الأكاديمي الاحترافي الجديد
- **Legacy_Theme**: النمط الحالي (teal/navy)
- **Responsive_Design**: تصميم متجاوب يعمل على أحجام شاشات مختلفة
- **RTL_Support**: دعم اللغات من اليمين إلى اليسار
- **State_Management**: نظام إدارة الحالة الحالي (localStorage)
- **SPA_Routing**: نظام التوجيه الحالي للتطبيق
- **User**: المستخدم النهائي للمنصة
- **Device**: الجهاز المستخدم (desktop, tablet, mobile)

---

## المتطلبات

### المتطلب 1: نظام الألوان الأكاديمي الجديد

**قصة المستخدم:** بصفتي مستخدماً أكاديمياً، أريد واجهة بألوان هادئة واحترافية بعيداً عن الألوان الحالية، حتى تعكس الواجهة طبيعة العمل الأكاديمي الجاد.

#### معايير القبول

1. THE UI_System SHALL define a complete Academic_Theme Color_Palette using CSS_Variables in a `:root` selector
2. THE Color_Palette SHALL include primary colors from scholarly purple (#7C3AED range) and warm gold (#F59E0B range)
3. THE Color_Palette SHALL include secondary colors from warm light grey, cream, and ivory tones
4. THE Color_Palette SHALL include accent colors: burnt orange (#EA580C), dark emerald (#059669), deep navy blue (#1E3A8A)
5. THE Color_Palette SHALL NOT include any teal (#2A7F6F) or navy (#1A3A5C) colors from Legacy_Theme in main content areas
6. THE Color_Palette SHALL define a graduated color system for status states (active, paused, error) and priorities (high, medium, low)
7. THE Color_Palette SHALL define at least 15 CSS_Variables covering background, surface, border, text, accent, status, and priority colors
8. WHEN a User views any page, THE UI_System SHALL apply Academic_Theme colors exclusively to all Components except Sidebar

### المتطلب 2: الشريط الجانبي المُحسَّن

**قصة المستخدم:** بصفتي مستخدماً، أريد شريطاً جانبياً أكثر إحكاماً وأناقة، حتى أحصل على مساحة أكبر لعرض المحتوى الرئيسي.

#### معايير القبول

1. THE Sidebar SHALL maintain its dark background (#0D1B2A or similar dark tone) as an intentional design contrast
2. THE Sidebar SHALL reduce vertical padding between navigation items by 30% compared to current design
3. THE Sidebar SHALL use refined typography with font-size reduced by 1-2px and line-height optimized for compactness
4. WHEN a navigation item is active, THE Sidebar SHALL display a subtle left border (2px) in scholarly purple and a tinted background
5. THE Sidebar SHALL display badge counts (alerts, pending items) in compact circular badges (max-width: 24px)
6. THE Sidebar SHALL collapse to hamburger menu on devices with screen width < 768px
7. THE Sidebar SHALL save its collapsed/expanded state in State_Management

### المتطلب 3: الشريط العلوي المُحسَّن

**قصة المستخدم:** بصفتي مستخدماً، أريد شريطاً علوياً أنيقاً ومختصراً، حتى يكون أقل تشتيتاً ويوفر مساحة أكبر للمحتوى.

#### معايير القبول

1. THE Header SHALL reduce its height by 20-30% compared to current design while maintaining usability
2. THE Header SHALL use Academic_Theme colors (warm grey or cream background)
3. THE Header SHALL display: hamburger menu button (mobile), logo/title, global search input, language switcher, notifications icon with badge, user avatar
4. THE Header SHALL apply Compact_UI spacing (padding: 0.75rem instead of 1.25rem)
5. THE Header SHALL use refined typography with smaller font sizes for secondary elements
6. WHEN screen width < 768px, THE Header SHALL hide global search input and show a search icon button instead

### المتطلب 4: نظام الطباعة المُحسَّن

**قصة المستخدم:** بصفتي مستخدماً، أريد نظام طباعة أنيق وواضح، حتى يسهل قراءة المحتوى وفهم التسلسل الهرمي للمعلومات.

#### معايير القبول

1. THE Typography_System SHALL use 'IBM Plex Sans Arabic' as primary font with appropriate fallbacks
2. THE Typography_System SHALL define at least 7 text size CSS_Variables (xs: 0.75rem, sm: 0.875rem, base: 1rem, lg: 1.125rem, xl: 1.25rem, 2xl: 1.5rem, 3xl: 1.875rem)
3. THE Typography_System SHALL define at least 3 font-weight values (regular: 400, medium: 500, semibold: 600)
4. THE Typography_System SHALL use clear contrast in heading sizes: h1 (1.875rem), h2 (1.5rem), h3 (1.25rem), h4 (1.125rem)
5. THE Typography_System SHALL set body line-height to 1.6-1.7 for readability
6. THE Typography_System SHALL maintain RTL_Support for Arabic text rendering
7. WHEN displaying data-heavy content (tables, lists), THE Typography_System SHALL use tabular-nums font-variant-numeric for numerical alignment

### المتطلب 5: نظام المسافات المختصر

**قصة المستخدم:** بصفتي مستخدماً، أريد واجهة أكثر اختصاراً مع مساحات أصغر، حتى أتمكن من رؤية معلومات أكثر في نفس المساحة.

#### معايير القبول

1. THE Spacing_System SHALL define a scale of CSS_Variables for spacing (xs: 0.25rem, sm: 0.5rem, md: 0.75rem, lg: 1rem, xl: 1.25rem, 2xl: 1.5rem)
2. THE Spacing_System SHALL reduce default card padding from 1.5rem to 1rem
3. THE Spacing_System SHALL reduce default gap between cards from 1.5rem to 1rem
4. THE Spacing_System SHALL reduce form input padding from 0.75rem to 0.5rem
5. THE Spacing_System SHALL reduce button padding from 0.75rem 1.5rem to 0.5rem 1rem
6. WHEN applying Compact_UI, THE UI_System SHALL increase Information_Density by displaying 30-40% more content in the same viewport area compared to Legacy_Theme
7. THE Spacing_System SHALL maintain minimum touch target size of 44x44px for interactive elements on mobile devices

### المتطلب 6: بطاقات البيانات المُحسَّنة

**قصة المستخدم:** بصفتي مستخدماً، أريد بطاقات بيانات أنيقة ومسطحة، حتى تبدو احترافية وتركز على المحتوى.

#### معايير القبول

1. THE UI_System SHALL redesign all data cards (item cards, need cards, source cards, alert cards) with flat design and refined borders
2. THE Component data-card SHALL use background color from Academic_Theme (--bg-surface: #FFFFFF)
3. THE Component data-card SHALL use subtle border (1px solid --border)
4. THE Component data-card SHALL use minimal shadow (box-shadow: 0 1px 3px rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.04))
5. WHEN User hovers over a data-card, THE Component SHALL display a slightly stronger shadow (box-shadow: 0 4px 12px rgba(0,0,0,0.1))
6. THE Component data-card SHALL apply Compact_UI padding (1rem instead of 1.25rem)
7. THE Component data-card SHALL increase Information_Density by reducing vertical spacing between internal elements by 25%

### المتطلب 7: الأزرار والعناصر التفاعلية المُحسَّنة

**قصة المستخدم:** بصفتي مستخدماً، أريد أزراراً وعناصر تفاعلية أنيقة ومتسقة، حتى تكون الواجهة متناسقة واحترافية.

#### معايير القبول

1. THE UI_System SHALL redesign all buttons with refined styling: reduced padding, subtle border-radius (4-6px), elegant colors from Academic_Theme
2. THE Component button-primary SHALL use scholarly purple background (#7C3AED) with white text
3. THE Component button-secondary SHALL use warm grey border with scholarly purple text
4. THE Component button-danger SHALL use burnt orange (#EA580C) background with white text
5. WHEN User hovers over a button, THE Component SHALL display a darkened version of its color (10-15% darker)
6. THE Component button SHALL apply Compact_UI padding (0.5rem 1rem)
7. THE UI_System SHALL apply consistent focus states for all interactive elements using scholarly purple outline (2px solid)

### المتطلب 8: النماذج والمدخلات المُحسَّنة

**قصة المستخدم:** بصفتي مستخدماً، أريد نماذج مدخلات واضحة ومختصرة، حتى تكون عملية إدخال البيانات سلسة وفعالة.

#### معايير القبول

1. THE UI_System SHALL redesign all form inputs (text, textarea, select, checkbox, radio) with Academic_Theme colors
2. THE Component input SHALL use border color from Academic_Theme (--border: #DDE3ED)
3. THE Component input SHALL apply Compact_UI padding (0.5rem)
4. WHEN input is focused, THE Component SHALL display scholarly purple border (2px solid #7C3AED)
5. WHEN input contains error, THE Component SHALL display burnt orange border (2px solid #EA580C) and error message in same color
6. THE Component label SHALL use refined typography (font-size: 0.875rem, font-weight: 500, color: --text-secondary)
7. THE UI_System SHALL maintain consistent form field spacing (gap: 1rem between fields)

### المتطلب 9: الجداول المُحسَّنة

**قصة المستخدم:** بصفتي مستخدماً، أريد جداول مختصرة وواضحة، حتى أتمكن من استعراض كميات كبيرة من البيانات بكفاءة.

#### معايير القبول

1. THE UI_System SHALL redesign all tables with refined styling: reduced cell padding, subtle row borders, alternating row backgrounds
2. THE Component table SHALL use Academic_Theme colors for headers, borders, and backgrounds
3. THE Component table-header SHALL use slightly darker background (--bg-surface-alt: #F8FAFC) with semibold text
4. THE Component table-cell SHALL apply Compact_UI padding (0.5rem 0.75rem instead of 0.75rem 1rem)
5. THE Component table-row SHALL display alternating background colors for readability (white / --bg-surface-alt)
6. WHEN User hovers over a table-row, THE Component SHALL display a subtle tinted background
7. THE Component table SHALL use tabular-nums font-variant-numeric for numerical columns

### المتطلب 10: الشارات والمؤشرات المُحسَّنة

**قصة المستخدم:** بصفتي مستخدماً، أريد شارات ومؤشرات أنيقة ومختصرة، حتى تكون واضحة دون أن تشتت الانتباه.

#### معايير القبول

1. THE UI_System SHALL redesign all badges (status, priority, synthetic-data, counts) with refined styling
2. THE Component badge SHALL apply Compact_UI sizing (font-size: 0.75rem, padding: 0.125rem 0.5rem)
3. THE Component badge-status SHALL use Academic_Theme colors: active (dark emerald #059669), paused (warm gold #F59E0B), error (burnt orange #EA580C)
4. THE Component badge-priority SHALL use Academic_Theme colors: high (burnt orange), medium (warm gold), low (grey #64748B)
5. THE Component badge-count (notifications, pending items) SHALL display as compact circular badges (min-width: 20px, height: 20px, centered text)
6. THE Component simulated-badge SHALL use warm amber background (#FEF3C7) with dark text (#92400E) and amber border (#FDE68A)
7. THE Component badge SHALL use refined typography with font-weight: 500

### المتطلب 11: نظام الأيقونات المتسق

**قصة المستخدم:** بصفتي مستخدماً، أريد أيقونات متسقة وواضحة، حتى أفهم الوظائف بسرعة.

#### معايير القبول

1. THE UI_System SHALL use a consistent icon system (Unicode symbols or inline SVG) throughout the application
2. THE UI_System SHALL define icon sizes in CSS_Variables (sm: 1rem, md: 1.25rem, lg: 1.5rem)
3. THE Component icon SHALL use Academic_Theme colors: default (--text-secondary), active (scholarly purple), danger (burnt orange)
4. WHEN icon is used in a button, THE Component SHALL align icon with text using flexbox (gap: 0.5rem)
5. THE UI_System SHALL maintain consistent icon usage for common actions: search (🔍), notifications (🔔), user (👤), edit (✏️), delete (🗑️), download (↓), bookmark (🔖)
6. THE Component icon SHALL apply appropriate sizing relative to context (smaller in compact areas, larger in prominent areas)
7. THE UI_System SHALL ensure all icons maintain RTL_Support by flipping directional icons when language is Arabic

### المتطلب 12: التصميم المتجاوب المُحسَّن

**قصة المستخدم:** بصفتي مستخدماً، أريد واجهة تعمل بسلاسة على جميع الأجهزة، حتى أتمكن من استخدام المنصة من أي جهاز.

#### معايير القبول

1. THE UI_System SHALL implement Responsive_Design with breakpoints: mobile (<768px), tablet (768px-1024px), desktop (>1024px)
2. WHEN Device width < 768px, THE UI_System SHALL collapse Sidebar to hamburger menu
3. WHEN Device width < 768px, THE UI_System SHALL stack card grids into single column layout
4. WHEN Device width < 768px, THE UI_System SHALL hide non-essential columns in tables and provide horizontal scroll for remaining columns
5. WHEN Device width >= 768px AND < 1024px, THE UI_System SHALL display card grids in 2-column layout
6. WHEN Device width >= 1024px, THE UI_System SHALL display card grids in 3-column layout
7. THE UI_System SHALL ensure all interactive elements maintain minimum touch target size (44x44px) on mobile devices

### المتطلب 13: أشرطة التقدم والمؤشرات البصرية المُحسَّنة

**قصة المستخدم:** بصفتي مستخدماً، أريد مؤشرات تقدم وأشرطة بصرية أنيقة، حتى أفهم حالة البيانات بسرعة.

#### معايير القبول

1. THE UI_System SHALL redesign coverage progress bars with refined styling using Academic_Theme colors
2. THE Component progress-bar SHALL use minimal height (6px) with rounded corners (border-radius: 3px)
3. THE Component progress-bar-track SHALL use light background (--bg-surface-alt: #F8FAFC)
4. THE Component progress-bar-fill SHALL use color based on percentage: low (<40%: #64748B), medium (40-70%: #F59E0B), high (>70%: #7C3AED)
5. THE Component progress-bar SHALL animate fill width on initial render (transition: width 0.4s ease)
6. THE UI_System SHALL display percentage value next to progress bar in refined typography (font-size: 0.875rem, color: --text-secondary)
7. WHEN progress bar represents coverage, THE Component SHALL display item count in format "(X/Y items)" next to percentage

### المتطلب 14: خريطة الطلب-العرض المُحسَّنة

**قصة المستخدم:** بصفتي مستخدماً، أريد خريطة طلب-عرض واضحة ومختصرة، حتى أفهم التغطية بسرعة وأحدد الفجوات.

#### معايير القبول

1. THE UI_System SHALL redesign demand-supply map with refined grid styling and Academic_Theme colors
2. THE Component dsm-cell SHALL apply Compact_UI padding (0.5rem instead of 0.75rem)
3. WHEN dsm-cell count is zero, THE Component SHALL display warm amber background (#FEF3C7) with dark text (#92400E) and bold font-weight
4. WHEN dsm-cell count > 0, THE Component SHALL display light scholarly purple background (rgba(124, 58, 237, 0.1)) with purple text (#7C3AED)
5. WHEN User hovers over dsm-cell with count > 0, THE Component SHALL display darker background and show pointer cursor
6. THE Component dsm-cell SHALL use tabular-nums for numerical alignment
7. THE UI_System SHALL ensure table remains readable on mobile by allowing horizontal scroll with sticky first column

### المتطلب 15: بطاقات الإحصائيات (KPI Cards) المُحسَّنة

**قصة المستخدم:** بصفتي مستخدماً، أريد بطاقات إحصائيات واضحة وجذابة، حتى أفهم المقاييس الرئيسية بسرعة.

#### معايير القبول

1. THE UI_System SHALL redesign KPI cards with Academic_Theme styling: white background, subtle border, colored top accent border (3px solid)
2. THE Component kpi-card SHALL use scholarly purple top border by default (#7C3AED)
3. WHEN kpi-card represents alerts, THE Component SHALL use burnt orange top border (#EA580C)
4. THE Component kpi-value SHALL use large refined typography (font-size: 1.875rem, font-weight: 700, line-height: 1.2)
5. THE Component kpi-label SHALL use secondary text color and smaller font (font-size: 0.875rem, color: --text-secondary)
6. WHEN kpi-card includes trend indicator, THE Component SHALL display icon and percentage with appropriate color: up (dark emerald #059669), down (burnt orange #EA580C), flat (grey #64748B)
7. THE Component kpi-card SHALL apply Compact_UI padding (1rem)

### المتطلب 16: نظام الحالات المرئية المتسق

**قصة المستخدم:** بصفتي مستخدماً، أريد نظام ألوان متسقاً للحالات، حتى أفهم حالة أي عنصر بسرعة.

#### معايير القبول

1. THE UI_System SHALL define consistent CSS_Variables for all status states using Academic_Theme colors
2. THE UI_System SHALL use dark emerald (#059669) for "active" or "success" states
3. THE UI_System SHALL use warm gold (#F59E0B) for "paused" or "warning" states
4. THE UI_System SHALL use burnt orange (#EA580C) for "error" or "critical" states
5. THE UI_System SHALL use grey (#64748B) for "inactive" or "disabled" states
6. THE UI_System SHALL use scholarly purple (#7C3AED) for "new" or "in-progress" states
7. WHEN displaying status badge, indicator, or text, THE UI_System SHALL apply consistent color based on status value

### المتطلب 17: الظلال والعمق المُحسَّن

**قصة المستخدم:** بصفتي مستخدماً، أريد ظلالاً خفيفة وأنيقة، حتى تكون الواجهة راقية دون مبالغة.

#### معايير القبول

1. THE UI_System SHALL define a refined shadow system with minimal, elegant shadows
2. THE UI_System SHALL define at least 3 shadow levels in CSS_Variables: subtle, medium, strong
3. THE Component shadow-subtle SHALL use: 0 1px 3px rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.04)
4. THE Component shadow-medium SHALL use: 0 4px 12px rgba(0,0,0,0.1), 0 2px 4px rgba(0,0,0,0.06)
5. THE Component shadow-strong SHALL use: 0 10px 30px rgba(0,0,0,0.15), 0 4px 8px rgba(0,0,0,0.08)
6. THE UI_System SHALL apply shadow-subtle to resting state cards
7. WHEN User hovers over interactive cards, THE UI_System SHALL transition to shadow-medium (transition: box-shadow 0.2s ease)

### المتطلب 18: الانتقالات والحركة المُحسَّنة

**قصة المستخدم:** بصفتي مستخدماً، أريد انتقالات سلسة وحركة أنيقة، حتى تكون الواجهة حيوية دون أن تكون مشتتة.

#### معايير القبول

1. THE UI_System SHALL apply smooth transitions to interactive elements with duration 150-300ms
2. THE Component button SHALL transition background-color and box-shadow on hover (transition: all 0.2s ease)
3. THE Component input SHALL transition border-color on focus (transition: border-color 0.15s ease)
4. THE Component card SHALL transition box-shadow on hover (transition: box-shadow 0.2s ease)
5. THE Component sidebar SHALL transition width on expand/collapse (transition: width 0.3s ease)
6. THE Component progress-bar-fill SHALL animate width on initial render (transition: width 0.4s ease)
7. THE UI_System SHALL use `prefers-reduced-motion` media query to disable animations for users who prefer reduced motion

### المتطلب 19: الحفاظ على الوظائف الحالية

**قصة المستخدم:** بصفتي مستخدماً، أريد أن تبقى جميع الوظائف الحالية تعمل بنفس الطريقة، حتى لا أفقد أي ميزة بعد التحديث.

#### معايير القبول

1. THE UI_System SHALL preserve all existing functionality: navigation, search, filters, CRUD operations, demo mode
2. THE UI_System SHALL maintain State_Management using localStorage with same data structure
3. THE UI_System SHALL maintain SPA_Routing behavior without page reloads
4. THE UI_System SHALL maintain RTL_Support for Arabic language
5. THE UI_System SHALL maintain multi-language support (AR, FR, EN) with same language switcher behavior
6. THE UI_System SHALL maintain all event handlers and user interactions
7. WHEN User performs any action, THE UI_System SHALL produce same result as Legacy_Theme

### المتطلب 20: دليل النمط والتوثيق

**قصة المستخدم:** بصفتي مطور، أريد دليل نمط واضح للتصميم الجديد، حتى أتمكن من تطبيق النمط بشكل متسق في أي إضافات مستقبلية.

#### معايير القبول

1. THE UI_System SHALL include comprehensive CSS_Variables documentation in comments at top of styles.css
2. THE documentation SHALL list all color variables with hex values and usage descriptions
3. THE documentation SHALL list all typography variables with rem values and usage contexts
4. THE documentation SHALL list all spacing variables with rem values
5. THE documentation SHALL list all shadow variables with full CSS values
6. THE documentation SHALL include component usage examples in comments
7. THE documentation SHALL include breakpoint values and responsive design guidelines

---

## ملاحظات إضافية

- جميع التغييرات يجب أن تكون في ملف `styles.css` فقط مع الحد الأدنى من التعديلات على `app.js` إذا لزم الأمر
- لا توجد حاجة لأدوات build أو مكتبات خارجية
- التصميم يجب أن يكون elegant over flashy، sophisticated over trendy
- الأولوية للقراءة والوضوح على الجماليات المفرطة
- جميع البيانات التجريبية الحالية يجب أن تبقى دون تغيير
- الاختبار يجب أن يتم على المتصفحات الحديثة (Chrome, Firefox, Safari, Edge)
