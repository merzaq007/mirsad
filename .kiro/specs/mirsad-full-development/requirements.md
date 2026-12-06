# Requirements Document

## Introduction

منصة MIRṢĀD (مِرْصَاد) هي تطبيق ويب من صفحة واحدة (SPA) يُقدّم دورة كاملة لليقظة المعلوماتية مخصصة للمكتبات ومراكز الأرشيف. يُطوّر هذا الإصدار البروتوتيب الحالي (HTML/CSS/JavaScript خالص، RTL عربي، localStorage) ليشمل هوية بصرية أكاديمية، وعشر وحدات وظيفية متكاملة، وبيانات تجريبية مترابطة، مع الحفاظ على جميع الوظائف الحالية الجيدة. يعمل التطبيق كلياً من جانب المتصفح دون Backend أو API خارجي.

---

## Glossary

- **المنصة (The Platform):** تطبيق MIRṢĀD الكامل المكوّن من index.html + app.js + styles.css المنشور على Cloudflare.
- **وحدة اليقظة (The Vigilance Module):** أي وحدة وظيفية مستقلة ضمن المنصة.
- **الاحتياج المعلوماتي (Information Need):** سجل يصف حاجة مؤسسية محددة للمعلومات، يتضمن الموضوع والأولوية والمسؤول وحالة التغطية.
- **مجال اليقظة (Watch Domain):** مجموعة موضوعية أو قطاعية تُنظَّم تحتها الاحتياجات المعلوماتية ومصادر الرصد.
- **ملف الاهتمام (Interest Profile):** وصف منظم لسياق احتياج معلوماتي: أسئلة اليقظة، المعايير، المصطلحات المفتاحية.
- **المصدر (Source):** بطاقة بيانات تُعرّف مصدرًا للمعلومات (موقع، مجلة، مستودع...) مع حالته ونطاق رصده.
- **المادة (Item):** وحدة معلومات مرصودة ومحفوظة، مرتبطة بمصدرها واحتياجها ومجالها.
- **التحليل (Analysis):** قالب حتمي منظم يُنتج ملخصًا وكلمات مفتاحية وكيانات وتقييم أهمية لمادة محددة.
- **التنبيه (Alert):** إشارة ذات أولوية مرتبطة بمادة واحتياج، مع حالة قابلة للتحديث.
- **التقرير (Report):** وثيقة موجزة تُبنى من مواد وتنبيهات محفوظة وتُعاين وتُطبع.
- **خريطة الطلب والعرض (Demand-Supply Map):** عرض تصويري يربط الاحتياجات بالمصادر والمواد المتاحة.
- **تقييم الفعالية (Effectiveness Evaluation):** وحدة تقيس أداء دورة اليقظة بمؤشرات محددة.
- **النموذج التجريبي (Prototype):** النظام بكامله في وضعه الحالي — محاكاة محلية بدون اتصال خارجي.
- **البيانات المحاكاة (Simulated Data):** سجلات وتحليلات وتنبيهات توليدها حتمي ومحلي، لا تمثل رصدًا حيًا.
- **RTL:** اتجاه النص من اليمين إلى اليسار للعربية.
- **SPA:** Single-Page Application — تطبيق صفحة واحدة يُدير التنقل داخلياً دون إعادة تحميل.
- **localStorage:** آلية التخزين المحلي في المتصفح المستخدمة لحفظ الحالة.

---

## Requirements

---

### Requirement 1: الهوية البصرية الأكاديمية

**User Story:** بوصفي باحثًا أو أمينًا مكتبيًا، أريد واجهة بصرية أكاديمية نظيفة تعكس الطابع المؤسسي، كي أتمكن من تقديم المنصة في سياقات أكاديمية وعلمية دون أن تبدو تطبيقًا استخباراتيًا.

#### Acceptance Criteria

