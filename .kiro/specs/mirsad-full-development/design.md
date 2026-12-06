# وثيقة التصميم التقني — MIRṢĀD Full Development

## نظرة عامة (Overview)

منصة MIRṢĀD هي تطبيق ويب من صفحة واحدة (SPA) مبني بـ HTML/CSS/JavaScript خالص، يعمل كلياً في المتصفح دون أي Backend. يُطوّر هذا الإصدار البروتوتيب الحالي (`index.html + app.js + styles.css`) ليشمل:

- **هوية بصرية أكاديمية** (`academic-light`) تحلّ محل ثيم `dark-navy` في المحتوى الرئيسي
- **7 أقسام تنقلية و20 صفحة فرعية** مقابل 7 صفحات حالية
- **بنية localStorage موسّعة** تشمل 9 مجموعات بيانات مترابطة
- **15 مادة، 5 احتياجات، 6 مصادر، 5 تحليلات، 4 تنبيهات، 2 تقرير** كبيانات تجريبية مترابطة
- **الحفاظ على جميع الوظائف الحالية** مع رفعها للمعمارية الجديدة

---

## المعمارية (Architecture)

### نمط التطبيق

```
index.html          ← غلاف SPA الوحيد (لا تغيير جوهري)
app.js              ← مخزن الحالة + التوجيه + عرض الصفحات + البيانات التجريبية
styles.css          ← نظام بصري كامل (academic-light + sidebar-dark)
```

**عدم وجود:**
- Build tool أو Bundler
- Backend أو API
- مكتبات خارجية (لا React, Vue, Angular)
- طلبات شبكة (fetch/XHR) أثناء التشغيل

### تدفق البيانات

```
localStorage
     │
     ▼
loadState()  ──→  state (object in memory)
                     │
        ┌────────────┼────────────┐
        ▼            ▼            ▼
   renderShell()  renderPage()  event handlers
   (sidebar,       (content     (mutations →
    header)         area)        save() → localStorage)
```

### نمط التوجيه (SPA Routing)

التوجيه داخلي بالكامل — لا `window.location` تغيير، لا إعادة تحميل. المسارات مُعرَّفة كسلاسل نصية في `state.page` و `state.subPage`.

```javascript
// مثال
state.page    = 'needs'          // القسم الرئيسي
state.subPage = 'needs-list'    // الصفحة الفرعية
```

---

## المكونات والواجهات (Components and Interfaces)

### هيكل التنقل — 7 أقسام و20 صفحة فرعية

```
1. المساحة الرئيسية
   ├─ لوحة القيادة (overview)
   └─ دورة اليقظة (cycle)

2. إدارة الاحتياجات المعلوماتية
   ├─ الاحتياجات (needs-list)
   ├─ مجالات اليقظة (domains)
   └─ ملفات الاهتمام (profiles)

3. إدارة مصادر المعلومات
   ├─ المصادر (sources-list)
   ├─ التصنيف (sources-classification)
   └─ متابعة الحالة (sources-status)

4. الرصد والمعالجة
   ├─ المواد المرصودة (items)
   ├─ مراجعة وانتقاء (review-queue)
   └─ التحليل والتلخيص (analysis)

5. متابعة المستجدات
   ├─ التنبيهات (alerts)
   ├─ المواد ذات الأولوية (priority-items)
   └─ المعلومات المرتبطة (related-info)

6. النشر والاستفادة
   ├─ التقارير (reports)
   ├─ توزيع المعلومات (distributions)
   └─ الأرشيف (archive)

7. التقييم
   └─ تقييم فعالية اليقظة (effectiveness)
```

### مكوّن الشريط الجانبي (Sidebar Component)

```
┌─────────────────────────────────┐
│  MIRṢĀD  [بروتوتيب]             │  ← header: dark-navy bg
├─────────────────────────────────┤
│  ▼ المساحة الرئيسية             │  ← active section: expanded
│    • لوحة القيادة      [active] │  ← active item: teal-green border + bg tint
│    • دورة اليقظة                │
├─────────────────────────────────┤
│  ▶ إدارة الاحتياجات             │  ← collapsed
│  ▶ إدارة المصادر                │
│  ▶ الرصد والمعالجة    [3]       │  ← badge: pending items count
│  ▶ متابعة المستجدات   [2]       │  ← badge: new alerts count
│  ▶ النشر والاستفادة             │
│  ▶ التقييم                      │
└─────────────────────────────────┘
```

**خصائص:**
- Accordion: قسم واحد مفتوح في وقت واحد
- الحالة (`collapsedSections: string[]`) محفوظة في localStorage
- على الموبايل: مخفي افتراضياً + زر hamburger في الرأس

### مكوّن الرأس (Header Component)

```
[☰] MIRṢĀD              [بحث عام...]  [AR|FR|EN]  [🔔 2]  [👤]
```

- البحث العام يُصفّي المحتوى النشط
- مفتاح اللغة يُغير `state.language` ويُعيد الرسم
- أيقونة الإشعارات تعرض قائمة التنبيهات الجديدة

### بطاقة المادة (Item Card)

```
┌────────────────────────────────────────────┐
│ [☐] مصدر المادة · التاريخ  [بيانات محاكاة] │
│                                            │
│ عنوان المادة (h3)                          │
│ ملخص قصير...                               │
│                                            │
│ [الحفظ الرقمي] [جديدة] [أولوية: 85]       │
│                                [🔖] [↗]    │
└────────────────────────────────────────────┘
```

### بطاقة الاحتياج المعلوماتي (Information Need Card)

```
┌────────────────────────────────────────────┐
│ [بيانات محاكاة]              [عالية] ●     │
│                                            │
│ عنوان الاحتياج (h3)                        │
│ المجال: الحفظ الرقمي                       │
│                                            │
│ التغطية: ████████░░  80%  (12/15 مادة)    │
│ المسؤول: وحدة الأرشيف الرقمي              │
│                                            │
│ [عرض التفاصيل] [ملف الاهتمام]             │
└────────────────────────────────────────────┘
```