1. THE Platform SHALL render a white or light-grey (`#F5F7FA`–`#FFFFFF`) background for all workspace content areas.
2. THE Platform SHALL use a dark academic blue (`#1A3A5C`–`#0D2B45`) for page titles and primary headings.
3. THE Platform SHALL use a teal-green (`#2A7F6F`–`#1E6B5A`) for positive indicators, active states, and progress elements.
4. THE Platform SHALL load Arabic text using the **Noto Naskh Arabic** or **IBM Plex Sans Arabic** web font with a fallback to system Arabic fonts.
5. THE Platform SHALL apply a minimum line-height of `1.7` and paragraph spacing of `1rem` to all Arabic body text.
6. THE Platform SHALL maintain a minimum contrast ratio of **4.5:1** between text and its background, as defined by WCAG 2.1 AA.
7. WHEN the user views any page, THE Platform SHALL display no dark-navy (`#081522`) background in main content areas; the dark theme SHALL be restricted to the sidebar navigation only.
8. THE Platform SHALL apply uniform card styles with `border-radius: 8px`, subtle `box-shadow`, and `1.25rem` internal padding across all ten modules.
9. THE Platform SHALL display a "بيانات محاكاة" (Simulated Data) badge on every record, analysis result, alert, and report generated from simulated data.

---

### Requirement 2: هيكل القائمة الجانبية (7 أقسام)

**User Story:** بوصفي مستخدمًا للمنصة، أريد قائمة جانبية منظمة في سبعة أقسام منطقية، كي أتنقل بوضوح بين مراحل دورة اليقظة المعلوماتية.

#### Acceptance Criteria

1. THE Platform SHALL render a persistent collapsible sidebar containing exactly seven top-level sections in the following order:
   - المساحة الرئيسية (لوحة القيادة، دورة اليقظة المعلوماتية)
   - إدارة الاحتياجات المعلوماتية (الاحتياجات، مجالات اليقظة، ملفات الاهتمام)
   - إدارة مصادر المعلومات (المصادر، التصنيف، متابعة الحالة)
   - الرصد والمعالجة (المواد المرصودة، مراجعة وانتقاء، التحليل والتلخيص)
   - متابعة المستجدات (التنبيهات، المواد ذات الأولوية، المعلومات المرتبطة)
   - النشر والاستفادة (التقارير، توزيع المعلومات، الأرشيف)
   - التقييم (تقييم فعالية اليقظة)
2. WHEN a sidebar section is clicked, THE Platform SHALL expand it to reveal its sub-items and collapse all other sections.
3. WHEN a navigation item is selected, THE Platform SHALL update the main content area to the corresponding module without a full page reload.
4. WHILE the viewport width is less than `768px`, THE Platform SHALL hide the sidebar by default and display a hamburger toggle button.
5. THE Platform SHALL highlight the active navigation item with a teal-green left border and a light background tint.
6. THE Platform SHALL display the MIRṢĀD brand mark and name at the top of the sidebar with a subtitle indicating the prototype status.

---

### Requirement 3: وحدة إدارة الاحتياجات المعلوماتية (جديدة كلياً)

**User Story:** بوصفي مسؤول يقظة معلوماتية، أريد تسجيل وإدارة الاحتياجات المعلوماتية المؤسسية، كي أضمن توجيه جهود الرصد نحو أهداف محددة وقابلة للقياس.

#### Acceptance Criteria

1. THE Platform SHALL provide a form to create an Information Need record containing: title, description, priority (عالية / متوسطة / منخفضة), responsible party, watch domain, keywords, and start date.
2. WHEN an Information Need is saved, THE Platform SHALL persist it in localStorage and assign it a unique identifier.
3. THE Platform SHALL display all Information Needs in a filterable, sortable table showing: title, priority, domain, coverage status, and date.
4. WHEN the user edits an existing Information Need, THE Platform SHALL update the record in localStorage and reflect the change immediately in the table.
5. THE Platform SHALL display a coverage status indicator for each Information Need, derived from the count of Items linked to that need.
6. THE Platform SHALL allow the user to define Watch Domains as named categories (e.g., "الحفظ الرقمي", "الذكاء الاصطناعي") and assign one or more domains per Information Need.
7. THE Platform SHALL allow the user to create an Interest Profile for each Information Need, containing: surveillance questions (أسئلة اليقظة), monitoring criteria, and key terms.
8. WHEN an Interest Profile is saved, THE Platform SHALL display it within the detail view of its parent Information Need.
9. IF a required field (title, priority, domain) is missing when saving an Information Need, THEN THE Platform SHALL display an inline validation error identifying the missing field, without saving the record.
10. THE Platform SHALL include at least five pre-loaded simulated Information Need records labelled "بيانات محاكاة" that demonstrate the archive institution scenario.

---

### Requirement 4: ربط الطلب بالعرض + خريطة الطلب والعرض

**User Story:** بوصفي مسؤول يقظة، أريد رؤية خريطة بصرية تربط الاحتياجات المعلوماتية بالمصادر والمواد المتاحة، كي أكتشف فجوات التغطية وأولويات الرصد.

#### Acceptance Criteria

1. THE Platform SHALL render a Demand-Supply Map view that displays Information Needs on one axis and Sources on the other, with linked Items counted at each intersection.
2. WHEN an Information Need has zero linked Items, THE Platform SHALL highlight that cell in the map with an amber warning color.
3. THE Platform SHALL allow the user to click any intersection cell in the map to view the Items linked to that Need-Source pair.
4. THE Platform SHALL display a coverage percentage per Information Need, calculated as: (number of linked Items / total Items) × 100, rounded to the nearest integer.
5. WHEN a new Item is linked to an Information Need, THE Platform SHALL update the Demand-Supply Map and coverage percentage without requiring a page reload.
6. THE Platform SHALL display a summary row showing the total number of linked Sources and Items per Information Need.

---

### Requirement 5: تطوير وحدة مصادر المعلومات

**User Story:** بوصفي مسؤول رصد، أريد إدارة مصادر المعلومات مع تصنيفها ومتابعة حالتها بدقة، كي أحافظ على تنظيم قاعدة المصادر وفعاليتها.

#### Acceptance Criteria

1. THE Platform SHALL allow the user to create a Source card containing: name, URL, type (موقع مؤسسي / مجلة / مستودع / شبكة مهنية / خلاصة RSS), description, watch domain(s), and monitoring frequency.
2. WHEN a Source is created, THE Platform SHALL persist it in localStorage, validate the URL format (must begin with `http://` or `https://`), and assign a unique identifier.
3. IF a Source URL already exists in localStorage, THEN THE Platform SHALL reject the creation and display the message "يوجد مصدر بهذا الرابط بالفعل."
4. THE Platform SHALL display all Sources in a card grid showing: name, type, status badge (نشط / متوقف / به خطأ), domain, last simulated check timestamp, and item count.
5. WHEN the user triggers "تشغيل رصد تجريبي" on an active Source, THE Platform SHALL add 1–3 simulated Items linked to that Source, deduplicate by normalised URL, display the count of added items and duplicates, and update the last-check timestamp — without making any network request.
6. WHILE a Source status is set to "متوقف", THE Platform SHALL prevent monitoring simulation from running and display the message "المصدر متوقف."
7. THE Platform SHALL allow the user to change a Source status between نشط, متوقف, and به خطأ at any time.
8. THE Platform SHALL allow the user to filter Sources by type, status, and watch domain.
9. THE Platform SHALL allow the user to link each Source to one or more Watch Domains established in Requirement 3.

---

### Requirement 6: وحدة الرصد وجمع المعلومات (المواد المرصودة)

**User Story:** بوصفي محلل يقظة، أريد صفحة مركزية لجميع المواد المرصودة مع بحث وتصفية وفرز متقدمة، كي أستطيع مراجعة المعلومات وتصنيفها بكفاءة.