### خريطة الطلب والعرض (Demand-Supply Map)

```
                 مجلة IFLA  مستودع DSpace  موقع UNESCO  ...
الحفظ الرقمي  │    4         2              1          │  7
الذكاء الاصطناعي│   1         0⚠            3          │  4
معايير الميتاداتا│  2         1              0⚠         │  3
```

- الخلايا الصفرية: خلفية كهرمانية (#F59E0B)
- النقر على خلية: يفتح قائمة المواد المرتبطة

---

## نماذج البيانات (Data Models)

### مخطط localStorage الكامل

```javascript
const STATE_KEY = 'mirsad_v4';

state = {
  version: 4,                    // للكشف عن تغيير المخطط
  language: 'ar',                // 'ar' | 'fr' | 'en'
  page: 'overview',             // الصفحة النشطة
  subPage: null,                 // الصفحة الفرعية
  collapsed: false,              // الشريط الجانبي مطوي/موسّع
  collapsedSections: [],         // ['needs', 'sources', ...]
  notice: true,                  // شريط التنبيه العلوي
  globalSearch: '',              // البحث العام
  selectedRecord: null,          // ID المادة المحددة في التحليل
  currentReport: null,           // ID التقرير النشط
  selectedIds: [],               // IDs المواد المحددة للعمليات الجماعية

  // --- مجموعات البيانات الرئيسية ---

  domains: Domain[],             // مجالات اليقظة (3 تجريبية)
  needs: Need[],                 // الاحتياجات المعلوماتية (5 تجريبية)
  profiles: Profile[],           // ملفات الاهتمام (5 تجريبية)
  sources: Source[],             // مصادر المعلومات (6 تجريبية)
  items: Item[],                 // المواد المرصودة (15 تجريبية)
  analyses: { [itemId]: Analysis }, // التحليلات (5 تجريبية)
  alerts: Alert[],               // التنبيهات (4 تجريبية)
  reports: Report[],             // التقارير (2 تجريبية)
  distributions: Distribution[], // ملاحظات التوزيع

  filters: Filters,              // حالة الفلاتر النشطة
  demo: DemoState | null,        // حالة العرض التجريبي
  logs: LogEntry[],              // سجل النشاط (آخر 30)
}
```

### Domain (مجال اليقظة)

```javascript
{
  id: 'dom-1',                           // 'dom-' + timestamp
  name: { ar: 'الحفظ الرقمي', fr: '...', en: '...' },
  description: { ar: '...', fr: '...', en: '...' },
  color: '#2A7F6F',                      // لون مميز للمجال
  createdAt: '2025-01-15T10:00:00.000Z',
  synthetic: true,                       // بيانات محاكاة
}
```

### Need (احتياج معلوماتي)

```javascript
{
  id: 'need-1',
  domainIds: ['dom-1', 'dom-2'],         // مجالات متعددة
  title: { ar: '...', fr: '...', en: '...' },
  description: { ar: '...', fr: '...', en: '...' },
  priority: 'عالية',                     // 'عالية' | 'متوسطة' | 'منخفضة'
  responsible: { ar: 'وحدة الأرشيف الرقمي', ... },
  keywords: ['حفظ', 'رقمي', 'معايير'],
  startDate: '2025-01-01',
  coverageStatus: 'partial',            // 'none' | 'partial' | 'full'
  createdAt: '2025-01-15T10:00:00.000Z',
  synthetic: true,
}
```

### Profile (ملف الاهتمام)

```javascript
{
  id: 'prof-1',
  needId: 'need-1',                      // ربط بالاحتياج
  surveillanceQuestions: [               // أسئلة اليقظة
    { ar: 'ما أحدث معايير حفظ المحتوى الرقمي؟', ... }
  ],
  monitoringCriteria: { ar: '...', fr: '...', en: '...' },
  keyTerms: ['digital preservation', 'OAIS', 'حفظ رقمي'],
  createdAt: '2025-01-15T10:30:00.000Z',
  synthetic: true,
}
```

### Source (مصدر المعلومات)

```javascript
{
  id: 'src-1',
  name: { ar: 'مجلة المكتبات والمعلومات العربية', fr: '...', en: '...' },
  url: 'https://journals.example.org/lia',
  type: 'journal',                       // 'journal' | 'repository' | 'institution' | 'network' | 'rss'
  description: { ar: '...', fr: '...', en: '...' },
  domainIds: ['dom-1'],                  // ربط بالمجالات
  monitoringFrequency: 'weekly',        // 'daily' | 'weekly' | 'monthly'
  status: 'active',                     // 'active' | 'paused' | 'error'
  lastCheck: '2025-06-01T08:00:00.000Z',
  createdAt: '2025-01-10T09:00:00.000Z',
  synthetic: true,
}
```

### Item (مادة مرصودة)

```javascript
{
  id: 'item-1',
  sourceId: 'src-1',                     // ربط بالمصدر
  needId: 'need-1',                      // ربط بالاحتياج
  domainId: 'dom-1',                     // ربط بالمجال
  topic: 'preservation',                // مفتاح الموضوع
  title: { ar: '...', fr: '...', en: '...' },
  summary: { ar: '...', fr: '...', en: '...' },
  body: { ar: '...', fr: '...', en: '...' },  // النص الكامل
  keywords: ['OAIS', 'archival', 'standard'],
  priority: 85,                          // 0-100
  status: 'new',                         // 'new' | 'watching' | 'analyzing' | 'reviewed'
  saved: false,
  reviewNote: null,                      // ملاحظة المراجعة
  signalType: 'policy',                  // 'policy' | 'technology' | 'continuity' | 'access'
  syntheticUrl: 'https://src.url/item', // لمنع التكرار
  history: [                             // سجل المعالجة
    { key: 'recordCaptured', params: {}, createdAt: '...' }
  ],
  createdAt: '2025-06-01T08:30:00.000Z',
  synthetic: true,
  demoItem: false,                       // true إذا أُنشئ خلال demo
}
```

### Analysis (تحليل)

```javascript
// مفتاح: analyses[itemId]
{
  score: 85,                             // 0-100 (أهمية)
  kindKey: 'kindPolicy',                // نوع المعلومة
  createdAt: '2025-06-02T10:00:00.000Z',
  summary: { ar: '...', fr: '...', en: '...' },
  keywords: ['k1', 'k2', 'k3', 'k4', 'k5'],  // 5 على الأقل
  primaryTopic: 'preservation',
  secondaryTopic: 'standards',
  entities: {
    organisations: ['UNESCO', 'IFLA'],
    persons: [],
    technologies: ['OAIS', 'PDF/A'],
  },
  relevance: { ar: '...', fr: '...', en: '...' },
  impact: { ar: '...', fr: '...', en: '...' },
  reason: { ar: '...', fr: '...', en: '...' },
  reasons: [                             // سرد مفصّل (جملتان على الأقل)
    { ar: '...', fr: '...', en: '...' },
    { ar: '...', fr: '...', en: '...' },
  ],
  synthetic: true,
}
```

### Alert (تنبيه)

```javascript
{
  id: 'alert-1',
  itemId: 'item-1',                      // ربط بالمادة
  title: { ar: '...', fr: '...', en: '...' },
  reason: { ar: '...', fr: '...', en: '...' },
  type: 'policy',                        // نوع الحدث
  priority: 'high',                      // 'high' | 'medium' | 'low'
  impact: { ar: '...', fr: '...', en: '...' },
  action: { ar: '...', fr: '...', en: '...' },
  status: 'new',                         // 'new' | 'investigating' | 'resolved'
  history: [                             // سجل تغييرات الحالة
    { status: 'new', createdAt: '...' }
  ],
  createdAt: '2025-06-03T09:00:00.000Z',
  synthetic: true,
  demoAlert: false,
}
```

### Report (تقرير)

```javascript
{
  id: 'report-1',
  title: { ar: '...', fr: '...', en: '...' },
  topic: 'preservation',                 // 'all' | topic key
  period: { from: '2025-01-01', to: '2025-06-30' },
  itemIds: ['item-1', 'item-2'],
  alertIds: ['alert-1'],
  content: {
    summary: { ar: '...', fr: '...', en: '...' },
    findings: [                           // 3 على الأقل
      { ar: '...', fr: '...', en: '...' }
    ],
    trends: { ar: '...', fr: '...', en: '...' },
    recommendations: [                    // 2 على الأقل
      { ar: '...', fr: '...', en: '...' }
    ],
  },
  createdAt: '2025-06-10T14:00:00.000Z',
  synthetic: true,
}
```

### Distribution (ملاحظة توزيع)

```javascript
{
  id: 'dist-1',
  title: { ar: '...', fr: '...', en: '...' },
  recipientGroup: { ar: 'فريق الحفظ الرقمي', ... },
  contentSummary: { ar: '...', fr: '...', en: '...' },
  priority: 'عالية',
  itemIds: ['item-1', 'item-2'],
  reportIds: ['report-1'],
  distributionDate: '2025-06-15',
  createdAt: '2025-06-15T10:00:00.000Z',
  synthetic: true,
}
```

### Filters (حالة الفلاتر)

```javascript
{
  // فلاتر المواد
  q: '',
  topic: 'all',
  source: 'all',
  status: 'all',
  range: 'all',
  sort: 'newest',
  saved: false,
  needId: 'all',
  domainId: 'all',

  // فلاتر المصادر
  sourceType: 'all',
  sourceStatus: 'all',
  sourceDomain: 'all',

  // فلاتر التنبيهات
  alertStatus: 'all',
  alertType: 'all',

  // فلاتر التوزيع
  distGroup: 'all',
  distRange: 'all',
}
```

### DemoState

```javascript
{
  running: true,
  completed: 3,                   // عدد المراحل المكتملة (0-7)
  topic: 'preservation',
  lastLog: 'تم اكتشاف مادة جديدة...',
  sourceId: 'src-demo',
  itemId: 'demo-123',
  reportId: null,
  runId: 1735000000000,          // timestamp لتفريد السجلات
}
```

---

## البيانات التجريبية المترابطة (Seed Data)

### مجالات اليقظة (3)

| ID | الاسم | اللون |
|----|-------|-------|
| dom-1 | الحفظ الرقمي | #2A7F6F |
| dom-2 | الذكاء الاصطناعي في المكتبات | #1A3A5C |
| dom-3 | معايير الميتاداتا | #7C3AED |

### الاحتياجات المعلوماتية (5) — مرتبطة بالمجالات

| ID | العنوان | الأولوية | المجال | المسؤول |
|----|---------|---------|--------|---------|
| need-1 | رصد معايير OAIS وتطبيقاتها | عالية | dom-1 | وحدة الأرشيف الرقمي |
| need-2 | متابعة أدوات الذكاء الاصطناعي للفهرسة | عالية | dom-2 | قسم الفهرسة |
| need-3 | تطور معايير Dublin Core والميتاداتا | متوسطة | dom-3 | وحدة التوثيق |
| need-4 | استراتيجيات الحفظ طويل المدى | متوسطة | dom-1 | إدارة المركز |
| need-5 | المستودعات الرقمية الموثوقة (TDR) | منخفضة | dom-1, dom-3 | مجموعة العمل |

### ملفات الاهتمام (5) — مرتبطة بالاحتياجات

كل ملف يحتوي على:
- سؤالَي يقظة أو ثلاثة
- معايير رصد محددة
- 5 مصطلحات مفتاحية باللغات الثلاث

### المصادر (6) — مرتبطة بالمجالات

| ID | الاسم | النوع | الحالة | المجال |
|----|-------|-------|--------|--------|
| src-1 | مجلة المكتبات والمعلومات العربية | journal | active | dom-1, dom-3 |
| src-2 | مستودع DSpace IFLA | repository | active | dom-1 |
| src-3 | موقع UNESCO للتوثيق | institution | active | dom-2, dom-3 |
| src-4 | موقع COPTR للأدوات | institution | active | dom-1 |
| src-5 | شبكة مهنية PASIG | network | paused | dom-1, dom-2 |
| src-6 | خلاصة RSS مجلة D-Lib | rss | active | dom-2, dom-3 |

### المواد المرصودة (15) — مرتبطة بالمصادر والاحتياجات والمجالات

توزيع:
- **dom-1 (الحفظ الرقمي):** 6 مواد ← src-1(2), src-2(2), src-4(1), src-5(1)
- **dom-2 (الذكاء الاصطناعي):** 5 مواد ← src-3(2), src-6(2), src-5(1)
- **dom-3 (الميتاداتا):** 4 مواد ← src-1(1), src-3(1), src-6(2)

توزيع الحالات: 4 جديدة، 4 قيد الدراسة، 4 تم تحليلها، 3 تمت المعالجة

### التحليلات (5) — مرتبطة بالمواد со status=تم تحليلها

| Item ID | الأهمية | الدرجة | نوع المعلومة |
|---------|---------|--------|-------------|
| item-1 | عالية | 88 | سياسة |
| item-3 | عالية | 92 | تقنية |
| item-5 | متوسطة | 72 | استمرارية |
| item-7 | عالية | 85 | سياسة |
| item-10 | متوسطة | 65 | وصول |

### التنبيهات (4) — مرتبطة بالمواد ذات الأهمية العالية

| ID | المادة | الأولوية | الحالة |
|----|--------|---------|--------|
| alert-1 | item-1 | high | investigating |
| alert-2 | item-3 | high | new |
| alert-3 | item-7 | high | new |
| alert-4 | item-5 | medium | resolved |

### التقارير (2) — مرتبطة بالمواد والتنبيهات

- **report-1:** "تقرير حالة الحفظ الرقمي — الربع الأول 2025" ← items 1,2,3,4 + alerts 1,2
- **report-2:** "مراجعة أدوات الذكاء الاصطناعي في المكتبات" ← items 6,7,8 + alert 3

### ملاحظات التوزيع (2)

- **dist-1:** إلى "فريق الحفظ الرقمي" ← report-1
- **dist-2:** إلى "لجنة الموارد الرقمية" ← report-2

---

## نظام التصميم البصري (Academic Light Theme)

### لوحة الألوان

```css
/* --- الثيم الأكاديمي (محتوى رئيسي) --- */
--bg-page:          #F5F7FA;   /* خلفية الصفحة */
--bg-surface:       #FFFFFF;   /* سطح البطاقات والألواح */
--bg-surface-alt:   #EEF2F7;   /* خلفية بديلة (جداول، شريط فلتر) */
--border:           #DDE3ED;   /* حواف */
--border-light:     #EEF2F7;

/* --- ألوان النص --- */
--text-primary:     #0D2B45;   /* العناوين والنصوص الرئيسية */
--text-secondary:   #2C5282;   /* نصوص ثانوية */
--text-muted:       #64748B;   /* نصوص خافتة */
--text-on-dark:     #F0F4F8;   /* نص على خلفية داكنة */

/* --- ألوان العلامة --- */
--accent-teal:      #2A7F6F;   /* التفاعل الإيجابي، الحالات النشطة */
--accent-teal-light:#E8F5F2;   /* خلفية التأكيد */
--accent-blue:      #1A3A5C;   /* العناوين الرئيسية */
--accent-blue-mid:  #2C5282;

/* --- الحالات والأولويات --- */
--status-active:    #2A7F6F;   /* نشط */
--status-paused:    #D97706;   /* متوقف */
--status-error:     #DC2626;   /* خطأ */
--priority-high:    #DC2626;
--priority-medium:  #D97706;
--priority-low:     #64748B;
--warning-amber:    #F59E0B;   /* تحذير — خلايا الخريطة الفارغة */

/* --- الشريط الجانبي (يبقى داكناً) --- */
--sidebar-bg:       #0D1B2A;
--sidebar-text:     #C8D8E8;
--sidebar-active-bg:#1A2F45;
--sidebar-active-border: #2A7F6F;
--sidebar-heading:  #64748B;
```

### الطباعة (Typography)

```css
/* الخط الأساسي */
@import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@300;400;500;600;700&display=swap');

:root {
  --font-arabic:    'IBM Plex Sans Arabic', 'Noto Naskh Arabic', 
                    'Segoe UI', Tahoma, Arial, sans-serif;
  --font-mono:      'Fira Code', 'Courier New', monospace;
  
  /* المقاسات */
  --text-xs:    0.75rem;   /* 12px */
  --text-sm:    0.875rem;  /* 14px */
  --text-base:  1rem;      /* 16px */
  --text-lg:    1.125rem;  /* 18px */
  --text-xl:    1.25rem;   /* 20px */
  --text-2xl:   1.5rem;    /* 24px */
  --text-3xl:   1.875rem;  /* 30px */
  
  /* المسافات */
  --line-height-body: 1.7;
  --paragraph-gap:    1rem;
}
```

### مكوّنات CSS الجديدة

#### بطاقة البيانات (Data Card)

```css
.data-card {
  background:    var(--bg-surface);
  border:        1px solid var(--border);
  border-radius: 8px;
  padding:       1.25rem;
  box-shadow:    0 1px 3px rgba(0,0,0,.06), 
                 0 1px 2px rgba(0,0,0,.04);
  transition:    box-shadow .2s;
}
.data-card:hover {
  box-shadow:    0 4px 12px rgba(0,0,0,.1);
}
```

#### شارة البيانات المحاكاة

```css
.simulated-badge {
  display:          inline-flex;
  align-items:      center;
  gap:              0.25rem;
  font-size:        var(--text-xs);
  color:            #92400E;
  background:       #FEF3C7;
  border:           1px solid #FDE68A;
  border-radius:    4px;
  padding:          0.125rem 0.5rem;
  font-weight:      500;
}
.simulated-badge::before {
  content:          '◉';
  color:            #D97706;
}
```

#### شريط التقدم للتغطية

```css
.coverage-bar-track {
  height:           6px;
  background:       var(--bg-surface-alt);
  border-radius:    3px;
  overflow:         hidden;
}
.coverage-bar-fill {
  height:           100%;
  background:       var(--accent-teal);
  border-radius:    3px;
  transition:       width .4s ease;
}
.coverage-bar-fill.low    { background: var(--priority-low); }
.coverage-bar-fill.medium { background: var(--status-paused); }
```

#### خريطة الطلب والعرض

```css
.demand-supply-grid {
  display:          grid;
  overflow-x:       auto;
  /* التبويب الحيوي: grid-template-columns يُحسب في JS */
}
.dsm-cell {
  padding:          0.5rem;
  text-align:       center;
  border:           1px solid var(--border);
  min-width:        4rem;
  font-variant-numeric: tabular-nums;
}
.dsm-cell.zero-coverage {
  background:       #FEF3C7;
  color:            #92400E;
  font-weight:      600;
}
.dsm-cell.has-items {
  background:       var(--accent-teal-light);
  color:            #1E6B5A;
  cursor:           pointer;
}
```

#### لوحة الإحصاءات (Stat Cards)

```css
/* بديل academic للبطاقات الداكنة الحالية */
.kpi-card {
  background:    var(--bg-surface);
  border:        1px solid var(--border);
  border-top:    3px solid var(--accent-teal);
  border-radius: 8px;
  padding:       1.25rem;
}
.kpi-card.alert-kpi { border-top-color: var(--priority-high); }
.kpi-value {
  font-size:    var(--text-3xl);
  font-weight:  700;
  color:        var(--text-primary);
  line-height:  1.2;
}
.kpi-trend {
  font-size:    var(--text-sm);
  display:      flex;
  align-items:  center;
  gap:          0.25rem;
}
.kpi-trend.up   { color: var(--status-active); }
.kpi-trend.down { color: var(--priority-high); }
.kpi-trend.flat { color: var(--text-muted); }
```

---

## خصائص الصحة (Correctness Properties)

*الخاصية هي سلوك يجب أن يصدق على جميع تنفيذات صحيحة للنظام — أي تصريح رسمي بما يجب أن يفعله البرنامج. تعمل الخصائص كجسر بين المتطلبات القابلة للقراءة البشرية وضمانات الصحة القابلة للتحقق آلياً.*

---

### Property 1: شارة البيانات المحاكاة شاملة

*لأي* سجل مُحاكى (مادة، تحليل، تنبيه، تقرير، ملاحظة توزيع، احتياج معلوماتي) يُعرض في أي صفحة، يجب أن تكون شارة "بيانات محاكاة" حاضرة في مخرجات الرسم.

**Validates: Requirements 1.9, 14.2**

---

### Property 2: سلوك الأكورديون في الشريط الجانبي

*لأي* قسم من الأقسام السبعة ينقر عليه المستخدم، يجب أن يكون هذا القسم وحده مفتوحاً وجميع الأقسام الأخرى مطوية بعد النقر.

**Validates: Requirements 2.2**

---

### Property 3: التوجيه يُحدّث المحتوى دون إعادة تحميل

*لأي* مفتاح صفحة صالح مُمرَّر إلى `setPage()`، يجب أن يتغير `state.page` إلى القيمة الجديدة وأن يُعيد `renderPage()` رسم المحتوى دون حدوث `window.location` navigation.

**Validates: Requirements 2.3**

---

### Property 4: الحفاظ على البيانات عند حفظ الاحتياج المعلوماتي

*لأي* كائن احتياج معلوماتي صالح، بعد استدعاء `save()` وإعادة القراءة من localStorage، يجب أن يكون الاحتياج موجوداً مع معرّف فريد (ID) غير مكرر بين جميع الاحتياجات.

**Validates: Requirements 3.2**

---

### Property 5: تعكس التغييرات على الاحتياج فوراً

*لأي* احتياج معلوماتي موجود، بعد تعديل أي حقل وحفظه، يجب أن تُعاد قراءة الحقل المُعدَّل من localStorage بالقيمة الجديدة.

**Validates: Requirements 3.4**

---

### Property 6: مؤشر التغطية يعكس عدد المواد المرتبطة

*لأي* احتياج معلوماتي وأي مجموعة من المواد، يجب أن يساوي `coverageStatus` المحسوب لذلك الاحتياج عدد المواد المرتبطة به (needId يساوي id الاحتياج).

**Validates: Requirements 3.5**

---

### Property 7: ملف الاهتمام يظهر في عرض تفاصيل الاحتياج

*لأي* احتياج معلوماتي مرتبط بملف اهتمام، يجب أن يحتوي HTML المُعاد تصييره لعرض التفاصيل على محتوى الملف.

**Validates: Requirements 3.8**

---

### Property 8: الحقول المطلوبة تمنع الحفظ

*لأي* محاولة حفظ احتياج معلوماتي تخلو من حقل مطلوب (العنوان أو الأولوية أو المجال)، يجب أن يظل localStorage دون تغيير وأن يُعرض رسالة خطأ تُحدّد الحقل المفقود.

**Validates: Requirements 3.9**

---

### Property 9: الخلايا الصفرية في خريطة الطلب-العرض تُعلَّم بالكهرمان

*لأي* تقاطع احتياج-مصدر يحتوي على صفر مواد، يجب أن تحمل الخلية المقابلة في الخريطة class `zero-coverage` أو ما يعادله.

**Validates: Requirements 4.2**

---

### Property 10: نسبة التغطية صحيحة رياضياً

*لأي* احتياج معلوماتي مع K مادة مرتبطة من مجموع N مادة، يجب أن تساوي نسبة التغطية المعروضة `Math.round(K / N * 100)` بالمئة.

**Validates: Requirements 4.4**

---

### Property 11: خريطة الطلب-العرض تتحدث تلقائياً عند ربط مادة جديدة

*لأي* مادة مضافة ومرتبطة باحتياج معلوماتي، يجب أن تعكس خريطة الطلب-العرض المُعاد رسمها العدد الجديد دون استدعاء `window.location.reload()`.

**Validates: Requirements 4.5**

---

### Property 12: رفض عناوين URL غير الصالحة للمصادر

*لأي* سلسلة نصية لا تبدأ بـ `http://` أو `https://`، يجب أن يرفض `addSource()` إنشاء المصدر.

**Validates: Requirements 5.1, 5.2**

---

### Property 13: منع تكرار عناوين URL للمصادر

*لأي* مصدر URL موجود (بعد التطبيع)، يجب أن يرفض `addSource()` إضافة URL مطابق ويُعرض الرسالة "يوجد مصدر بهذا الرابط بالفعل."

**Validates: Requirements 5.3**

---

### Property 14: الرصد التجريبي لا يُضيف مواد مكررة

*لأي* مصدر نشط، تشغيل `monitorSource()` مرتين متتاليتين يجب ألا يُضيف مواد بـ `syntheticUrl` مكررة (بعد التطبيع).

**Validates: Requirements 5.5**

---

### Property 15: المصدر المتوقف يمنع الرصد دائماً

*لأي* مصدر حالته `paused`، يجب أن يُعيد `monitorSource()` رسالة "المصدر متوقف" دون إضافة أي مادة.

**Validates: Requirements 5.6**

---

### Property 16: نتائج البحث تتطابق مع استعلام البحث

*لأي* استعلام بحث غير فارغ، يجب أن تحتوي كل مادة في نتائج `getFilteredRecords()` على الاستعلام في أحد الحقول: العنوان، اسم المصدر، النص، أو الكلمات المفتاحية.

**Validates: Requirements 6.2**

---

### Property 17: الفلاتر المركّبة تُحقق جميع شروطها

*لأي* حالة فلتر نشطة (موضوع، مصدر، حالة، نطاق تاريخ)، يجب أن تستوفي كل مادة في `getFilteredRecords()` جميع شروط الفلاتر النشطة في آنٍ واحد.

**Validates: Requirements 6.3**

---

### Property 18: الفرز يُنتج قائمة مرتبة تراتبياً

*لأي* قائمة مواد مرتبة بـ `newest` أو `oldest` أو `priority`، يجب لكل زوج متجاور `(a, b)` أن تصدق علاقة الترتيب المعرّفة بين `a` و `b`.

**Validates: Requirements 6.4**

---

### Property 19: تبديل الحفظ يُخزَّن في localStorage

*لأي* مادة، بعد تبديل حالة `saved`، يجب أن تُعاد قراءة المادة من localStorage بالقيمة الجديدة المعاكسة للقيمة السابقة.

**Validates: Requirements 6.6**

---

### Property 20: تحديث الحالة يُضاف إلى سجل المعالجة

*لأي* مادة وأي تغيير حالة، يجب أن يكون طول `history` بعد التحديث أكبر بمقدار 1 من طوله قبل التحديث.

**Validates: Requirements 6.7**

---

### Property 21: العملية الجماعية تؤثر فقط على المواد المحددة

*لأي* مجموعة IDs محددة في `state.selectedIds`، تطبيق تحديث جماعي للحالة يجب أن يغيّر حالة المواد المحددة فقط دون المساس بالمواد غير المحددة.

**Validates: Requirements 6.8**

---

### Property 22: طابور المراجعة يحتوي المواد الصحيحة بالترتيب الصحيح

*لأي* مجموعة بيانات، يجب أن يحتوي طابور المراجعة على المواد ذات status `new` أو `watching` فقط، مرتبةً تنازلياً بالأولوية ثم بالتاريخ.

**Validates: Requirements 7.1**

---

### Property 23: "قبول وتحليل" يُحوّل الحالة ويُوجّه للتحليل

*لأي* مادة في طابور المراجعة، قبول المادة يجب أن يغير `status` إلى `analyzing` ويُحدّث `state.page` إلى `'analysis'`.

**Validates: Requirements 7.3**

---

### Property 24: بادج الطابور يساوي عدد المواد المعلقة

*لأي* مجموعة بيانات، يجب أن يساوي عداد البادج في الشريط الجانبي عدد المواد التي `status` فيها `new` أو `watching`.

**Validates: Requirements 7.5**

---

### Property 25: التعليق على مادة في المراجعة يُخزَّن في localStorage

*لأي* مادة وأي نص تعليق، حفظ التعليق يجب أن يُخزَّن في `item.reviewNote` ويُستعاد بشكل صحيح.

**Validates: Requirements 7.7**

---

### Property 26: التحليل يحتوي على جميع الحقول المطلوبة

*لأي* مادة، يجب أن يُنتج `createAnalysis()` كائناً يحتوي على: `score` (رقم)، `summary` (كائن متعدد اللغات)، `keywords` (مصفوفة ≥ 5 عناصر)، `entities` (بـ organisations و persons و technologies)، `relevance`، `impact`، `reasons` (مصفوفة ≥ 2 عنصرين).

**Validates: Requirements 8.1**

---

### Property 27: التحليلات ذات الأهمية العالية تُتيح إنشاء التنبيه

*لأي* تحليل بدرجة ≥ 80، يجب أن يظهر HTML المُعاد تصييره للتحليل على عنصر بـ `data-action="create-alert"`.

**Validates: Requirements 8.4**

---

### Property 28: التحليل يُحفظ ويُستعاد من localStorage

*لأي* مادة، بعد توليد تحليلها وحفظه، يجب أن يُعيد `state.analyses[item.id]` بعد إعادة القراءة من localStorage نفس بيانات التحليل.

**Validates: Requirements 8.5**

---

### Property 29: التنبيهات مرتبة تنازلياً بتاريخ الإنشاء

*لأي* مجموعة تنبيهات، يجب لكل زوج متجاور `(a, b)` في القائمة المُعادة أن يصدق `a.createdAt >= b.createdAt`.

**Validates: Requirements 9.1**

---

### Property 30: تحديث حالة التنبيه يُضاف إلى سجل التاريخ

*لأي* تنبيه وأي تغيير حالة، يجب أن يكون طول `alert.history` بعد التحديث أكبر بمقدار 1 من طوله قبل التحديث.

**Validates: Requirements 9.3**

---

### Property 31: التنبيه المُنشأ من تحليل عالي الأهمية يرث بياناته

*لأي* مادة بتحليل score ≥ 80، يجب أن يرث التنبيه المُنشأ تلقائياً `reason` مشتقاً من `analysis.summary` أو `analysis.reason`.

**Validates: Requirements 9.5**

---

### Property 32: بادج التنبيهات الجديدة يساوي عدد التنبيهات بحالة "new"

*لأي* مجموعة تنبيهات، يجب أن يساوي `unreadAlerts()` عدد التنبيهات التي `status` فيها `'new'`.

**Validates: Requirements 9.7**

---

### Property 33: قائمة "المواد ذات الأولوية" دقيقة

*لأي* مجموعة بيانات، يجب أن تحتوي القائمة على المواد التي تستوفي الشرطين معاً: وجود تحليل بـ score ≥ 80، وعدم وجود تنبيه نشط مرتبط بها.

**Validates: Requirements 9.8**

---

### Property 34: مجموعات "المعلومات المرتبطة" غير متداخلة وشاملة

*لأي* مجموعة مواد مُجمَّعة بالموضوع، يجب أن تكون المجموعات غير متداخلة وأن يُمثَّل كل موضوع موجود في المجموعات مرة واحدة فقط.

**Validates: Requirements 9.9**

---

### Property 35: ملاحظة التوزيع تُحفظ حتى بدون مواد مرتبطة

*لأي* ملاحظة توزيع بدون مواد أو تقارير مرتبطة، يجب أن تُحفظ في localStorage وتُعرض رسالة تحذير دون منع الحفظ.

**Validates: Requirements 10.6**

---

### Property 36: التقرير المُولَّد يحتوي على البنية المطلوبة

*لأي* معاملات تقرير (عنوان، موضوع، فترة زمنية)، يجب أن يحتوي `makeReport()` على: `content.summary`، `content.findings` (مصفوفة ≥ 3 عناصر)، `content.trends`، `content.recommendations` (مصفوفة ≥ 2 عنصرين)، `itemIds`، `alertIds`.

**Validates: Requirements 11.2**

---

### Property 37: التقرير يُحفظ ويُستعاد من localStorage

*لأي* تقرير مُولَّد، بعد حفظه وإعادة تحميل الحالة، يجب أن يظهر التقرير في `state.reports` بنفس البيانات.

**Validates: Requirements 11.5**

---

### Property 38: مؤشرات لوحة الفعالية قابلة للحساب دائماً

*لأي* مجموعة بيانات (بما في ذلك المجموعات الفارغة)، يجب أن يُعيد حساب كل مؤشر من المؤشرات الست قيمةً رقمية دون إلقاء استثناء.

**Validates: Requirements 12.1**

---

### Property 39: رسالة "بيانات غير كافية" تظهر عند نقص البيانات

*لأي* مجموعة بيانات تحتوي على أقل من 5 مواد، يجب أن يُعيد حساب الاتجاه النصّ "البيانات غير كافية للتحليل الاتجاهي" بدلاً من رمز السهم.

**Validates: Requirements 12.7**

---

### Property 40: مراحل العرض التجريبي تتزايد تدريجياً

*لأي* تشغيل demo، يجب أن يتزايد `state.demo.completed` من 0 إلى 7 تدريجياً، ولا يجب أن يتناقص أو يقفز إلى الأمام.

**Validates: Requirements 13.2**

---

### Property 41: سجلات العرض التجريبي تحمل كلا البادجَين

*لأي* تشغيل demo، يجب أن تحمل جميع السجلات المُنشأة أثناءه `synthetic: true` و `demoItem: true` (أو ما يعادلهما).

**Validates: Requirements 13.4**

---

### Property 42: إلغاء العرض التجريبي لا يُفسد البيانات الموجودة

*لأي* مرحلة demo نشطة، إلغاء العرض يجب ألا يُغيّر أي سجل كان موجوداً في `state.items` قبل بدء العرض.

**Validates: Requirements 13.5**

---

### Property 43: منع تشغيل عرضين تجريبيين في وقت واحد

*لأي* حالة `state.demo.running === true`، استدعاء `startDemo()` مجدداً يجب أن يُعيد الرسالة "السيناريو يعمل بالفعل" دون بدء دورة جديدة.

**Validates: Requirements 13.6**

---

### Property 44: إعادة البيانات التجريبية تُعيد المجموعة الكاملة

*لأي* حالة localStorage مُعدَّلة، بعد استدعاء `resetData()`، يجب أن تكون الأعداد: needs ≥ 5، sources ≥ 6، items ≥ 15، analyses ≥ 5، alerts ≥ 4، reports ≥ 2.

**Validates: Requirements 14.3**

---

### Property 45: التهيئة من localStorage الفارغ تُنتج بيانات التجريبية

*مع localStorage فارغة*، يجب أن يُعيد `loadState()` حالة تحتوي على items ≥ 15، needs ≥ 5، sources ≥ 6.

**Validates: Requirements 14.4, 15.2**

---

### Property 46: معالجة خطأ تجاوز حصة localStorage

*عند محاكاة `localStorage.setItem` ليُلقي `QuotaExceededError`*، يجب أن تُعرض الرسالة "تعذر الحفظ: مساحة التخزين ممتلئة..." دون إيقاف تشغيل التطبيق.

**Validates: Requirements 15.5**

---

### Property 47: تبديل اللغة يحدّث الواجهة ويحفظ البيانات

*لأي* تبديل لغة بين `['ar', 'fr', 'en']`، يجب أن يتغير `state.language` إلى القيمة الجديدة، وأن يُعيد رسم الواجهة تسميات اللغة الجديدة، وأن يبقى عدد المواد والتنبيهات والتقارير دون تغيير.

**Validates: Requirements 16.2, 16.3**

---

## معالجة الأخطاء (Error Handling)

### سيناريوهات الخطأ والمعالجة

| السيناريو | الكشف | الاستجابة |
|-----------|-------|----------|
| localStorage ممتلئة | `QuotaExceededError` في `save()` | Toast: "تعذر الحفظ: مساحة التخزين ممتلئة..." |
| URL مصدر غير صالح | `new URL()` يُلقي استثناء | Toast: "الرابط غير صالح" |
| URL مصدر مكرر | مقارنة `normalizeUrl()` | Toast: "يوجد مصدر بهذا الرابط بالفعل." |
| حقول مطلوبة مفقودة | تحقق قبل الحفظ | رسالة inline تُحدد الحقل |
| مادة غير موجودة (ID) | `recordOf(id)` يُعيد `undefined` | الحالة تبقى دون تغيير |
| تشغيل demo مكرر | `state.demo?.running === true` | Toast: "السيناريو يعمل بالفعل." |
| مصدر متوقف يُرصَد | `src.status === 'paused'` | Toast: "المصدر متوقف." |
| localStorage بيانات تالفة | `JSON.parse` يُلقي / `version !== 4` | استدعاء `makeSeed()` |
| مقاطعة demo | `state.demo.running = false` | إيقاف async loop بأمان |

### مبادئ المعالجة

1. **لا توقف تطبيق:** جميع الأخطاء تُعالَج في `try/catch`؛ المستخدم يُعلَم بـ Toast
2. **الحالة تبقى صالحة:** أي عملية مرفوضة لا تُعدّل `state`
3. **رسائل بالعربية الافتراضية:** تُترجم للغات الأخرى مع مفاتيح `I` dictionary
4. **سجل النشاط:** الأحداث الهامة تُسجَّل في `state.logs`

---

## استراتيجية الاختبار (Testing Strategy)

### النهج المزدوج

```
اختبارات الأمثلة (Unit Tests)      اختبارات الخصائص (Property Tests)
─────────────────────────────       ──────────────────────────────────
سيناريوهات محددة                   خصائص كونية على مدخلات عشوائية
حالات حافة وأخطاء                 تغطية شاملة للفضاء
سلوك التكامل بين المكونات         تحقق رياضي من الصحة
```

### مكتبة الاختبار المقترحة

**fast-check** (JavaScript) — لاختبار الخصائص

```bash
npm install --save-dev fast-check vitest
```

```javascript
// مثال اختبار خاصية
import fc from 'fast-check';
import { describe, it, expect } from 'vitest';

describe('Property 10: نسبة التغطية صحيحة', () => {
  it('تُحسب بالصيغة الصحيحة لأي K/N', () => {
    fc.assert(
      fc.property(
        fc.integer({ min: 1, max: 100 }),  // N (إجمالي المواد)
        fc.integer({ min: 0 }),            // K (المواد المرتبطة)
        (N, kRaw) => {
          const K = kRaw % (N + 1);
          const result = computeCoverage(K, N);
          return result === Math.round((K / N) * 100);
        }
      ),
      { numRuns: 100 }
    );
  });
});
```

### تعليق الخاصية (Tag Format)

```javascript
// Feature: mirsad-full-development, Property 16: نتائج البحث تتطابق مع استعلام البحث
it('يعيد فقط المواد التي تحتوي على مصطلح البحث', () => { ... });
```

### الوحدات القابلة للاختبار المنفصل

الدوال التالية يمكن استخلاصها كوحدات نقية (pure functions) قابلة للاختبار:

| الوحدة | المدخل | المخرج |
|--------|--------|--------|
| `computeCoverage(K, N)` | عددان | نسبة مئوية |
| `getFilteredRecords(items, filters)` | مصفوفة + كائن | مصفوفة مُصفَّاة |
| `sortItems(items, order)` | مصفوفة + مفتاح | مصفوفة مُرتَّبة |
| `createAnalysis(item, sources)` | كائن | كائن تحليل |
| `normalizeUrl(url)` | سلسلة | سلسلة مُطبَّعة |
| `computeKPIs(state)` | كائن الحالة | مؤشرات 6 |
| `trendDirection(items, threshold)` | مصفوفة + عدد | سهم أو نص |
| `reviewQueueItems(items)` | مصفوفة | مصفوفة مُصفَّاة ومُرتَّبة |
| `unreadAlerts(alerts)` | مصفوفة | عدد |
| `priorityItems(items, analyses, alerts)` | مصفوفات ثلاث | مصفوفة |

### حالات الاختبار الحرجة (Unit Test Examples)

```javascript
// حالة حافة: needs-list فارغة
test('لا توجد احتياجات — يُعرض حالة فارغة', ...)

// حالة حافة: بحث فارغ يُعيد كل المواد
test('البحث الفارغ لا يُصفي شيئاً', ...)

// حالة حافة: مادة واحدة — الترتيب ثابت
test('قائمة بمادة واحدة مرتبة صحيحاً', ...)

// حالة حافة: N=0 للتغطية
test('تغطية مع صفر مواد = 0%', ...)

// حالة حافة: demo يُلغى في المرحلة 3 — البيانات السابقة سليمة
test('إلغاء demo لا يُعدّل السجلات القديمة', ...)
```

### اختبارات التكامل (Integration Tests)

بما أن التطبيق يعمل في المتصفح دون Backend، الاختبارات التالية يتم بمحاكاة localStorage:

```javascript
// محاكاة localStorage في jsdom
beforeEach(() => {
  localStorage.clear();
});

test('تحميل الحالة من localStorage المحاكاة', () => {
  localStorage.setItem('mirsad_v4', JSON.stringify(mockState));
  const loaded = loadState();
  expect(loaded.items.length).toBeGreaterThanOrEqual(15);
});
```

### اختبارات الدخان (Smoke Tests)

يُجرى يدوياً أو بأداة Playwright:

- [ ] `dir="rtl"` و `lang="ar"` على عنصر HTML
- [ ] الشريط الجانبي يحتوي 7 أقسام بالضبط
- [ ] جميع السجلات الـ 15 تحمل شارة "بيانات محاكاة"
- [ ] 6 مصادر موجودة، 5 احتياجات، 3 مجالات
- [ ] لا `fetch()` أو `XMLHttpRequest` أثناء التشغيل
- [ ] اختبار W3C HTML Validator