#### Acceptance Criteria

1. THE Platform SHALL display all Items in a searchable, filterable, sortable table with the following columns: title, source, topic, status, priority, date, and saved indicator.
2. THE Platform SHALL support free-text search across Item title, source name, body text, and tags simultaneously.
3. THE Platform SHALL support filtering Items by: topic, source, status (جديدة / قيد الدراسة / تم تحليلها / تمت المعالجة), date range, and saved status.
4. THE Platform SHALL support sorting Items by: newest, oldest, and priority.
5. WHEN the user opens an Item detail view, THE Platform SHALL display: title, full body text, source name and URL, date, topic, tags, status, priority, processing history, and related Items sharing the same topic.
6. THE Platform SHALL allow the user to save or unsave any Item, persisting the choice in localStorage.
7. THE Platform SHALL allow the user to update the status of any Item, persisting the change in localStorage and appending an entry to the Item's processing history.
8. THE Platform SHALL allow the user to bulk-select visible Items and apply a status update to all selected Items.
9. THE Platform SHALL display a "لا توجد مواد مطابقة" empty state with a prompt when no Items match the active filters.
10. THE Platform SHALL include at least fifteen pre-loaded simulated Items, each linked to a Source, an Information Need, a Watch Domain, and a topic, labelled "بيانات محاكاة".

---

### Requirement 7: وحدة مراجعة وانتقاء المعلومات (جديدة)

**User Story:** بوصفي محلل يقظة، أريد مسار منظم لمراجعة المواد الجديدة وانتقاء ذات الصلة، كي لا تضيع معلومات مهمة دون معالجة.

#### Acceptance Criteria

1. THE Platform SHALL provide a Review Queue view that lists all Items with status "جديدة" or "قيد الدراسة", sorted by priority descending then date descending.
2. WHEN the user views an Item in the Review Queue, THE Platform SHALL offer three actions: "قبول وتحليل" (accept and move to analysis), "أرشفة" (archive), and "تجاهل".
3. WHEN the user selects "قبول وتحليل", THE Platform SHALL update the Item status to "تم تحليلها" and navigate to the Analysis module with that Item pre-selected.
4. WHEN the user selects "أرشفة", THE Platform SHALL update the Item status to "تمت المعالجة" and remove it from the Review Queue.
5. THE Platform SHALL display the count of pending Items in the Review Queue as a badge on the sidebar navigation item.
6. WHEN the Review Queue is empty, THE Platform SHALL display a positive confirmation message indicating no pending items require review.
7. THE Platform SHALL allow the user to annotate an Item with a free-text note during the review step, persisting the note in localStorage.

---

### Requirement 8: تطوير وحدة التحليل والتلخيص

**User Story:** بوصفي محلل، أريد توليد قالب تحليل منظم لأي مادة، كي أحصل على ملخص تنفيذي وتقييم أهمية وكيانات مستخرجة بشكل موحد.

#### Acceptance Criteria

1. THE Platform SHALL allow the user to select any Item and run a simulated analysis, producing a structured template containing: executive summary, keywords (minimum 5), primary and secondary topic, extracted entities (organisations, persons, technologies), information nature, institutional relevance, potential impact, and evidence reference.
2. WHEN a simulated analysis is generated, THE Platform SHALL label every section with a "محاكاة" badge and display a disclaimer stating the result is not from a real AI model.
3. THE Platform SHALL display an importance score (عالية / متوسطة / منخفضة) with a written rationale of at least two sentences explaining the scoring.
4. WHEN an Item's importance score is "عالية", THE Platform SHALL offer a one-click action to create a linked Alert for that Item.
5. THE Platform SHALL persist the analysis result in localStorage and display it on subsequent visits to that Item's detail view.
6. THE Platform SHALL allow the user to run a new analysis to overwrite the previous one, with a confirmation prompt before overwriting.
7. WHEN an Item has an existing analysis, THE Platform SHALL display the analysis generation timestamp and link to the source.

---

### Requirement 9: تطوير وحدة التنبيهات والمستجدات

**User Story:** بوصفي مسؤول يقظة، أريد نظام تنبيهات يرتبط بالمواد والمصادر والاحتياجات، كي أتابع الإشارات الاستراتيجية وأحدّث حالاتها.

#### Acceptance Criteria

1. THE Platform SHALL display all Alerts in a list sorted by creation date descending, showing: title, linked Item, event type, impact, status badge, and creation timestamp.
2. THE Platform SHALL support three Alert statuses: جديد, قيد الدراسة, تمت المعالجة; each transition SHALL be persisted in localStorage.
3. WHEN the user updates an Alert status, THE Platform SHALL append a timestamped entry to the Alert's history log.
4. THE Platform SHALL allow the user to create an Alert manually with: title, reason, event type, potential impact, suggested follow-up, and linked Item.
5. WHEN an Alert is created from an Item with a "عالية" importance analysis, THE Platform SHALL pre-fill the Alert title and reason from the analysis summary.
6. THE Platform SHALL allow the user to filter Alerts by status and event type.
7. THE Platform SHALL display the count of "جديد" Alerts as a badge in the sidebar and in the top header notification area.
8. THE Platform SHALL display a "المواد ذات الأولوية" sub-view listing Items with importance "عالية" that do not yet have a linked Alert, sorted by date descending.
9. THE Platform SHALL display a "المعلومات المرتبطة" sub-view that groups Items by shared topic or source, allowing the user to browse clusters of related information.

---

### Requirement 10: وحدة توزيع المعلومات (جديدة)

**User Story:** بوصفي مسؤول يقظة، أريد توزيع ملخصات المعلومات على الجهات المعنية داخل المؤسسة، كي أضمن وصول المعلومات الصحيحة إلى الأشخاص المناسبين في الوقت المناسب.

#### Acceptance Criteria

1. THE Platform SHALL allow the user to create a Distribution Note containing: title, recipient group (simulated, e.g., "فريق الحفظ الرقمي"), content summary, priority, linked Items or Reports, and distribution date.
2. WHEN a Distribution Note is saved, THE Platform SHALL persist it in localStorage, display it in a distribution log, and label it "بيانات محاكاة — لم يُرسل فعلياً".
3. THE Platform SHALL display a Distribution Log listing all Distribution Notes with: title, recipient group, date, priority, and linked items count.
4. THE Platform SHALL allow the user to filter the Distribution Log by recipient group and date range.
5. THE Platform SHALL allow the user to export a Distribution Note as a formatted printable HTML page via the browser print dialog, with RTL layout and Arabic typography.
6. IF no Items or Reports are linked when saving a Distribution Note, THEN THE Platform SHALL display a warning but SHALL still allow saving the record.

---

### Requirement 11: تطوير وحدة التقارير المعلوماتية

**User Story:** بوصفي مسؤول يقظة، أريد إنشاء تقارير منظمة من المواد والتنبيهات المحفوظة، كي أقدم ملخصات مؤسسية موثقة وقابلة للطباعة.

#### Acceptance Criteria

1. THE Platform SHALL allow the user to generate a Report by selecting: title, watch topic, time period (from–to dates), and optional linked Items and Alerts.
2. WHEN a Report is generated, THE Platform SHALL build a structured document containing: executive summary, key findings (minimum 3), observed trends, recommendations (minimum 2), and references to linked Items and Sources.
3. THE Platform SHALL display a full-page print-ready preview of the Report with RTL layout, Arabic headings styled in dark academic blue, and a "تقرير تجريبي — محاكاة" disclaimer header.
4. WHEN the user triggers "طباعة / حفظ PDF", THE Platform SHALL open the browser print dialog with print-optimised CSS applied (hiding sidebar, navigation, and buttons).
5. THE Platform SHALL save each generated Report in localStorage and display a Reports History list showing: title, topic, date, and item count.
6. THE Platform SHALL allow the user to reopen any previously generated Report from the history list.
7. THE Platform SHALL include at least two pre-loaded simulated Reports in the Reports History, labelled "بيانات محاكاة".

---

### Requirement 12: وحدة تقييم فعالية اليقظة (جديدة)

**User Story:** بوصفي مدير مكتبة أو أرشيف، أريد قياس فعالية منظومة اليقظة المعلوماتية بمؤشرات واضحة، كي أتخذ قرارات مبنية على الأدلة بشأن تطوير الممارسة.

#### Acceptance Criteria

1. THE Platform SHALL display an Effectiveness Dashboard containing the following indicators, all derived from localStorage data: total Items monitored, Items per active Source (average), percentage of Items that reached analysis, percentage of Alerts resolved, number of Reports generated per month, and coverage rate per Information Need.
2. THE Platform SHALL render each indicator as a visual card with: current value, trend direction (↑ / ↓ / →), and a brief interpretive label.
3. THE Platform SHALL display a bar chart showing the distribution of Items by Watch Domain for the current dataset.
4. THE Platform SHALL display a line chart showing the volume of Items added over the last 30 days, grouped by week.
5. THE Platform SHALL allow the user to export the Effectiveness Dashboard data as a JSON file containing all indicator values and their computation timestamps.
6. THE Platform SHALL display a qualitative assessment section with pre-defined evaluation dimensions: relevance (الصلة), timeliness (التوقيت), coverage (التغطية), and usability (قابلية الاستخدام), each rated on a 1–5 simulated scale with a written justification.
7. WHEN the dataset is insufficient to compute a meaningful trend (fewer than 5 Items), THE Platform SHALL display the message "البيانات غير كافية للتحليل الاتجاهي" instead of a trend arrow.

---

### Requirement 13: سيناريو العرض التجريبي الكامل (Demo Scenario)

**User Story:** بوصفي مقدّمًا للمنصة في سياق أكاديمي، أريد تشغيل سيناريو عرض تجريبي متكامل يغطي الدورة الكاملة للبيانات، كي أوضح للجمهور كيفية عمل منظومة اليقظة المعلوماتية من البداية إلى النهاية.

#### Acceptance Criteria

1. THE Platform SHALL provide a "تشغيل العرض التجريبي" button accessible from the Command Center and the sidebar.
2. WHEN the demo is triggered, THE Platform SHALL execute the following stages sequentially with a minimum 1.5-second visible pause between stages, displaying a progress indicator:
   - المرحلة 1: تحديد احتياج معلوماتي (مؤسسة أرشيف — الحفظ الرقمي)
   - المرحلة 2: تشغيل رصد تجريبي على مصدر نشط
   - المرحلة 3: ظهور مواد جديدة مرتبطة بالمصدر والاحتياج
   - المرحلة 4: تحليل مادة وتصنيفها (أهمية عالية)
   - المرحلة 5: اكتشاف إشارة استراتيجية ورفعها
   - المرحلة 6: إطلاق تنبيه مبكر مرتبط بالمادة
   - المرحلة 7: توليد تقرير وتوصيات
3. WHEN the demo completes, THE Platform SHALL display a summary panel listing all created/updated records with links to their detail views.
4. THE Platform SHALL label every record and output produced during the demo with both "بيانات محاكاة" and "عرض تجريبي" badges.
5. THE Platform SHALL allow the user to cancel the demo at any stage without corrupting existing data.
6. THE Platform SHALL prevent starting a second demo instance while one is already running and display the message "السيناريو يعمل بالفعل."

---

### Requirement 14: البيانات التجريبية المترابطة (Archive Institution Scenario)

**User Story:** بوصفي مستخدمًا للنموذج التجريبي، أريد بيانات تجريبية متناسقة ومترابطة تعكس سيناريو مؤسسة أرشيف حقيقي، كي يكون العرض التجريبي ذا مصداقية أكاديمية.

#### Acceptance Criteria

1. THE Platform SHALL pre-load the following simulated entities that are cross-referenced by shared identifiers:
   - 3 Watch Domains: الحفظ الرقمي، الذكاء الاصطناعي في المكتبات، معايير الميتاداتا
   - 5 Information Needs linked to those domains
   - 5 Interest Profiles linked to those needs
   - 6 Sources (مجلة، مستودع، موقع مؤسسي × 2، شبكة مهنية، خلاصة RSS)
   - 15 Items each linked to a Source, Need, Domain, and topic
   - 5 Analyses linked to Items with status "تم تحليلها"
   - 4 Alerts linked to Items with high importance analyses
   - 2 Reports referencing Items and Alerts
   - 2 Distribution Notes referencing Reports
2. THE Platform SHALL display the string "بيانات محاكاة" as a visible badge on every pre-loaded record in every view.
3. THE Platform SHALL restore the full pre-loaded dataset when the user triggers "إعادة البيانات التجريبية", overwriting any modified localStorage state.
4. WHEN the Platform initialises and localStorage contains no data, THE Platform SHALL automatically load the pre-loaded dataset.

---

### Requirement 15: الحفظ المحلي والبنية التقنية

**User Story:** بوصفي مستخدمًا، أريد أن تُحفظ جميع تغييراتي تلقائياً في المتصفح وتُستعاد عند العودة، كي لا أفقد عملي بين الجلسات.

#### Acceptance Criteria

1. THE Platform SHALL automatically save all changes to localStorage within 500ms of any create, update, or delete operation on any record.
2. WHEN the Platform loads, THE Platform SHALL restore all records from localStorage if data exists, or load the pre-loaded dataset if localStorage is empty.
3. THE Platform SHALL allow the user to export a full JSON snapshot of all localStorage data via the "تصدير نسخة البيانات المحلية" action.
4. THE Platform SHALL allow the user to export filtered Item records as a CSV file via the "تصدير CSV" action in the Items view.
5. THE Platform SHALL handle localStorage quota exceeded errors gracefully by displaying the message "تعذر الحفظ: مساحة التخزين ممتلئة. صدّر نسخة احتياطية وأعد البيانات التجريبية." without crashing.
6. THE Platform SHALL not make any network requests to external URLs, RSS feeds, or APIs at any time during normal operation or demo mode.
7. THE Platform SHALL pass HTML5 validity checks with zero critical errors.
8. THE Platform SHALL render correctly in the latest stable versions of Chrome, Firefox, and Safari on desktop.

---

### Requirement 16: إمكانية الوصول والتوطين

**User Story:** بوصفي مستخدمًا، أريد واجهة عربية RTL كاملة مع دعم اختياري للفرنسية والإنجليزية، كي تخدم جمهورًا متعدد اللغات في السياقات المغاربية والأكاديمية الدولية.

#### Acceptance Criteria

1. THE Platform SHALL render the full interface in Arabic RTL layout by default, with `dir="rtl"` and `lang="ar"` set on the HTML element.
2. THE Platform SHALL allow the user to switch the interface language to French or English via a language toggle in the header, applying the change immediately without a page reload.
3. WHEN the language is switched, THE Platform SHALL update all UI labels, button text, placeholder text, and system messages to the selected language while preserving all existing data records.
4. THE Platform SHALL maintain correct RTL text flow for Arabic and switch to LTR for English and French without layout breakage.
5. THE Platform SHALL apply `prefers-reduced-motion: reduce` media query to disable non-essential animations when the user has requested reduced motion.
6. THE Platform SHALL provide `aria-label` attributes on all icon-only buttons and navigation items.
7. THE Platform SHALL ensure all form inputs have associated `<label>` elements or `aria-label` attributes.
