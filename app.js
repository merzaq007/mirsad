/* MIRṢĀD — مِرْصَاد | منظومة اليقظة المعلوماتية v4.0
   HTML/CSS/JS خالص · SPA · RTL · localStorage
   تصميم وتطوير: عبد الرزاق بوضلعة */

'use strict';

// ============================================================
// ICONS
// ============================================================
const ICON = {
  radar:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5.4"/><path d="m12 12 6.4-6.4M12 3v2M21 12h-2M12 21v-2M3 12h2"/><circle cx="12" cy="12" r="1.2" fill="currentColor"/></svg>',
  grid:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="3.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.5"/></svg>',
  inbox:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M4 4.5h16l1 11.3a2 2 0 0 1-2 2.2H5a2 2 0 0 1-2-2.2L4 4.5Z"/><path d="M3.5 13.5h5l1.2 2.3h4.6l1.2-2.3h5M8 8h8"/></svg>',
  file:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M6 3.5h8l4 4v13H6z"/><path d="M14 3.5v4h4M9 12h6M9 15.5h6"/></svg>',
  analysis:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M4 19V5M4 19h17M8 15l3-4 3 2 5-7"/><circle cx="19" cy="6" r="1.5"/></svg>',
  target:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5.5"/><circle cx="12" cy="12" r="2"/><path d="m13.5 10.5 5-5"/></svg>',
  report:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M4 19.5V4.5M4 19.5h17"/><rect x="7" y="11" width="3" height="6" rx=".7"/><rect x="12" y="7" width="3" height="10" rx=".7"/><rect x="17" y="9" width="3" height="8" rx=".7"/></svg>',
  search:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="10.5" cy="10.5" r="6.8"/><path d="m15.5 15.5 5 5"/></svg>',
  bell:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/></svg>',
  play:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.8c0-.8.9-1.3 1.6-.9l11.1 7.2a1.1 1.1 0 0 1 0 1.8L8.6 20.1c-.7.5-1.6 0-1.6-.9V4.8Z"/></svg>',
  plus:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14M5 12h14"/></svg>',
  spark:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="m12 2.8 1.8 6.1 6.1 1.8-6.1 1.8-1.8 6.1-1.8-6.1-6.1-1.8 6.1-1.8L12 2.8Z"/><path d="m19 16 .8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16Z"/></svg>',
  archive:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M3 5h18l-1 4H4L3 5Z"/><path d="M5 9v11h14V9M9 13h6"/></svg>',
  building:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M4 20V7l8-4 8 4v13M2.5 20h19M8 9v2M12 9v2M16 9v2M8 14v2M12 14v2M16 14v2"/></svg>',
  bookmark:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M6 4.5A1.5 1.5 0 0 1 7.5 3h9A1.5 1.5 0 0 1 18 4.5V21l-6-4-6 4V4.5Z"/></svg>',
  eye:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M2.5 12s3.2-6.5 9.5-6.5 9.5 6.5 9.5 6.5-3.2 6.5-9.5 6.5-9.5-6.5-9.5-6.5Z"/><circle cx="12" cy="12" r="2.5"/></svg>',
  shield:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 3 20 6v5.5c0 4.7-3.4 7.8-8 9.5-4.6-1.7-8-4.8-8-9.5V6l8-3Z"/><path d="m8.5 12 2.3 2.3 4.8-5"/></svg>',
  clock:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.4 2"/></svg>',
  download:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 3v12M7 10l5 5 5-5M4 20h16"/></svg>',
  print:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M7 8V3.5h10V8M6 17H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><path d="M7 14h10v7H7zM18 11h.01"/></svg>',
  refresh:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M20 7v5h-5M4 17v-5h5"/><path d="M5.6 9A7 7 0 0 1 18 6l2 6M4 12l2 6a7 7 0 0 0 12.4-3"/></svg>',
  more:'<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="5" cy="12" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="19" cy="12" r="1.5"/></svg>',
  close:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="m6 6 12 12M18 6 6 18"/></svg>',
  check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="m5 12.5 4.5 4L19 7"/></svg>',
  external:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M13 5h6v6M19 5l-9 9"/><path d="M18 13v5a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>',
  menu:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
  edit:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.1 2.1 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5Z"/></svg>',
  trash:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6"/></svg>'
};

// ============================================================
// I18N — قاموس ثلاثي اللغات
// ============================================================
const I = {
  ar: {
    appName:'مِرْصَاد',appSub:'منظومة اليقظة المعلوماتية',prototype:'نموذج تجريبي',
    demoDisclaimer:'البيانات والمخرجات محاكاة محلية للعرض الأكاديمي — لا يوجد اتصال خارجي أو ذكاء اصطناعي حقيقي.',
    simulatedData:'بيانات محاكاة',demoLabel:'عرض تجريبي',
    navOverview:'لوحة القيادة',navCycle:'دورة اليقظة',
    navNeeds:'إدارة الاحتياجات المعلوماتية',navNeedsList:'الاحتياجات المعلوماتية',
    navDomains:'مجالات اليقظة',navProfiles:'ملفات الاهتمام',
    navSources:'إدارة مصادر المعلومات',navSourcesList:'مصادر المعلومات',
    navSourcesClass:'تصنيف المصادر',navSourcesStatus:'متابعة حالة المصادر',
    navMonitoring:'الرصد والمعالجة',navRecords:'المواد المرصودة',
    navReview:'مراجعة وانتقاء',navAnalysis:'التحليل والتلخيص',
    navAlerts:'متابعة المستجدات',navAlertsList:'التنبيهات والمستجدات',
    navPriority:'المواد ذات الأولوية',navRelated:'المعلومات المرتبطة',
    navPublication:'النشر والاستفادة',navReports:'التقارير المعلوماتية',
    navDistributions:'توزيع المعلومات',navArchive:'الأرشيف المعلوماتي',
    navEvaluation:'التقييم',navEffectiveness:'تقييم فعالية اليقظة',
    search:'ابحث في المواد والمصادر والاحتياجات…',startDemo:'تشغيل العرض التجريبي',
    profile:'فريق اليقظة',profileSub:'نموذج تجريبي أكاديمي',
    exportData:'تصدير البيانات المحلية',resetData:'إعادة البيانات التجريبية',
    close:'إغلاق',cancel:'إلغاء',save:'حفظ',add:'إضافة',edit:'تعديل',delete:'حذف',
    all:'الكل',view:'عرض',details:'التفاصيل',back:'رجوع',
    // Needs
    needsTitle:'الاحتياجات المعلوماتية',needsSub:'تعريف وإدارة الاحتياجات المعلوماتية المؤسسية قبل بدء الرصد.',
    addNeed:'إضافة احتياج جديد',editNeed:'تعديل الاحتياج',needTitle:'عنوان الاحتياج',
    needDesc:'وصف الاحتياج',needPriority:'درجة الأولوية',needResponsible:'الجهة أو المسؤول',
    needDomain:'مجال اليقظة',needKeywords:'الكلمات المفتاحية',needStartDate:'تاريخ البداية',
    needCoverage:'حالة التغطية',coverageNone:'لم تُغطَّ',coveragePartial:'تغطية جزئية',
    coverageFull:'مُغطاة بالكامل',
    priorityHigh:'عالية',priorityMedium:'متوسطة',priorityLow:'منخفضة',
    // Domains
    domainsTitle:'مجالات اليقظة',domainsSub:'تعريف المجالات الموضوعية التي تُنظَّم تحتها الاحتياجات والمصادر.',
    addDomain:'إضافة مجال',editDomain:'تعديل المجال',domainName:'اسم المجال',domainDesc:'وصف المجال',domainColor:'لون المجال',
    domainNameRequired:'اسم المجال مطلوب (بالعربية)',domainNamePlaceholder:'مثال: الحفظ الرقمي',
    domainDescPlaceholder:'وصف موجز للمجال الموضوعي',
    confirmDeleteDomain:'هل تريد حذف المجال "{name}"؟',
    domainHasLinks:'المجال مرتبط بـ {needs} احتياج و{sources} مصدر و{items} مادة. سيتم إزالة هذه الارتباطات.',
    manageDomainsList:'جدول المجالات مع خيارات الإدارة',
    domainsOverview:'نظرة عامة على المجالات',
    domainStatistics:'إحصائيات ومعلومات تفصيلية',
    list:'قائمة',cards:'بطاقات',
    // Profiles
    profilesTitle:'ملفات الاهتمام',profilesSub:'تفصيل أسئلة اليقظة ومعايير المتابعة لكل احتياج.',
    addProfile:'إضافة ملف اهتمام',profileNeed:'الاحتياج المرتبط',
    profileQuestions:'أسئلة اليقظة',profileCriteria:'معايير الرصد',profileKeyTerms:'المصطلحات المفتاحية',
    // Sources
    sourcesTitle:'مصادر المعلومات',sourcesSub:'بطاقات المصادر والرصد التجريبي — لا يتم الاتصال بالروابط فعلياً.',
    addSource:'إضافة مصدر',sourceName:'اسم المصدر',sourceUrl:'رابط المصدر',
    sourceType:'نوع المصدر',sourceDomain:'المجالات المرتبطة',sourceDesc:'الوصف',
    sourceFreq:'وتيرة الرصد',sourceStatus:'حالة المصدر',
    active:'نشط',paused:'متوقف',error:'به خطأ',
    lastCheck:'آخر تحقق',never:'لم يُشغَّل',itemsCount:'مواد',
    monitorSource:'تشغيل رصد تجريبي',changeState:'تغيير الحالة',
    sourceAdded:'أُضيف المصدر محلياً.',sourceDuplicate:'يوجد مصدر بهذا الرابط بالفعل.',
    invalidUrl:'الرابط غير صالح — يجب أن يبدأ بـ http أو https.',
    monitorDone:'اكتمل الرصد: أُضيفت {added} مادة وكُشف {dup} مكررًا.',
    monitorPaused:'المصدر متوقف. غيِّر حالته إلى نشط أولاً.',
    // Records / Items
    recordsTitle:'المواد المرصودة',recordsSub:'جميع المواد المرصودة مع البحث والتصفية والفرز.',
    searchRecords:'ابحث في العنوان أو المصدر أو النص أو الوسوم…',
    topic:'الموضوع',source:'المصدر',status:'الحالة',dateRange:'الفترة',
    sort:'الترتيب',allTopics:'كل الموضوعات',allSources:'كل المصادر',
    allStates:'كل الحالات',allDates:'كل التواريخ',
    newest:'الأحدث',oldest:'الأقدم',prioritySort:'الأولوية',
    savedOnly:'المحفوظة فقط',selectAll:'تحديد الكل',
    selected:'محدد',markWatching:'قيد المتابعة',markReviewed:'تمت المعالجة',
    exportCsv:'تصدير CSV',resetFilters:'مسح المرشحات',
    noRecords:'لا توجد مواد مطابقة',noRecordsSub:'غيّر مصطلحات البحث أو المرشحات.',
    openDetails:'التفاصيل',saveItem:'حفظ',unsaveItem:'إزالة من المحفوظات',
    statusNew:'جديدة',statusWatching:'قيد الدراسة',statusAnalyzing:'تم تحليلها',statusReviewed:'تمت المعالجة',
    // Review Queue
    reviewTitle:'مراجعة وانتقاء المعلومات',reviewSub:'مراجعة المواد الجديدة وقبول أو رفض أو تأجيل كل منها.',
    acceptAnalyze:'قبول وتحليل',archiveItem:'أرشفة',ignoreItem:'تجاهل',
    addNote:'إضافة ملاحظة…',reviewNote:'ملاحظة المراجعة',
    reviewEmpty:'طابور المراجعة فارغ — جميع المواد تمت معالجتها.',
    // Analysis
    analysisTitle:'مختبر التحليل والتلخيص',analysisSub:'توليد قالب تحليل تجريبي لأي مادة — لا يتصل بنموذج ذكاء اصطناعي.',
    selectRecord:'اختر مادة لتحليلها',runAnalysis:'تشغيل التحليل التجريبي',
    analysisReady:'نتيجة تحليل تجريبية',importance:'الأهمية المعلوماتية',
    analysisReason:'أسباب التقييم',executiveSummary:'الملخص التنفيذي',
    keywords:'الكلمات المفتاحية',mainTopic:'الموضوع الرئيسي والفرعي',
    entities:'الجهات والأشخاص والتقنيات',nature:'طبيعة المعلومة',
    institutionImpact:'الأهمية للمؤسسة',potentialImpact:'التأثير المحتمل',
    evidence:'الدليل والمصدر',analysisNone:'لم تُحلَّل هذه المادة بعد',
    high:'مرتفعة',medium:'متوسطة',low:'منخفضة',
    // Alerts
    alertsTitle:'التنبيهات والمستجدات',alertsSub:'إشارات استراتيجية مرتبطة بمصادرها وموادها.',
    alertReason:'سبب التنبيه',eventType:'نوع الإشارة',impact:'الأثر المحتمل',
    followup:'المتابعة المقترحة',alertState:'حالة التنبيه',
    newAlert:'جديد',investigating:'قيد الدراسة',resolved:'تمت المعالجة',
    createAlert:'إنشاء تنبيه من المادة',noAlerts:'لا توجد تنبيهات بعد',
    alertCreated:'أُنشئ التنبيه.',
    // Distributions
    distributionsTitle:'توزيع المعلومات',distributionsSub:'توجيه ملخصات المعلومات إلى الجهات المعنية — محاكاة.',
    addDistribution:'إضافة ملاحظة توزيع',distTitle:'عنوان ملاحظة التوزيع',
    distGroup:'الفريق أو الجهة المستلمة',distSummary:'ملخص المحتوى',
    distPriority:'الأولوية',distItems:'المواد المرتبطة',distReports:'التقارير المرتبطة',
    distDate:'تاريخ التوزيع',notSent:'بيانات محاكاة — لم يُرسَل فعلياً',
    // Reports
    reportsTitle:'التقارير المعلوماتية',reportsSub:'إنشاء تقارير من المواد والتنبيهات المحفوظة.',
    createReport:'إنشاء تقرير',reportTitle:'عنوان التقرير',reportTopic:'موضوع اليقظة',
    period:'الفترة الزمنية',reportPreview:'معاينة التقرير',summary:'الملخص التنفيذي',
    findings:'أهم المعلومات والنتائج',trends:'الاتجاهات الملحوظة',
    recommendation:'التوصيات',references:'المصادر والمراجع',
    exportPdf:'طباعة / حفظ PDF',noReport:'لا يوجد تقرير للمعاينة',
    reportSaved:'تم إنشاء التقرير.',
    reportDisclaimer:'تقرير تجريبي — المحتوى محاكاة للمناقشة الأكاديمية.',
    reportsHistory:'التقارير المحفوظة',generatedAt:'تاريخ الإنشاء',
    // Effectiveness
    effectivenessTitle:'تقييم فعالية اليقظة المعلوماتية',
    effectivenessSub:'مؤشرات مشتقة من بيانات مساحة العمل الحالية.',
    kpiItems:'المواد المرصودة',kpiSources:'مصادر نشطة',kpiPending:'بانتظار التحليل',
    kpiAlerts:'تنبيهات جديدة',kpiNeeds:'احتياجات مسجلة',kpiReports:'تقارير منشأة',
    kpiCoverage:'معدل التغطية',kpiAnalysisRate:'معدل التحليل',
    trendInsufficient:'البيانات غير كافية للتحليل الاتجاهي',
    // Cycle
    cycleTitle:'دورة اليقظة المعلوماتية',cycleSub:'المراحل المتكاملة من تحديد الاحتياج إلى التقييم.',
    // Dashboard
    overviewTitle:'لوحة القيادة',overviewSub:'صورة مترابطة للمشهد المعلوماتي المؤسسي.',
    lastItems:'آخر المواد المرصودة',activeAlerts:'التنبيهات النشطة',
    quickActions:'إجراءات سريعة',demoCycle:'دورة اليقظة',
    // Misc
    noSource:'لا توجد مصادر بعد',noSourceSub:'أضف مصدراً تجريبياً.',
    startHere:'إضافة أول مصدر',
    loading:'جارٍ التحميل…',errorMsg:'حدث خطأ. تحقق من المدخلات.',
    saved:'تم الحفظ.',statusUpdated:'تم تحديث الحالة.',
    analysisGenerated:'أُنشئ قالب التحليل التجريبي.',
    csvReady:'ملف CSV جاهز.',jsonReady:'تم تصدير البيانات.',
    resetConfirm:'إعادة البيانات التجريبية؟ ستُحذف جميع التغييرات المحفوظة.',
    resetDone:'أعيدت البيانات التجريبية.',
    relatedItems:'مواد في نفس الموضوع',processingHistory:'سجل المعالجة',
    noDescription:'لم يُضَف وصف.',scopeRequired:'أدخل مجال الرصد.',
    noSignal:'لا توجد إشارات كافية',changeLanguage:'لغة الواجهة',
    demoProgress:'دورة العرض التجريبي',demoRunning:'جارٍ تنفيذ السيناريو…',
    demoComplete:'اكتمل السيناريو التجريبي',demoStop:'إيقاف العرض',
    demoStarted:'بدأ السيناريو. جميع المراحل محاكاة محلية.',demoAlready:'السيناريو يعمل بالفعل.',
    stageScope:'تحديد الاحتياج المعلوماتي',stageMonitor:'تشغيل الرصد المحاكى',
    stageCollect:'ظهور مواد جديدة',stageAnalyze:'تحليل وتصنيف المادة',
    stageSignal:'اكتشاف إشارة استراتيجية',stageAlert:'إطلاق التنبيه المبكر',
    stageReport:'توليد التقرير والتوصيات',
    // Topics
    topicPreservation:'الحفظ الرقمي',topicAI:'الذكاء الاصطناعي',
    topicKnowledge:'إدارة المعرفة',topicMetadata:'معايير الميتاداتا',
    topicOpen:'الوصول المفتوح',topicDigitalization:'الرقمنة',
    // Signal types
    kindPolicy:'سياسة أو معيار',kindTechnology:'تحول تقني',
    kindContinuity:'استمرارية وحفظ',kindAccess:'إتاحة وخدمات',
    // Recommendations
    recOne:'إجراء مراجعة خبراء لسياسة الحفظ والاستعادة الرقمية.',
    recTwo:'تقييم توافق الميتاداتا قبل توسيع أي تكامل تقني.',
    recThree:'مراجعة بشرية لأي أداة ذكاء اصطناعي قبل اعتمادها.',
    recFour:'توثيق الأدوار والأدلة قبل اتخاذ قرار أو تخصيص موارد.',
    scoreWhyHigh:'أهمية مرتفعة لتأثيرها المحتمل على السياسات أو استمرارية الإتاحة.',
    scoreWhyMedium:'صلة عملية بعمليات المكتبة أو الأرشيف، مع أثر يحتاج إلى التحقق.',
    scoreWhyLow:'إشارة مفيدة للمراقبة، دون دليل حالي على أثر عاجل.',
    // Archive
    archiveTitle:'الأرشيف المعلوماتي',archiveSub:'المواد التي تمت معالجتها ومراجعتها.',
    // Priority
    priorityItemsTitle:'المواد ذات الأولوية',priorityItemsSub:'مواد بأهمية مرتفعة لم يُنشأ لها تنبيه بعد.',
    // Related
    relatedTitle:'المعلومات المرتبطة',relatedSub:'تجميع المواد حسب الموضوع والمصدر.',
    // Source classification
    sourceClassTitle:'تصنيف المصادر',sourceClassSub:'المصادر مجمعة حسب النوع.',
    sourceStatusTitle:'متابعة حالة المصادر',sourceStatusSub:'حالة كل مصدر مع إمكانية التحديث.',
    // Notifications
    notifications:'الإشعارات',markAllRead:'تعليم الكل كمقروء',noNotifications:'لا توجد إشعارات جديدة',
    // DSM
    dsmTitle:'خريطة الطلب والعرض المعلوماتي',dsmSub:'ربط الاحتياجات بالمصادر والمواد المتاحة.',
    noItems:'لا توجد مواد',items:'مواد',
    // Profile menu
    workspaceInfo:'معلومات مساحة العمل',
    hours:'ساعة',min:'دقيقة',date:'التاريخ',priority:'الأولوية',
    allStatus:'جميع الحالات',dateFrom:'من',dateTo:'إلى',
    noAnalysis:'لم يُجرَ تحليل بعد',
    confirmOverwrite:'يوجد تحليل سابق. هل تريد الكتابة فوقه؟'
  }
};
// Add French and English as aliases (simplified — same keys, translated values)
I.fr = { ...I.ar,
  appName:'MIRṢĀD', appSub:'Système de veille informationnelle', prototype:'Prototype',
  demoDisclaimer:'Données simulées localement ; aucune connexion externe ni IA réelle.',
  simulatedData:'Simulation', demoLabel:'Démo',
  navOverview:'Tableau de bord', navCycle:'Cycle de veille',
  navNeeds:'Gestion des besoins', navNeedsList:'Besoins informationnels',
  navDomains:'Domaines de veille', navProfiles:'Profils d\'intérêt',
  navSources:'Gestion des sources', navSourcesList:'Sources d\'information',
  navSourcesClass:'Classification', navSourcesStatus:'Suivi des sources',
  navMonitoring:'Surveillance', navRecords:'Éléments surveillés',
  navReview:'Révision et sélection', navAnalysis:'Analyse et résumé',
  navAlerts:'Alertes', navAlertsList:'Alertes et actualités',
  navPriority:'Éléments prioritaires', navRelated:'Informations liées',
  navPublication:'Publication', navReports:'Rapports de veille',
  navDistributions:'Distribution', navArchive:'Archive informationnelle',
  navEvaluation:'Évaluation', navEffectiveness:'Efficacité de la veille',
  startDemo:'Lancer la démo', active:'Actif', paused:'En pause', error:'Erreur',
  high:'Élevée', medium:'Moyenne', low:'Faible',
  statusNew:'Nouveau', statusWatching:'À étudier', statusAnalyzing:'Analysé', statusReviewed:'Traité'
};
I.en = { ...I.ar,
  appName:'MIRṢĀD', appSub:'Information vigilance platform', prototype:'Prototype',
  demoDisclaimer:'Data and outputs are locally simulated; no external connection or real AI.',
  simulatedData:'Simulated', demoLabel:'Demo',
  navOverview:'Dashboard', navCycle:'Intelligence Cycle',
  navNeeds:'Information Needs Mgmt', navNeedsList:'Information Needs',
  navDomains:'Watch Domains', navProfiles:'Interest Profiles',
  navSources:'Source Management', navSourcesList:'Information Sources',
  navSourcesClass:'Classification', navSourcesStatus:'Source Status',
  navMonitoring:'Monitoring', navRecords:'Monitored Items',
  navReview:'Review Queue', navAnalysis:'Analysis Lab',
  navAlerts:'Updates Monitoring', navAlertsList:'Alerts & Updates',
  navPriority:'Priority Items', navRelated:'Related Information',
  navPublication:'Publication', navReports:'Intelligence Reports',
  navDistributions:'Distribution', navArchive:'Information Archive',
  navEvaluation:'Evaluation', navEffectiveness:'Effectiveness Assessment',
  startDemo:'Run Demo Scenario', active:'Active', paused:'Paused', error:'Error',
  high:'High', medium:'Medium', low:'Low',
  statusNew:'New', statusWatching:'Under Review', statusAnalyzing:'Analyzed', statusReviewed:'Handled'
};

// ============================================================
// NAV STRUCTURE — هيكل القائمة الجانبية
// ============================================================
const NAV_STRUCTURE = [
  { id:'main-section', label:'navOverview', icon:'grid', items:[
    { id:'overview', label:'navOverview', icon:'radar' },
    { id:'cycle', label:'navCycle', icon:'refresh' }
  ]},
  { id:'needs-section', label:'navNeeds', icon:'target', items:[
    { id:'needs-list', label:'navNeedsList', icon:'inbox' },
    { id:'domains', label:'navDomains', icon:'archive' },
    { id:'profiles', label:'navProfiles', icon:'bookmark' }
  ]},
  { id:'sources-section', label:'navSources', icon:'building', items:[
    { id:'sources', label:'navSourcesList', icon:'building' },
    { id:'sources-classification', label:'navSourcesClass', icon:'archive' },
    { id:'sources-status', label:'navSourcesStatus', icon:'clock' }
  ]},
  { id:'monitoring-section', label:'navMonitoring', icon:'radar', items:[
    { id:'records', label:'navRecords', icon:'inbox' },
    { id:'review-queue', label:'navReview', icon:'check' },
    { id:'analysis', label:'navAnalysis', icon:'analysis' }
  ]},
  { id:'alerts-section', label:'navAlerts', icon:'bell', items:[
    { id:'alerts', label:'navAlertsList', icon:'bell' },
    { id:'priority-items', label:'navPriority', icon:'spark' },
    { id:'related-info', label:'navRelated', icon:'eye' }
  ]},
  { id:'publication-section', label:'navPublication', icon:'report', items:[
    { id:'reports', label:'navReports', icon:'report' },
    { id:'distributions', label:'navDistributions', icon:'download' },
    { id:'archive', label:'navArchive', icon:'archive' }
  ]},
  { id:'evaluation-section', label:'navEvaluation', icon:'analysis', items:[
    { id:'effectiveness', label:'navEffectiveness', icon:'spark' }
  ]}
];

// ============================================================
// SEED DATA — البيانات التجريبية المترابطة
// ============================================================
function nowISO(offsetDays = 0) {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  return d.toISOString();
}
function pastISO(daysAgo) { return nowISO(-daysAgo); }

function makeSeed() {
  const domains = [
    { id:'dom-1', name:{ar:'الحفظ الرقمي',fr:'Préservation numérique',en:'Digital Preservation'},
      description:{ar:'متابعة معايير وممارسات الحفظ الرقمي طويل المدى.',fr:'Suivi des normes de préservation numérique à long terme.',en:'Monitoring digital preservation standards and practices.'},
      color:'#2A7F6F', createdAt:pastISO(90), synthetic:true },
    { id:'dom-2', name:{ar:'الذكاء الاصطناعي في المكتبات',fr:'IA en bibliothèques',en:'AI in Libraries'},
      description:{ar:'رصد تطبيقات الذكاء الاصطناعي في المكتبات والأرشيف.',fr:'Surveillance des applications IA en bibliothèques et archives.',en:'Monitoring AI applications in libraries and archives.'},
      color:'#1A3A5C', createdAt:pastISO(85), synthetic:true },
    { id:'dom-3', name:{ar:'معايير الميتاداتا',fr:'Standards de métadonnées',en:'Metadata Standards'},
      description:{ar:'متابعة تطور معايير وصف المعلومات والميتاداتا.',fr:'Suivi de l\'évolution des normes de description et de métadonnées.',en:'Tracking metadata description standards evolution.'},
      color:'#7C3AED', createdAt:pastISO(80), synthetic:true }
  ];

  const needs = [
    { id:'need-1', domainIds:['dom-1'],
      title:{ar:'رصد معايير OAIS وتطبيقاتها',fr:'Suivi des normes OAIS et leurs applications',en:'Monitoring OAIS Standards and Applications'},
      description:{ar:'متابعة أحدث تطورات معيار OAIS (نظام المعلومات الأرشيفي المفتوح) وتطبيقاته في مؤسسات الأرشيف.',fr:'Suivi des derniers développements du standard OAIS et ses applications.',en:'Following latest developments of the OAIS standard and its institutional applications.'},
      priority:'عالية', responsible:{ar:'وحدة الأرشيف الرقمي',fr:'Unité archives numériques',en:'Digital Archives Unit'},
      keywords:['OAIS','حفظ','معايير','أرشيف رقمي','استمرارية'],
      startDate:'2025-01-01', coverageStatus:'partial', createdAt:pastISO(80), synthetic:true },
    { id:'need-2', domainIds:['dom-2'],
      title:{ar:'متابعة أدوات الذكاء الاصطناعي للفهرسة',fr:'Suivi des outils IA pour l\'indexation',en:'Tracking AI Tools for Cataloging'},
      description:{ar:'رصد الأدوات والتطبيقات التي تعتمد الذكاء الاصطناعي في الفهرسة وتنظيم المعلومات.',fr:'Surveiller les outils d\'IA utilisés pour le catalogage et l\'organisation de l\'information.',en:'Monitoring AI-powered cataloging and information organization tools.'},
      priority:'عالية', responsible:{ar:'قسم الفهرسة والتصنيف',fr:'Service catalogage',en:'Cataloging Department'},
      keywords:['ذكاء اصطناعي','فهرسة','تصنيف','تلقائي','NLP'],
      startDate:'2025-02-01', coverageStatus:'partial', createdAt:pastISO(75), synthetic:true },
    { id:'need-3', domainIds:['dom-3'],
      title:{ar:'تطور معايير Dublin Core والميتاداتا',fr:'Évolution des normes Dublin Core et métadonnées',en:'Evolution of Dublin Core and Metadata Standards'},
      description:{ar:'متابعة تطور مجموعات الميتاداتا ومعايير الوصف كـ Dublin Core وEAD وMARC.',fr:'Suivi de l\'évolution des schémas de métadonnées et normes de description.',en:'Tracking metadata schema evolution including Dublin Core, EAD, and MARC.'},
      priority:'متوسطة', responsible:{ar:'وحدة التوثيق والوصف',fr:'Unité description documentaire',en:'Documentation Unit'},
      keywords:['Dublin Core','EAD','MARC','ميتاداتا','وصف'],
      startDate:'2025-01-15', coverageStatus:'none', createdAt:pastISO(70), synthetic:true },
    { id:'need-4', domainIds:['dom-1'],
      title:{ar:'استراتيجيات الحفظ الرقمي طويل المدى',fr:'Stratégies de préservation numérique à long terme',en:'Long-term Digital Preservation Strategies'},
      description:{ar:'رصد الاستراتيجيات والممارسات الفضلى لضمان استمرارية الوصول إلى المحتوى الرقمي.',fr:'Surveiller les stratégies et meilleures pratiques pour assurer la continuité d\'accès au contenu numérique.',en:'Monitoring strategies and best practices for digital content accessibility continuity.'},
      priority:'متوسطة', responsible:{ar:'إدارة المركز',fr:'Direction du centre',en:'Center Management'},
      keywords:['حفظ طويل المدى','emulation','migration','PDF/A','استمرارية'],
      startDate:'2025-03-01', coverageStatus:'partial', createdAt:pastISO(60), synthetic:true },
    { id:'need-5', domainIds:['dom-1','dom-3'],
      title:{ar:'المستودعات الرقمية الموثوقة (TDR)',fr:'Dépôts numériques de confiance (TDR)',en:'Trusted Digital Repositories (TDR)'},
      description:{ar:'متابعة معايير اعتماد وتقييم المستودعات الرقمية الموثوقة كـ ISO 16363.',fr:'Suivi des normes d\'accréditation des dépôts numériques de confiance.',en:'Monitoring trusted digital repository accreditation standards including ISO 16363.'},
      priority:'منخفضة', responsible:{ar:'مجموعة عمل الجودة',fr:'Groupe de travail qualité',en:'Quality Working Group'},
      keywords:['TDR','ISO 16363','اعتماد','جودة','موثوقية'],
      startDate:'2025-04-01', coverageStatus:'none', createdAt:pastISO(50), synthetic:true }
  ];

  const profiles = [
    { id:'prof-1', needId:'need-1',
      surveillanceQuestions:[
        {ar:'ما أحدث مراجعات معيار OAIS (ISO 14721)؟',fr:'Quelles sont les dernières révisions de la norme OAIS?',en:'What are the latest revisions to the OAIS standard?'},
        {ar:'كيف تُطبّق مؤسسات الأرشيف معيار OAIS عملياً؟',fr:'Comment les archives appliquent-elles concrètement OAIS?',en:'How do archival institutions practically implement OAIS?'}
      ],
      monitoringCriteria:{ar:'المراجعات الرسمية للمعيار والمقالات العلمية والتقارير المؤسسية.',fr:'Révisions officielles du standard, articles scientifiques, rapports institutionnels.',en:'Official standard revisions, scientific articles, institutional reports.'},
      keyTerms:['OAIS','ISO 14721','Open Archival Information System','نظام المعلومات الأرشيفي','SIP DIP AIP'],
      createdAt:pastISO(78), synthetic:true },
    { id:'prof-2', needId:'need-2',
      surveillanceQuestions:[
        {ar:'ما أدوات الذكاء الاصطناعي المستخدمة في الفهرسة التلقائية؟',fr:'Quels outils IA sont utilisés pour le catalogage automatique?',en:'What AI tools are used for automated cataloging?'},
        {ar:'ما مدى دقة وموثوقية الفهرسة التلقائية؟',fr:'Quelle est la précision du catalogage automatisé?',en:'What is the accuracy of AI-based cataloging?'}
      ],
      monitoringCriteria:{ar:'الأبحاث التقنية والتجارب العملية في المكتبات.',fr:'Recherches techniques et expériences pratiques en bibliothèques.',en:'Technical research and practical library experiments.'},
      keyTerms:['ML cataloging','NLP','automated indexing','فهرسة ذكية','تصنيف تلقائي'],
      createdAt:pastISO(72), synthetic:true },
    { id:'prof-3', needId:'need-3',
      surveillanceQuestions:[
        {ar:'ما التغييرات الأخيرة في معيار Dublin Core؟',fr:'Quels sont les changements récents dans Dublin Core?',en:'What are recent changes to Dublin Core?'},
        {ar:'كيف تتكامل الميتاداتا مع تقنيات الويب الدلالي؟',fr:'Comment les métadonnées s\'intègrent au web sémantique?',en:'How do metadata standards integrate with semantic web technologies?'}
      ],
      monitoringCriteria:{ar:'توثيق المعايير والمقالات المتخصصة في علم المعلومات.',fr:'Documentation des normes et articles spécialisés en sciences de l\'information.',en:'Standard documentation and specialized library science articles.'},
      keyTerms:['Dublin Core','RDF','Linked Data','schema.org','وصف بيانات'],
      createdAt:pastISO(68), synthetic:true },
    { id:'prof-4', needId:'need-4',
      surveillanceQuestions:[
        {ar:'ما استراتيجيات الهجرة والمحاكاة الأكثر استخداماً؟',fr:'Quelles stratégies de migration et d\'émulation sont les plus utilisées?',en:'What migration and emulation strategies are most commonly used?'},
        {ar:'كيف تضمن المؤسسات استمرارية الوصول للأصول الرقمية؟',fr:'Comment les institutions garantissent-elles la continuité d\'accès aux actifs numériques?',en:'How do institutions ensure continuous access to digital assets?'}
      ],
      monitoringCriteria:{ar:'التقارير التقنية والدراسات الميدانية.',fr:'Rapports techniques et études de cas.',en:'Technical reports and case studies.'},
      keyTerms:['digital migration','emulation','format obsolescence','PDF/A','format normalization'],
      createdAt:pastISO(58), synthetic:true },
    { id:'prof-5', needId:'need-5',
      surveillanceQuestions:[
        {ar:'ما متطلبات الاعتماد وفق ISO 16363؟',fr:'Quelles sont les exigences d\'accréditation selon ISO 16363?',en:'What are the accreditation requirements under ISO 16363?'},
        {ar:'كيف يمكن تقييم موثوقية المستودع الرقمي؟',fr:'Comment évaluer la fiabilité d\'un dépôt numérique?',en:'How can digital repository trustworthiness be assessed?'}
      ],
      monitoringCriteria:{ar:'وثائق معايير ISO والأدلة التقنية.',fr:'Documents ISO et guides techniques.',en:'ISO standard documents and technical guides.'},
      keyTerms:['TDR','ISO 16363','TRAC','nestor','audit criteria'],
      createdAt:pastISO(48), synthetic:true }
  ];

  const sources = [
    { id:'src-1', name:{ar:'مجلة المكتبات والمعلومات العربية',fr:'Revue des bibliothèques et de l\'information arabes',en:'Arab Libraries and Information Journal'},
      url:'https://journals.example.org/lia', type:'journal',
      description:{ar:'مجلة علمية محكّمة متخصصة في علم المكتبات والمعلومات في العالم العربي.',fr:'Revue scientifique spécialisée en sciences de l\'information dans le monde arabe.',en:'Peer-reviewed journal specializing in library and information science in the Arab world.'},
      domainIds:['dom-1','dom-3'], status:'active', monitoringFrequency:'weekly',
      lastCheck:pastISO(2), createdAt:pastISO(85), synthetic:true },
    { id:'src-2', name:{ar:'مستودع DSpace IFLA',fr:'Dépôt DSpace IFLA',en:'IFLA DSpace Repository'},
      url:'https://repository.ifla.org/dspace', type:'repository',
      description:{ar:'المستودع الرقمي للاتحاد الدولي لجمعيات ومؤسسات المكتبات.',fr:'Dépôt numérique de la Fédération internationale des associations de bibliothèques.',en:'Digital repository of the International Federation of Library Associations.'},
      domainIds:['dom-1'], status:'active', monitoringFrequency:'weekly',
      lastCheck:pastISO(3), createdAt:pastISO(80), synthetic:true },
    { id:'src-3', name:{ar:'موقع UNESCO للتوثيق',fr:'Site UNESCO documentation',en:'UNESCO Documentation Site'},
      url:'https://www.unesco.org/documentation', type:'institution',
      description:{ar:'بوابة وثائق ومطبوعات منظمة اليونسكو المتعلقة بالمكتبات والأرشيف.',fr:'Portail de documents et publications UNESCO sur les bibliothèques et archives.',en:'UNESCO documentation portal covering libraries and archives.'},
      domainIds:['dom-2','dom-3'], status:'active', monitoringFrequency:'monthly',
      lastCheck:pastISO(7), createdAt:pastISO(75), synthetic:true },
    { id:'src-4', name:{ar:'موقع COPTR للأدوات الرقمية',fr:'Site COPTR outils numériques',en:'COPTR Digital Tools Site'},
      url:'https://coptr.digipres.org', type:'institution',
      description:{ar:'سجل أدوات الحفظ الرقمي المجتمعي — قاعدة بيانات شاملة لأدوات حفظ المحتوى الرقمي.',fr:'Registre communautaire des outils de préservation numérique.',en:'Community Owned digital Preservation Tool Registry.'},
      domainIds:['dom-1'], status:'active', monitoringFrequency:'monthly',
      lastCheck:pastISO(10), createdAt:pastISO(70), synthetic:true },
    { id:'src-5', name:{ar:'شبكة PASIG المهنية',fr:'Réseau professionnel PASIG',en:'PASIG Professional Network'},
      url:'https://pasig.org/network', type:'network',
      description:{ar:'مجموعة حفظ الأصول الرقمية للصناعة والحكومة — شبكة متخصصة في الحفظ الرقمي.',fr:'Preservation and Archiving Special Interest Group — réseau spécialisé en préservation numérique.',en:'Preservation and Archiving Special Interest Group — specialized digital preservation network.'},
      domainIds:['dom-1','dom-2'], status:'paused', monitoringFrequency:'weekly',
      lastCheck:null, createdAt:pastISO(65), synthetic:true },
    { id:'src-6', name:{ar:'خلاصة RSS المكتبات الرقمية',fr:'Flux RSS bibliothèques numériques',en:'Digital Libraries RSS Feed'},
      url:'https://dlib.org/rss/feed', type:'rss',
      description:{ar:'خلاصة آر إس إس لأحدث المقالات في مجال الذكاء الاصطناعي والميتاداتا.',fr:'Flux RSS des derniers articles sur l\'IA et les métadonnées en bibliothèques.',en:'RSS feed for latest articles on AI and metadata in digital libraries.'},
      domainIds:['dom-2','dom-3'], status:'active', monitoringFrequency:'daily',
      lastCheck:pastISO(1), createdAt:pastISO(60), synthetic:true }
  ];

  const items = [
    // dom-1: الحفظ الرقمي (6 مواد)
    { id:'item-1', sourceId:'src-2', needId:'need-1', domainId:'dom-1', topic:'preservation',
      title:{ar:'المراجعة الثالثة لمعيار OAIS: تحديثات جوهرية في نموذج المعلومات',fr:'3e révision OAIS : mises à jour majeures du modèle d\'information',en:'OAIS 3rd Revision: Major Updates to the Information Model'},
      summary:{ar:'تستعرض هذه الدراسة التحديثات الجوهرية في المراجعة الثالثة لمعيار OAIS، مع التركيز على تحسينات نموذج المعلومات وآليات الوصول.',fr:'Cette étude présente les mises à jour de la 3e révision OAIS.',en:'This study reviews major updates in the third OAIS revision.'},
      body:{ar:'يُعدّ معيار OAIS (ISO 14721) الركيزة الأساسية لتصميم مستودعات الأرشيف الرقمية. تتناول المراجعة الثالثة تحديثات جوهرية تشمل توسيع نموذج المعلومات وتوضيح آليات الحفاظ على البيانات. تُقدّم الدراسة تحليلاً مقارناً بين النسختين السابقة والحالية.',fr:'La norme OAIS constitue le fondement des archives numériques.',en:'The OAIS standard is fundamental to digital archive design.'},
      keywords:['OAIS','ISO 14721','نموذج معلومات','حفظ رقمي','مراجعة معيار'],
      priority:88, status:'analyzing', saved:false, reviewNote:null,
      signalType:'policy', syntheticUrl:'https://repository.ifla.org/dspace/item/oais-rev3',
      history:[{key:'recordCaptured',createdAt:pastISO(25)},{key:'statusUpdated',value:'analyzing',createdAt:pastISO(10)}],
      createdAt:pastISO(25), synthetic:true },
    { id:'item-2', sourceId:'src-1', needId:'need-1', domainId:'dom-1', topic:'preservation',
      title:{ar:'تقييم أداء مستودعات الأرشيف الرقمي وفق معايير ISO',fr:'Évaluation des dépôts d\'archives numériques selon les normes ISO',en:'Evaluating Digital Archive Repositories Against ISO Standards'},
      summary:{ar:'تقييم منهجي لأداء مستودعات الأرشيف الرقمي وفق المعايير الدولية.',fr:'Évaluation systématique des dépôts d\'archives numériques.',en:'Systematic evaluation of digital archive repositories against international standards.'},
      body:{ar:'تعتمد المؤسسات الأرشيفية معايير ISO 16363 وISO 14721 لتقييم جودة وموثوقية مستودعاتها الرقمية. تستعرض هذه الدراسة منهجية تقييم متكاملة.',fr:'Les institutions archivistiques s\'appuient sur ISO 16363.',en:'Archival institutions rely on ISO 16363 and 14721 for quality assessment.'},
      keywords:['ISO 16363','تقييم','مستودع رقمي','جودة','اعتماد'],
      priority:72, status:'watching', saved:true, reviewNote:null,
      signalType:'policy', syntheticUrl:'https://journals.example.org/lia/item/iso-eval',
      history:[{key:'recordCaptured',createdAt:pastISO(22)},{key:'savedToggled',createdAt:pastISO(20)}],
      createdAt:pastISO(22), synthetic:true },
    { id:'item-3', sourceId:'src-4', needId:'need-4', domainId:'dom-1', topic:'preservation',
      title:{ar:'أدوات المحاكاة في الحفظ الرقمي: مقارنة بين QEMU وBwFLA',fr:'Outils d\'émulation en préservation numérique : comparaison QEMU et BwFLA',en:'Emulation Tools in Digital Preservation: QEMU vs BwFLA Comparison'},
      summary:{ar:'مقارنة تقنية بين أبرز أدوات المحاكاة المستخدمة في الحفظ الرقمي.',fr:'Comparaison technique entre les principaux outils d\'émulation.',en:'Technical comparison of leading emulation tools for digital preservation.'},
      body:{ar:'تُعدّ المحاكاة إحدى الاستراتيجيات الأساسية للحفظ الرقمي طويل المدى، وتتيح إعادة تشغيل البرامج القديمة على البنية التحتية الحديثة.',fr:'L\'émulation est l\'une des stratégies fondamentales de préservation.',en:'Emulation is a core long-term digital preservation strategy.'},
      keywords:['emulation','QEMU','BwFLA','محاكاة','حفظ تقني'],
      priority:92, status:'analyzing', saved:false, reviewNote:null,
      signalType:'technology', syntheticUrl:'https://coptr.digipres.org/item/emulation-tools',
      history:[{key:'recordCaptured',createdAt:pastISO(18)},{key:'statusUpdated',value:'analyzing',createdAt:pastISO(8)}],
      createdAt:pastISO(18), synthetic:true },
    { id:'item-4', sourceId:'src-2', needId:'need-1', domainId:'dom-1', topic:'preservation',
      title:{ar:'تطبيق معيار OAIS في مؤسسات الأرشيف المغاربي',fr:'Application de la norme OAIS dans les archives maghrébines',en:'OAIS Standard Application in Maghrebi Archival Institutions'},
      summary:{ar:'دراسة ميدانية حول تطبيق معيار OAIS في مؤسسات الأرشيف بالمنطقة المغاربية.',fr:'Étude de terrain sur l\'application d\'OAIS dans les archives maghrébines.',en:'Field study on OAIS implementation in Maghrebi archival institutions.'},
      keywords:['OAIS','أرشيف مغاربي','تطبيق','دراسة ميدانية','شمال أفريقيا'],
      priority:65, status:'new', saved:false, reviewNote:null,
      signalType:'policy', syntheticUrl:'https://repository.ifla.org/dspace/item/oais-maghreb',
      history:[{key:'recordCaptured',createdAt:pastISO(15)}],
      createdAt:pastISO(15), synthetic:true },
    { id:'item-5', sourceId:'src-1', needId:'need-4', domainId:'dom-1', topic:'continuity',
      title:{ar:'هجرة الأصول الرقمية: تجارب وتحديات المكتبات الوطنية',fr:'Migration des actifs numériques : expériences des bibliothèques nationales',en:'Digital Asset Migration: National Library Experiences and Challenges'},
      summary:{ar:'تجارب المكتبات الوطنية في هجرة الأصول الرقمية وإدارة التقادم.',fr:'Expériences des bibliothèques nationales dans la migration d\'actifs numériques.',en:'National library experiences in digital asset migration and obsolescence management.'},
      body:{ar:'تواجه المكتبات الوطنية تحديات متزايدة في إدارة تقادم التنسيقات وضمان استمرارية الوصول للموارد الرقمية.',fr:'Les bibliothèques nationales font face à des défis croissants.',en:'National libraries face growing challenges in format obsolescence management.'},
      keywords:['هجرة رقمية','تقادم التنسيقات','PDF/A','استمرارية الوصول','مكتبة وطنية'],
      priority:75, status:'analyzing', saved:true, reviewNote:'مادة مهمة للتقرير الفصلي',
      signalType:'continuity', syntheticUrl:'https://journals.example.org/lia/item/migration-national',
      history:[{key:'recordCaptured',createdAt:pastISO(12)},{key:'savedToggled',createdAt:pastISO(10)},{key:'statusUpdated',value:'analyzing',createdAt:pastISO(5)}],
      createdAt:pastISO(12), synthetic:true },
    { id:'item-6', sourceId:'src-4', needId:'need-4', domainId:'dom-1', topic:'preservation',
      title:{ar:'دليل أدوات الحفظ الرقمي المفتوحة المصدر',fr:'Guide des outils de préservation numérique open source',en:'Guide to Open Source Digital Preservation Tools'},
      summary:{ar:'دليل شامل لأدوات الحفظ الرقمي مفتوحة المصدر المتاحة للمؤسسات.',fr:'Guide complet des outils de préservation numérique open source.',en:'Comprehensive guide to open source digital preservation tools for institutions.'},
      keywords:['أدوات مفتوحة','Archivematica','DSpace','open source','حفظ رقمي'],
      priority:58, status:'reviewed', saved:false, reviewNote:null,
      signalType:'technology', syntheticUrl:'https://coptr.digipres.org/item/oss-guide',
      history:[{key:'recordCaptured',createdAt:pastISO(30)},{key:'statusUpdated',value:'reviewed',createdAt:pastISO(20)}],
      createdAt:pastISO(30), synthetic:true },

    // dom-2: الذكاء الاصطناعي (5 مواد)
    { id:'item-7', sourceId:'src-3', needId:'need-2', domainId:'dom-2', topic:'ai',
      title:{ar:'تطبيقات GPT-4 في الفهرسة الآلية للمجموعات المكتبية',fr:'Applications GPT-4 dans le catalogage automatisé des collections',en:'GPT-4 Applications in Automated Library Collection Cataloging'},
      summary:{ar:'تقييم استخدام نماذج اللغة الكبيرة (LLM) في الفهرسة الآلية للمجموعات المكتبية.',fr:'Évaluation de l\'utilisation des grands modèles de langage dans le catalogage automatisé.',en:'Evaluation of large language models for automated library cataloging.'},
      body:{ar:'تُقدّم هذه الدراسة تجربة عملية لاستخدام GPT-4 في الفهرسة الآلية، مقارنةً بمعايير الجودة التقليدية.',fr:'Cette étude présente une expérience pratique d\'utilisation de GPT-4.',en:'This study presents a practical GPT-4 cataloging experiment.'},
      keywords:['GPT-4','LLM','فهرسة آلية','ذكاء اصطناعي','MARC'],
      priority:85, status:'analyzing', saved:false, reviewNote:null,
      signalType:'technology', syntheticUrl:'https://www.unesco.org/documentation/item/gpt4-cataloging',
      history:[{key:'recordCaptured',createdAt:pastISO(20)},{key:'statusUpdated',value:'analyzing',createdAt:pastISO(7)}],
      createdAt:pastISO(20), synthetic:true },
    { id:'item-8', sourceId:'src-6', needId:'need-2', domainId:'dom-2', topic:'ai',
      title:{ar:'خوارزميات التصنيف التلقائي للوثائق الأرشيفية',fr:'Algorithmes de classification automatique des documents d\'archives',en:'Automatic Classification Algorithms for Archival Documents'},
      summary:{ar:'استعراض للخوارزميات والأساليب المستخدمة في التصنيف التلقائي للوثائق الأرشيفية.',fr:'Revue des algorithmes de classification automatique des documents d\'archives.',en:'Review of algorithms for automatic archival document classification.'},
      keywords:['تصنيف تلقائي','NLP','وثائق أرشيفية','خوارزمية','تعلم آلي'],
      priority:70, status:'watching', saved:false, reviewNote:null,
      signalType:'technology', syntheticUrl:'https://dlib.org/rss/item/auto-class',
      history:[{key:'recordCaptured',createdAt:pastISO(16)}],
      createdAt:pastISO(16), synthetic:true },
    { id:'item-9', sourceId:'src-3', needId:'need-2', domainId:'dom-2', topic:'ai',
      title:{ar:'التحيز في نماذج الذكاء الاصطناعي وأثره على إتاحة المعلومات',fr:'Les biais dans les modèles IA et leur impact sur l\'accès à l\'information',en:'Bias in AI Models and Its Impact on Information Access'},
      summary:{ar:'دراسة تبحث في التحيزات الكامنة في نماذج الذكاء الاصطناعي المستخدمة في خدمات المكتبات.',fr:'Étude sur les biais dans les modèles IA utilisés dans les services de bibliothèques.',en:'Study on inherent biases in AI models used in library services.'},
      keywords:['تحيز','fairness','AI bias','إتاحة','نموذج لغوي'],
      priority:63, status:'new', saved:false, reviewNote:null,
      signalType:'access', syntheticUrl:'https://www.unesco.org/documentation/item/ai-bias',
      history:[{key:'recordCaptured',createdAt:pastISO(8)}],
      createdAt:pastISO(8), synthetic:true },
    { id:'item-10', sourceId:'src-6', needId:'need-2', domainId:'dom-2', topic:'ai',
      title:{ar:'ChatGPT كأداة مساعدة للباحثين في خدمات المرجع المكتبي',fr:'ChatGPT comme outil d\'aide aux chercheurs dans les services de référence',en:'ChatGPT as a Research Aid in Library Reference Services'},
      summary:{ar:'تجربة استخدام ChatGPT في خدمات المرجع المكتبي ومساعدة الباحثين.',fr:'Expérience d\'utilisation de ChatGPT dans les services de référence bibliothécaire.',en:'Experience using ChatGPT in library reference services.'},
      body:{ar:'تتزايد تجارب المكتبات في توظيف نماذج المحادثة الذكية كـ ChatGPT لدعم خدمات الإحالة والإجابة عن استفسارات الباحثين.',fr:'Les expériences de bibliothèques avec les chatbots intelligents se multiplient.',en:'Library experiments with intelligent chatbots are multiplying.'},
      keywords:['ChatGPT','خدمة مرجع','مساعد بحثي','تفاعل','مكتبة'],
      priority:68, status:'analyzing', saved:true, reviewNote:null,
      signalType:'access', syntheticUrl:'https://dlib.org/rss/item/chatgpt-reference',
      history:[{key:'recordCaptured',createdAt:pastISO(14)},{key:'savedToggled',createdAt:pastISO(12)},{key:'statusUpdated',value:'analyzing',createdAt:pastISO(6)}],
      createdAt:pastISO(14), synthetic:true },
    { id:'item-11', sourceId:'src-5', needId:'need-2', domainId:'dom-2', topic:'ai',
      title:{ar:'الأخلاقيات في تطبيق الذكاء الاصطناعي بمؤسسات المعلومات',fr:'Éthique de l\'IA dans les institutions d\'information',en:'Ethics in AI Applications for Information Institutions'},
      summary:{ar:'إطار أخلاقي لتطبيق الذكاء الاصطناعي في مؤسسات المعلومات والمكتبات.',fr:'Cadre éthique pour l\'IA dans les institutions d\'information.',en:'Ethical framework for AI in information institutions.'},
      keywords:['أخلاقيات','مسؤولية','ذكاء اصطناعي أخلاقي','شفافية','خصوصية'],
      priority:55, status:'reviewed', saved:false, reviewNote:null,
      signalType:'policy', syntheticUrl:'https://pasig.org/item/ai-ethics',
      history:[{key:'recordCaptured',createdAt:pastISO(35)},{key:'statusUpdated',value:'reviewed',createdAt:pastISO(25)}],
      createdAt:pastISO(35), synthetic:true },

    // dom-3: معايير الميتاداتا (4 مواد)
    { id:'item-12', sourceId:'src-1', needId:'need-3', domainId:'dom-3', topic:'metadata',
      title:{ar:'Dublin Core المحسّن: نحو معيار أكثر مرونة للمستودعات الرقمية',fr:'Dublin Core amélioré : vers un standard plus flexible pour les dépôts numériques',en:'Enhanced Dublin Core: Toward a More Flexible Standard for Digital Repositories'},
      summary:{ar:'تحليل التطورات الأخيرة في معيار Dublin Core ومقترحات تحسينه.',fr:'Analyse des évolutions récentes de Dublin Core.',en:'Analysis of recent Dublin Core developments and improvement proposals.'},
      keywords:['Dublin Core','qualified DC','DCMI','interopérabilité','مرونة'],
      priority:60, status:'new', saved:false, reviewNote:null,
      signalType:'policy', syntheticUrl:'https://journals.example.org/lia/item/dc-enhanced',
      history:[{key:'recordCaptured',createdAt:pastISO(11)}],
      createdAt:pastISO(11), synthetic:true },
    { id:'item-13', sourceId:'src-6', needId:'need-3', domainId:'dom-3', topic:'metadata',
      title:{ar:'MARC21 مقابل RDA: أيهما أنسب لمكتبات العالم العربي؟',fr:'MARC21 vs RDA : lequel convient mieux aux bibliothèques du monde arabe?',en:'MARC21 vs RDA: Which is Better Suited for Arab World Libraries?'},
      summary:{ar:'دراسة مقارنة بين معياريَي MARC21 وRDA في سياق المكتبات العربية.',fr:'Étude comparative entre MARC21 et RDA dans le contexte des bibliothèques arabes.',en:'Comparative study of MARC21 and RDA in the Arab library context.'},
      keywords:['MARC21','RDA','مكتبات عربية','فهرسة','معيار وصف'],
      priority:58, status:'watching', saved:false, reviewNote:null,
      signalType:'policy', syntheticUrl:'https://dlib.org/rss/item/marc-rda',
      history:[{key:'recordCaptured',createdAt:pastISO(9)}],
      createdAt:pastISO(9), synthetic:true },
    { id:'item-14', sourceId:'src-3', needId:'need-5', domainId:'dom-3', topic:'metadata',
      title:{ar:'Linked Data والويب الدلالي في الأرشيف الوطني',fr:'Linked Data et web sémantique dans les archives nationales',en:'Linked Data and Semantic Web in National Archives'},
      summary:{ar:'تجارب تطبيق Linked Data والويب الدلالي في الأرشيفات الوطنية الأوروبية.',fr:'Expériences d\'application du Linked Data dans les archives nationales européennes.',en:'Linked Data and Semantic Web implementation in European national archives.'},
      keywords:['Linked Data','RDF','SPARQL','ويب دلالي','أرشيف وطني'],
      priority:62, status:'new', saved:false, reviewNote:null,
      signalType:'technology', syntheticUrl:'https://www.unesco.org/documentation/item/linked-data-archives',
      history:[{key:'recordCaptured',createdAt:pastISO(7)}],
      createdAt:pastISO(7), synthetic:true },
    { id:'item-15', sourceId:'src-1', needId:'need-3', domainId:'dom-3', topic:'metadata',
      title:{ar:'تحديات توحيد الميتاداتا في المستودعات الرقمية العربية',fr:'Défis de l\'harmonisation des métadonnées dans les dépôts arabes',en:'Metadata Harmonization Challenges in Arab Digital Repositories'},
      summary:{ar:'دراسة تستكشف التحديات التقنية والمؤسسية في توحيد الميتاداتا عبر المستودعات الرقمية العربية.',fr:'Étude explorant les défis d\'harmonisation des métadonnées.',en:'Study exploring metadata harmonization challenges in Arab repositories.'},
      keywords:['توحيد','تشغيل بيني','OAI-PMH','مستودع رقمي','عربي'],
      priority:55, status:'reviewed', saved:false, reviewNote:null,
      signalType:'policy', syntheticUrl:'https://journals.example.org/lia/item/metadata-harmony',
      history:[{key:'recordCaptured',createdAt:pastISO(28)},{key:'statusUpdated',value:'reviewed',createdAt:pastISO(18)}],
      createdAt:pastISO(28), synthetic:true }
  ];

  const analyses = {
    'item-1': {
      score:88, kindKey:'kindPolicy', createdAt:pastISO(10),
      summary:{ar:'المراجعة الثالثة لمعيار OAIS تُدخل تحسينات جوهرية على نموذج المعلومات وآليات الوصول، مما يستوجب مراجعة بنية المستودعات الحالية للتوافق مع المتطلبات الجديدة.',fr:'La 3e révision OAIS introduit des améliorations majeures justifiant une révision des dépôts.',en:'The 3rd OAIS revision introduces major improvements requiring current repository structure review.'},
      keywords:['OAIS','ISO 14721','نموذج المعلومات','SIP','DIP','AIP','مستودع رقمي'],
      primaryTopic:'preservation', secondaryTopic:'standards',
      entities:{organisations:['ISO','CCSDS','IFLA'],persons:[],technologies:['OAIS','ISO 14721','DSpace']},
      relevance:{ar:'بالغة الأهمية لمؤسسات الأرشيف التي تعتمد OAIS كمرجع تصميمي.',fr:'Très pertinent pour les archives utilisant OAIS.',en:'Highly relevant for archival institutions using OAIS as a design reference.'},
      impact:{ar:'قد تستلزم المراجعة تحديثات في بنية المستودعات وسياسات الحفظ.',fr:'La révision peut nécessiter des mises à jour des dépôts.',en:'The revision may require repository architecture and policy updates.'},
      reason:{ar:'أهمية مرتفعة لتأثيرها المحتمل على سياسات الحفظ وبنية المستودعات الرقمية.',fr:'Impact potentiel élevé sur les politiques de préservation.',en:'High importance due to potential impact on preservation policies and repository architecture.'},
      reasons:[
        {ar:'التحديثات الجوهرية في نموذج المعلومات تؤثر مباشرة على تصميم أنظمة الحفظ الرقمي.',fr:'Les mises à jour du modèle d\'information affectent directement la conception des systèmes.',en:'Core updates to the information model directly affect digital preservation system design.'},
        {ar:'الامتثال للمراجعة الجديدة قد يستلزم تعديلات تقنية ومؤسسية معتبرة.',fr:'La conformité peut nécessiter des ajustements techniques et institutionnels.',en:'Compliance with the new revision may require significant technical and institutional adjustments.'}
      ],
      synthetic:true
    },
    'item-3': {
      score:92, kindKey:'kindTechnology', createdAt:pastISO(8),
      summary:{ar:'المقارنة بين QEMU وBwFLA تكشف عن مزايا وعيوب لكل أداة في سياقات الحفظ الرقمي المختلفة، مما يوفر دليلاً عملياً للمؤسسات في اختيار الأداة المناسبة.',fr:'La comparaison QEMU/BwFLA révèle des avantages et inconvénients pour chaque outil.',en:'QEMU vs BwFLA comparison reveals strengths and weaknesses in different preservation contexts.'},
      keywords:['emulation','QEMU','BwFLA','محاكاة','حفظ تقني','تقادم','استمرارية'],
      primaryTopic:'preservation', secondaryTopic:'emulation',
      entities:{organisations:['DigiPres','KB National Library'],persons:[],technologies:['QEMU','BwFLA','Emulation as a Service']},
      relevance:{ar:'ضرورية لمؤسسات تعتمد استراتيجية المحاكاة في خططها للحفظ طويل المدى.',fr:'Essentiel pour les institutions utilisant l\'émulation.',en:'Essential for institutions relying on emulation in long-term preservation plans.'},
      impact:{ar:'قد يساعد في اتخاذ قرار مؤسسي بشأن اعتماد إحدى الأداتين.',fr:'Peut aider à prendre une décision institutionnelle.',en:'May inform institutional decision on tool adoption.'},
      reason:{ar:'أهمية تقنية مرتفعة جداً لكونها تقارن أدوات مباشرة مستخدمة في الحفظ الرقمي.',fr:'Très haute importance technique comparant des outils directement utilisés.',en:'Very high technical importance comparing tools directly used in digital preservation.'},
      reasons:[
        {ar:'الأداتان من أبرز أدوات المحاكاة المستخدمة في مؤسسات الحفظ الرقمي الكبرى.',fr:'Ces outils sont parmi les plus utilisés dans les grandes institutions de préservation.',en:'Both tools are among the most used in major digital preservation institutions.'},
        {ar:'المقارنة توفر معايير قرار واضحة لاختيار الأداة المناسبة لكل سياق.',fr:'La comparaison fournit des critères de décision clairs.',en:'The comparison provides clear decision criteria for context-appropriate tool selection.'}
      ],
      synthetic:true
    },
    'item-5': {
      score:75, kindKey:'kindContinuity', createdAt:pastISO(5),
      summary:{ar:'تجارب المكتبات الوطنية في هجرة الأصول الرقمية تكشف عن تحديات متكررة في إدارة تقادم التنسيقات وضمان استمرارية الوصول.',fr:'Les expériences de migration révèlent des défis récurrents en gestion de l\'obsolescence.',en:'National library migration experiences reveal recurring challenges in format obsolescence management.'},
      keywords:['هجرة رقمية','PDF/A','TIFF','تقادم','استمرارية الوصول','مكتبة وطنية'],
      primaryTopic:'continuity', secondaryTopic:'migration',
      entities:{organisations:['BnF','British Library','Library of Congress'],persons:[],technologies:['PDF/A','TIFF','FLAC']},
      relevance:{ar:'ذات صلة عملية بمشاريع الرقمنة وإدارة المجموعات الرقمية.',fr:'Très pertinent pour les projets de numérisation.',en:'Practically relevant for digitization projects and digital collection management.'},
      impact:{ar:'قد تُرشد هذه التجارب في وضع خطة هجرة مؤسسية.',fr:'Ces expériences peuvent guider l\'élaboration d\'un plan de migration institutionnel.',en:'These experiences may guide institutional migration planning.'},
      reason:{ar:'أهمية متوسطة كونها دراسة تجارب عملية مع ضرورة التحقق من قابلية التطبيق محلياً.',fr:'Importance moyenne, étude d\'expériences pratiques à vérifier localement.',en:'Medium importance as a practical experience study requiring local applicability verification.'},
      reasons:[
        {ar:'التجارب موثقة من مؤسسات رائدة ذات مصداقية عالية.',fr:'Expériences documentées par des institutions de référence.',en:'Experiences documented by leading high-credibility institutions.'},
        {ar:'التحديات الموصوفة قابلة للتعميم على سياقات مؤسسية مشابهة.',fr:'Les défis décrits sont généralisables à des contextes similaires.',en:'Described challenges are generalizable to similar institutional contexts.'}
      ],
      synthetic:true
    },
    'item-7': {
      score:85, kindKey:'kindTechnology', createdAt:pastISO(7),
      summary:{ar:'تجربة GPT-4 في الفهرسة الآلية تُظهر نتائج واعدة في الفهرسة الموضوعية مع قيود تتعلق بدقة التصنيف في السياقات المتخصصة.',fr:'L\'expérience GPT-4 montre des résultats prometteurs avec des limites de précision.',en:'GPT-4 cataloging experiment shows promising results with precision limitations in specialized contexts.'},
      keywords:['GPT-4','LLM','فهرسة ذكية','MARC','تصنيف موضوعي','دقة'],
      primaryTopic:'ai', secondaryTopic:'cataloging',
      entities:{organisations:['OpenAI','Library of Congress'],persons:[],technologies:['GPT-4','MARC21','LC Classification']},
      relevance:{ar:'بالغة الأهمية لمكتبات تبحث في دمج نماذج اللغة الكبيرة في خدماتها.',fr:'Très pertinent pour les bibliothèques explorant les LLM.',en:'Highly relevant for libraries exploring large language model integration.'},
      impact:{ar:'قد تُسرّع تبني نماذج الذكاء الاصطناعي في خدمات الفهرسة المؤسسية.',fr:'Peut accélérer l\'adoption de l\'IA dans le catalogage institutionnel.',en:'May accelerate AI adoption in institutional cataloging services.'},
      reason:{ar:'أهمية مرتفعة لتأثيرها المحتمل على استراتيجيات الفهرسة وتوظيف كفاءات المكتبة.',fr:'Importance élevée pour son impact sur les stratégies de catalogage.',en:'High importance for its potential impact on cataloging strategies and library staffing.'},
      reasons:[
        {ar:'التجربة تعتمد منهجية موضوعية لقياس الأداء مقارنةً بالفهرسة البشرية.',fr:'L\'expérience utilise une méthodologie objective pour mesurer la performance.',en:'The experiment uses objective methodology to measure AI vs human cataloging performance.'},
        {ar:'النتائج تؤثر على قرارات الاستثمار في تقنيات الذكاء الاصطناعي للمكتبات.',fr:'Les résultats influencent les décisions d\'investissement en IA.',en:'Results inform investment decisions in AI technologies for libraries.'}
      ],
      synthetic:true
    },
    'item-10': {
      score:68, kindKey:'kindAccess', createdAt:pastISO(6),
      summary:{ar:'استخدام ChatGPT في خدمات المرجع يُظهر إمكانات واضحة في معالجة الاستفسارات الروتينية مع ضرورة الإشراف البشري للاستفسارات المعقدة.',fr:'ChatGPT en référence bibliothécaire montre un potentiel pour les requêtes routinières.',en:'ChatGPT in library reference shows potential for routine queries with human oversight needed for complex ones.'},
      keywords:['ChatGPT','خدمة مرجع','تفاعل بشري','إشراف','استفسارات روتينية'],
      primaryTopic:'ai', secondaryTopic:'reference services',
      entities:{organisations:['ALA','IFLA'],persons:[],technologies:['ChatGPT','GPT-3.5','chatbot']},
      relevance:{ar:'ذات صلة عملية بمكتبات تسعى لتحسين كفاءة خدمات المرجع.',fr:'Pertinent pour les bibliothèques cherchant à améliorer l\'efficacité des services de référence.',en:'Practically relevant for libraries seeking to improve reference service efficiency.'},
      impact:{ar:'قد يُسهم في إعادة تصميم نموذج تقديم خدمات المرجع المكتبي.',fr:'Peut contribuer à repenser le modèle de service de référence.',en:'May contribute to redesigning the library reference service delivery model.'},
      reason:{ar:'أهمية متوسطة كتجربة عملية مفيدة رغم ضرورة التحقق من قابلية التعميم.',fr:'Importance moyenne, expérience pratique utile mais à vérifier.',en:'Medium importance as a useful practical experience requiring generalizability verification.'},
      reasons:[
        {ar:'التجربة موثقة ومنهجية مما يرفع مصداقيتها العلمية.',fr:'L\'expérience est documentée et méthodique.',en:'The experiment is documented and methodical, raising its scientific credibility.'},
        {ar:'النتائج تطرح أسئلة أخلاقية مهمة حول دور الذكاء الاصطناعي في الخدمات المكتبية.',fr:'Les résultats soulèvent des questions éthiques importantes.',en:'Results raise important ethical questions about AI\'s role in library services.'}
      ],
      synthetic:true
    }
  };

  const alerts = [
    { id:'alert-1', itemId:'item-1',
      title:{ar:'مراجعة معيار OAIS قد تستلزم تحديث بنية المستودع',fr:'Révision OAIS peut nécessiter mise à jour du dépôt',en:'OAIS Revision May Require Repository Architecture Update'},
      reason:{ar:'المراجعة الثالثة تُدخل تحسينات جوهرية تؤثر على تصميم أنظمة الحفظ الرقمي الحالية.',fr:'La 3e révision introduit des améliorations majeures affectant les systèmes de préservation.',en:'Third revision introduces major improvements affecting current digital preservation system design.'},
      type:'policy', priority:'high',
      impact:{ar:'قد تتطلب تحديثات في بنية المستودع وسياسات الحفظ خلال 12-18 شهراً.',fr:'Peut nécessiter des mises à jour dans 12-18 mois.',en:'May require repository and policy updates within 12-18 months.'},
      action:{ar:'مراجعة الامتثال الحالي لمعيار OAIS وتحديد الفجوات مع المراجعة الجديدة.',fr:'Vérifier la conformité OAIS actuelle et identifier les lacunes.',en:'Review current OAIS compliance and identify gaps with the new revision.'},
      status:'investigating',
      history:[{status:'new',createdAt:pastISO(10)},{status:'investigating',createdAt:pastISO(7)}],
      createdAt:pastISO(10), synthetic:true },
    { id:'alert-2', itemId:'item-3',
      title:{ar:'أداة BwFLA تتفوق على QEMU في أرشيف الوسائط المتعددة',fr:'BwFLA surpasse QEMU pour les archives multimédia',en:'BwFLA Outperforms QEMU for Multimedia Archive Preservation'},
      reason:{ar:'المقارنة التقنية تُظهر تفوق BwFLA في أرشفة الوسائط المتعددة، مما يستوجب مراجعة قرار الأداة المعتمدة.',fr:'La comparaison montre la supériorité de BwFLA pour les archives multimédias.',en:'Technical comparison shows BwFLA superiority for multimedia archives, requiring tool selection review.'},
      type:'technology', priority:'high',
      impact:{ar:'قد يؤثر على قرار اعتماد أداة المحاكاة في مشاريع الحفظ المقبلة.',fr:'Peut affecter la décision d\'adoption d\'outil.',en:'May impact emulation tool adoption decision for upcoming preservation projects.'},
      action:{ar:'إجراء اختبار تجريبي لـ BwFLA على عينة من المجموعات الرقمية الحساسة.',fr:'Réaliser un test pilote BwFLA sur un échantillon de collections.',en:'Conduct a pilot BwFLA test on a sample of sensitive digital collections.'},
      status:'new',
      history:[{status:'new',createdAt:pastISO(8)}],
      createdAt:pastISO(8), synthetic:true },
    { id:'alert-3', itemId:'item-7',
      title:{ar:'GPT-4 يُحقق نتائج واعدة في الفهرسة الآلية',fr:'GPT-4 obtient des résultats prometteurs en catalogage automatisé',en:'GPT-4 Achieves Promising Results in Automated Cataloging'},
      reason:{ar:'نتائج التجربة تُشير إلى إمكانية دمج GPT-4 في مسارات الفهرسة بنسبة أتمتة تصل إلى 60%.',fr:'Les résultats indiquent une possibilité d\'automatisation jusqu\'à 60%.',en:'Experiment results indicate possibility of GPT-4 integration with up to 60% automation rate.'},
      type:'technology', priority:'high',
      impact:{ar:'فرصة استراتيجية لتحسين كفاءة الفهرسة وتقليل أوقات المعالجة.',fr:'Opportunité stratégique d\'améliorer l\'efficacité du catalogage.',en:'Strategic opportunity to improve cataloging efficiency and reduce processing times.'},
      action:{ar:'تشكيل فريق عمل لتقييم جدوى دمج GPT-4 في مسار الفهرسة المؤسسي.',fr:'Former un groupe de travail pour évaluer l\'intégration de GPT-4.',en:'Form a working group to assess GPT-4 integration feasibility in institutional cataloging workflow.'},
      status:'new',
      history:[{status:'new',createdAt:pastISO(7)}],
      createdAt:pastISO(7), synthetic:true },
    { id:'alert-4', itemId:'item-5',
      title:{ar:'خطة هجرة تنسيقات الأصول الرقمية تحتاج إلى مراجعة',fr:'Le plan de migration de formats nécessite une révision',en:'Digital Asset Format Migration Plan Needs Review'},
      reason:{ar:'تجارب المكتبات الوطنية تكشف عن فجوات في خطط هجرة التنسيقات الحالية.',fr:'Les expériences révèlent des lacunes dans les plans de migration actuels.',en:'National library experiences reveal gaps in current format migration plans.'},
      type:'continuity', priority:'medium',
      impact:{ar:'خطر متوسط على استمرارية الوصول للمجموعات الرقمية على المدى المتوسط.',fr:'Risque moyen sur la continuité d\'accès à moyen terme.',en:'Medium risk to digital collection access continuity over medium term.'},
      action:{ar:'مراجعة خطة هجرة التنسيقات الحالية وتحديثها بناءً على التجارب الموثقة.',fr:'Réviser le plan de migration actuel.',en:'Review and update current format migration plan based on documented experiences.'},
      status:'resolved',
      history:[{status:'new',createdAt:pastISO(12)},{status:'investigating',createdAt:pastISO(9)},{status:'resolved',createdAt:pastISO(5)}],
      createdAt:pastISO(12), synthetic:true }
  ];

  const reports = [
    { id:'report-1',
      title:{ar:'تقرير مستجدات الحفظ الرقمي — الربع الأول 2025',fr:'Rapport préservation numérique — T1 2025',en:'Digital Preservation Update Report — Q1 2025'},
      topic:'preservation',
      period:{from:'2025-01-01',to:'2025-03-31'},
      itemIds:['item-1','item-2','item-3','item-4'],
      alertIds:['alert-1','alert-2'],
      content:{
        summary:{ar:'يُقدّم هذا التقرير مستجدات مجال الحفظ الرقمي خلال الربع الأول من عام 2025، مع التركيز على المراجعة الثالثة لمعيار OAIS وأدوات المحاكاة.',fr:'Ce rapport présente les actualités de la préservation numérique au T1 2025.',en:'This report presents digital preservation updates for Q1 2025, focusing on OAIS revision and emulation tools.'},
        findings:[
          {ar:'المراجعة الثالثة لمعيار OAIS تُدخل تحسينات جوهرية على نموذج المعلومات تؤثر على تصميم المستودعات.',fr:'La 3e révision OAIS introduit des améliorations majeures au modèle d\'information.',en:'The third OAIS revision introduces major improvements to the information model affecting repository design.'},
          {ar:'أداة BwFLA تتفوق تقنياً على QEMU في سياقات أرشفة الوسائط المتعددة.',fr:'BwFLA surpasse techniquement QEMU pour les archives multimédias.',en:'BwFLA technically outperforms QEMU in multimedia archiving contexts.'},
          {ar:'تجارب المكتبات الوطنية في هجرة التنسيقات تكشف عن فجوات في خطط الاستمرارية.',fr:'Les expériences de migration révèlent des lacunes dans les plans de continuité.',en:'National library migration experiences reveal gaps in continuity plans.'}
        ],
        trends:{ar:'تتجه مؤسسات الحفظ الرقمي نحو اعتماد مقاربات هجينة تجمع بين الهجرة والمحاكاة.',fr:'Les institutions tendent vers des approches hybrides combinant migration et émulation.',en:'Digital preservation institutions trend toward hybrid approaches combining migration and emulation.'},
        recommendations:[
          {ar:'إجراء مراجعة شاملة للامتثال مع معيار OAIS المحدَّث خلال الأشهر الستة القادمة.',fr:'Effectuer une revue complète de conformité OAIS dans les 6 prochains mois.',en:'Conduct a comprehensive OAIS compliance review within the next six months.'},
          {ar:'اختبار أداة BwFLA على عينة تجريبية من المجموعات الحساسة قبل اتخاذ قرار الاعتماد.',fr:'Tester BwFLA sur un échantillon pilote avant décision d\'adoption.',en:'Test BwFLA on a pilot sample of sensitive collections before adoption decision.'}
        ]
      },
      createdAt:pastISO(5), synthetic:true },
    { id:'report-2',
      title:{ar:'مراجعة تطبيقات الذكاء الاصطناعي في المكتبات — 2025',fr:'Revue des applications IA en bibliothèques — 2025',en:'AI Applications in Libraries Review — 2025'},
      topic:'ai',
      period:{from:'2025-01-01',to:'2025-06-30'},
      itemIds:['item-7','item-8','item-10'],
      alertIds:['alert-3'],
      content:{
        summary:{ar:'تستعرض هذه المراجعة أبرز التطبيقات الحالية للذكاء الاصطناعي في المكتبات، مع تقييم الفرص والمخاطر.',fr:'Cette revue présente les principales applications IA actuelles en bibliothèques.',en:'This review presents current AI library applications with opportunity and risk assessment.'},
        findings:[
          {ar:'نماذج GPT-4 تُحقق نتائج واعدة في الفهرسة الموضوعية مع تحفظات على الدقة.',fr:'GPT-4 obtient des résultats prometteurs en indexation avec des réserves sur la précision.',en:'GPT-4 achieves promising subject cataloging results with accuracy reservations.'},
          {ar:'التحيز في نماذج الذكاء الاصطناعي يُشكّل مخاطر على إتاحة المعلومات بشكل عادل.',fr:'Les biais IA représentent des risques pour l\'équité d\'accès à l\'information.',en:'AI bias represents risks to equitable information access.'},
          {ar:'ChatGPT يُظهر إمكانات في الاستفسارات الروتينية مع ضرورة الإشراف البشري للحالات المعقدة.',fr:'ChatGPT montre un potentiel pour les requêtes routinières avec surveillance humaine requise.',en:'ChatGPT shows potential for routine queries with required human oversight for complex cases.'}
        ],
        trends:{ar:'تتسارع وتيرة تبني تقنيات الذكاء الاصطناعي في المكتبات مع تصاعد مخاوف الأخلاقيات والجودة.',fr:'L\'adoption de l\'IA en bibliothèques s\'accélère avec des préoccupations croissantes d\'éthique.',en:'AI adoption in libraries accelerates with growing ethics and quality concerns.'},
        recommendations:[
          {ar:'تشكيل لجنة أخلاقيات للإشراف على تطبيقات الذكاء الاصطناعي في الخدمات المكتبية.',fr:'Former un comité d\'éthique pour superviser les applications IA.',en:'Form an ethics committee to oversee AI applications in library services.'},
          {ar:'إجراء تجربة محدودة النطاق لـ GPT-4 في الفهرسة مع قياس دقيق للأداء.',fr:'Réaliser un pilote GPT-4 en catalogage avec mesure précise des performances.',en:'Conduct limited-scope GPT-4 cataloging pilot with precise performance measurement.'}
        ]
      },
      createdAt:pastISO(3), synthetic:true }
  ];

  const distributions = [
    { id:'dist-1',
      title:{ar:'ملاحظة توزيع: تقرير الحفظ الرقمي لفريق الأرشيف',fr:'Note de distribution : rapport préservation pour l\'équipe archives',en:'Distribution Note: Digital Preservation Report for Archives Team'},
      recipientGroup:{ar:'فريق الحفظ الرقمي',fr:'Équipe préservation numérique',en:'Digital Preservation Team'},
      contentSummary:{ar:'ملخص أهم نتائج تقرير مستجدات الحفظ الرقمي للربع الأول 2025.',fr:'Résumé des principaux résultats du rapport de préservation T1 2025.',en:'Summary of key findings from Digital Preservation Update Report Q1 2025.'},
      priority:'عالية', itemIds:['item-1','item-3'],
      reportIds:['report-1'], distributionDate:pastISO(4),
      createdAt:pastISO(4), synthetic:true },
    { id:'dist-2',
      title:{ar:'ملاحظة توزيع: مراجعة الذكاء الاصطناعي للجنة الموارد الرقمية',fr:'Note de distribution : revue IA pour le comité ressources numériques',en:'Distribution Note: AI Review for Digital Resources Committee'},
      recipientGroup:{ar:'لجنة الموارد الرقمية',fr:'Comité ressources numériques',en:'Digital Resources Committee'},
      contentSummary:{ar:'أبرز نتائج وتوصيات مراجعة تطبيقات الذكاء الاصطناعي 2025.',fr:'Principales conclusions de la revue IA 2025.',en:'Key findings and recommendations from AI Applications Review 2025.'},
      priority:'متوسطة', itemIds:['item-7','item-10'],
      reportIds:['report-2'], distributionDate:pastISO(2),
      createdAt:pastISO(2), synthetic:true }
  ];

  return {
    version:5,
    language:'ar',
    page:'overview',
    subPage:null,
    collapsed:false,
    collapsedSections:['needs-section','sources-section','monitoring-section','alerts-section','publication-section','evaluation-section'],
    notice:true,
    globalSearch:'',
    selectedRecord:null,
    currentReport:null,
    selectedIds:[],
    domains, needs, profiles, sources, items, analyses, alerts, reports, distributions,
    filters:{
      q:'',topic:'all',source:'all',status:'all',range:'all',sort:'newest',saved:false,
      needId:'all',domainId:'all',sourceType:'all',sourceStatus:'all',sourceDomain:'all',
      alertStatus:'all',alertType:'all',distGroup:'all',
      needsSearch:'',needsPriority:'all',needsDomain:'all'
    },
    demo:null,
    logs:[]
  };
}

// ============================================================
// STATE — مخزن الحالة
// ============================================================
const STATE_KEY = 'mirsad_v5';
let state = {};

function loadState() {
  try {
    const raw = localStorage.getItem(STATE_KEY);
    if (!raw) { state = makeSeed(); return; }
    const parsed = JSON.parse(raw);
    if (!parsed || parsed.version !== 5) { state = makeSeed(); return; }
    state = parsed;
  } catch(e) { state = makeSeed(); }
}

function save() {
  try {
    localStorage.setItem(STATE_KEY, JSON.stringify(state));
  } catch(e) {
    if (e.name === 'QuotaExceededError') {
      showToast('تعذر الحفظ: مساحة التخزين ممتلئة. صدّر نسخة احتياطية وأعد البيانات التجريبية.', 'error');
    }
  }
}

function resetData() {
  if (!confirm(t('resetConfirm'))) return;
  state = makeSeed();
  save();
  render();
  showToast(t('resetDone'));
}

// ============================================================
// HELPERS
// ============================================================
function t(key) { return (I[state.language] || I.ar)[key] || I.ar[key] || key; }
function icon(k) { return ICON[k] || ''; }
function esc(s) { return String(s||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }
function $(sel, ctx) { return (ctx||document).querySelector(sel); }
function $$(sel, ctx) { return Array.from((ctx||document).querySelectorAll(sel)); }
function nowISO2() { return new Date().toISOString(); }
function uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2,6); }
function num(n) { return Number(n).toLocaleString('ar-DZ'); }
function formatDate(iso, short) {
  if (!iso) return '—';
  try {
    const d = new Date(iso);
    if (short) return d.toLocaleDateString('ar-DZ');
    return d.toLocaleDateString('ar-DZ', {year:'numeric',month:'short',day:'numeric'});
  } catch { return iso; }
}
function normalizeUrl(u) {
  try { const p = new URL(u); p.hash=''; p.search=''; return p.toString().replace(/\/$/,'').toLowerCase(); }
  catch { return String(u||'').toLowerCase().trim(); }
}
function tl(obj) {
  if (!obj) return '';
  if (typeof obj === 'string') return obj;
  return obj[state.language] || obj.ar || obj.fr || obj.en || '';
}
function simBadge(isDemoItem) {
  let b = `<span class="simulated-badge">${esc(t('simulatedData'))}</span>`;
  if (isDemoItem) b += ` <span class="demo-badge">${esc(t('demoLabel'))}</span>`;
  return b;
}

// Data accessors
function sourceOf(id) { return state.sources.find(s=>s.id===id); }
function needOf(id) { return state.needs.find(n=>n.id===id); }
function domainOf(id) { return state.domains.find(d=>d.id===id); }
function recordOf(id) { return state.items.find(r=>r.id===id); }
function nameOf(src) { if (!src) return '—'; return tl(src.name); }
function titleOf(r) { if (!r) return '—'; return tl(r.title); }
function summaryOf(r) { if (!r) return ''; return tl(r.summary); }

function unreadAlerts(alerts) { return (alerts||state.alerts).filter(a=>a.status==='new').length; }

function reviewQueueItems(items) {
  return (items||state.items)
    .filter(r=>r.status==='new'||r.status==='watching')
    .sort((a,b)=> b.priority-a.priority || new Date(b.createdAt)-new Date(a.createdAt));
}

function priorityItems(items, analyses, alerts) {
  items = items || state.items;
  analyses = analyses || state.analyses;
  alerts = alerts || state.alerts;
  const alertedIds = new Set(alerts.filter(a=>a.status!=='resolved').map(a=>a.itemId));
  return items.filter(r=>{
    const an = analyses[r.id];
    return an && an.score >= 80 && !alertedIds.has(r.id);
  }).sort((a,b)=> new Date(b.createdAt)-new Date(a.createdAt));
}

function computeCoverage(needId, items) {
  items = items || state.items;
  const linked = items.filter(r=>r.needId===needId);
  const total = items.length;
  const count = linked.length;
  const percent = total > 0 ? Math.round(count/total*100) : 0;
  let status = 'none';
  if (count > 0 && percent < 50) status = 'partial';
  else if (percent >= 50) status = 'full';
  return { count, total, percent, status };
}

function computeKPIs(st) {
  st = st || state;
  const items = st.items || [];
  const sources = st.sources || [];
  const alerts = st.alerts || [];
  const reports = st.reports || [];
  const needs = st.needs || [];
  const analyses = st.analyses || {};
  const activeSources = sources.filter(s=>s.status==='active').length;
  const totalItems = items.length;
  const avgItemsPerSource = activeSources > 0 ? Math.round(totalItems/activeSources*10)/10 : 0;
  const analyzedItems = items.filter(r=>r.status==='analyzing'||r.status==='reviewed').length;
  const analysisRate = totalItems > 0 ? Math.round(analyzedItems/totalItems*100) : 0;
  const resolvedAlerts = alerts.filter(a=>a.status==='resolved').length;
  const alertResolutionRate = alerts.length > 0 ? Math.round(resolvedAlerts/alerts.length*100) : 0;
  const now = new Date();
  const thisMonth = reports.filter(r=>{ const d=new Date(r.createdAt); return d.getMonth()===now.getMonth()&&d.getFullYear()===now.getFullYear(); }).length;
  const coveredNeeds = needs.filter(n=>computeCoverage(n.id,items).status!=='none').length;
  const coverageRate = needs.length > 0 ? Math.round(coveredNeeds/needs.length*100) : 0;
  return { totalItems, activeSources, avgItemsPerSource, analysisRate, alertResolutionRate, reportsThisMonth:thisMonth, coverageRate };
}

function trendDirection(items, threshold) {
  items = items || state.items;
  if (items.length < 5) return t('trendInsufficient');
  const sorted = [...items].sort((a,b)=>new Date(a.createdAt)-new Date(b.createdAt));
  const half = Math.floor(sorted.length/2);
  const first = sorted.slice(0,half).length;
  const second = sorted.slice(half).length;
  if (second > first) return 'up';
  if (second < first) return 'down';
  return 'flat';
}

function getFilteredRecords(items, filters) {
  items = items || state.items;
  filters = filters || state.filters;
  let res = [...items];
  const q = (filters.q||'').toLowerCase().trim();
  if (q) res = res.filter(r=>{
    const src = sourceOf(r.sourceId);
    return tl(r.title).toLowerCase().includes(q) ||
           (tl(r.summary)||'').toLowerCase().includes(q) ||
           (nameOf(src)||'').toLowerCase().includes(q) ||
           (r.keywords||[]).some(k=>k.toLowerCase().includes(q));
  });
  if (filters.topic && filters.topic!=='all') res = res.filter(r=>r.topic===filters.topic);
  if (filters.source && filters.source!=='all') res = res.filter(r=>r.sourceId===filters.source);
  if (filters.needId && filters.needId!=='all') res = res.filter(r=>r.needId===filters.needId);
  if (filters.domainId && filters.domainId!=='all') res = res.filter(r=>r.domainId===filters.domainId);
  if (filters.status && filters.status!=='all') res = res.filter(r=>r.status===filters.status);
  if (filters.saved) res = res.filter(r=>r.saved);
  if (filters.range==='last7') { const c=Date.now()-7*86400000; res=res.filter(r=>new Date(r.createdAt).getTime()>=c); }
  if (filters.range==='last30') { const c=Date.now()-30*86400000; res=res.filter(r=>new Date(r.createdAt).getTime()>=c); }
  return sortItems(res, filters.sort);
}

function sortItems(items, order) {
  const arr = [...items];
  if (order==='oldest') arr.sort((a,b)=>new Date(a.createdAt)-new Date(b.createdAt));
  else if (order==='priority') arr.sort((a,b)=>b.priority-a.priority);
  else arr.sort((a,b)=>new Date(b.createdAt)-new Date(a.createdAt));
  return arr;
}

function buildDSM(needs, sources, items) {
  needs = needs || state.needs;
  sources = sources || state.sources;
  items = items || state.items;
  return needs.map(n => sources.map(s => items.filter(r=>r.needId===n.id&&r.sourceId===s.id).length));
}

// Toast
let _toastTimer;
function showToast(msg, type) {
  const el = $('#toast');
  if (!el) return;
  el.textContent = msg;
  el.className = 'toast show' + (type?' '+type:'');
  clearTimeout(_toastTimer);
  _toastTimer = setTimeout(()=>{ el.className='toast'; },3200);
}

// Modal
function openDialog(title, html, eyebrow) {
  $('#dialogTitle').textContent = title;
  $('#dialogEyebrow').textContent = eyebrow || 'مِرْصَاد · نموذج تجريبي';
  $('#dialogBody').innerHTML = html;
  $('#modalBackdrop').hidden = false;
  document.body.style.overflow = 'hidden';
  $('#dialogBody').querySelector('input,select,button,textarea')?.focus();
}
function closeDialog() {
  $('#modalBackdrop').hidden = true;
  document.body.style.overflow = '';
}

// Priority badge
function priorityBadge(p) {
  if (p==='عالية'||p==='high'||p==='Élevée') return `<span class="chip priority-high">${esc(p)}</span>`;
  if (p==='متوسطة'||p==='medium'||p==='Moyenne') return `<span class="chip priority-medium">${esc(p)}</span>`;
  return `<span class="chip priority-low">${esc(p)}</span>`;
}
function statusBadge(s) {
  const map = {new:'status-new',watching:'status-watching',analyzing:'status-analyzing',reviewed:'status-reviewed'};
  const cls = map[s] || 'status-new';
  return `<span class="chip ${cls}">${esc(statusLabel(s))}</span>`;
}
function statusLabel(s) {
  const m = {new:t('statusNew'),watching:t('statusWatching'),analyzing:t('statusAnalyzing'),reviewed:t('statusReviewed')};
  return m[s]||s;
}

// ============================================================
// SETPAGE — التوجيه (SPA Routing)
// ============================================================
function setPage(pageKey, subPageKey) {
  state.page = pageKey;
  state.subPage = subPageKey || null;
  state.selectedIds = [];
  state.mobileOpen = false;
  save();
  renderPage();
  // Update bottom nav active state
  document.querySelectorAll('.bottom-nav-item[data-nav]').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.nav === pageKey);
  });
  window.scrollTo(0,0);
}

// ============================================================
// RENDER — العرض الرئيسي
// ============================================================
function render() {
  renderShell();
  renderPage();
}

function renderShell() {
  const lang = state.language || 'ar';
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';

  const reviewCount = reviewQueueItems().length;
  const alertCount = unreadAlerts();

  // Build nav sections HTML
  const navHTML = NAV_STRUCTURE.map(section => {
    const isOpen = !state.collapsedSections.includes(section.id);
    const hasMonitoringBadge = section.id === 'monitoring-section' && reviewCount > 0;
    const hasAlertBadge = section.id === 'alerts-section' && alertCount > 0;
    const sectionBadge = hasMonitoringBadge ? `<span class="nav-count">${reviewCount}</span>` :
                         hasAlertBadge ? `<span class="nav-count">${alertCount}</span>` : '';
    const items = section.items.map(item => {
      const isActive = state.page === item.id;
      return `<button class="nav-link${isActive?' active':''}" type="button" data-nav="${esc(item.id)}" aria-label="${esc(t(item.label))}">
        <span class="nav-icon">${icon(item.icon)}</span>
        <span class="nav-label">${esc(t(item.label))}</span>
      </button>`;
    }).join('');
    return `<div class="nav-section${isOpen?' open':''}" data-section="${esc(section.id)}">
      <div class="nav-section-header" role="button" tabindex="0" data-toggle="${esc(section.id)}" aria-expanded="${isOpen}">
        <span class="nav-section-label">${esc(t(section.label))}</span>
        ${sectionBadge}
        <span class="nav-section-arrow">▾</span>
      </div>
      <div class="nav-section-items">${items}</div>
    </div>`;
  }).join('');

  const currentPageLabel = (() => {
    for (const section of NAV_STRUCTURE) {
      const item = section.items.find(i=>i.id===state.page);
      if (item) return t(item.label);
    }
    return t('navOverview');
  })();

  $('#app').className = `app-shell${state.collapsed?' is-collapsed':''}`;
  $('#app').innerHTML = `
  <div class="mobile-backdrop${state.mobileOpen?' active':''}" data-action="close-mobile"></div>
  <aside class="sidebar${state.mobileOpen?' mobile-open':''}" id="sidebar">
    <a href="#" class="brand" data-nav="overview" aria-label="مِرْصَاد — لوحة القيادة">
      <span class="brand-mark">${icon('radar')}</span>
      <span class="brand-copy">
        <strong>${esc(t('appName'))}</strong>
        <small>${esc(t('appSub'))}</small>
      </span>
    </a>
    <nav class="nav-body" aria-label="القائمة الرئيسية">${navHTML}</nav>
    <div class="side-spacer"></div>
    <div class="profile-block" style="position:relative">
      <span class="avatar">ي</span>
      <div class="profile-copy">
        <strong>${esc(t('profile'))}</strong>
        <small>${esc(t('profileSub'))}</small>
      </div>
      <div class="profile-menu" id="profileMenu" hidden>
        <button type="button" data-action="export-data">${icon('download')} ${esc(t('exportData'))}</button>
        <button type="button" data-action="reset-data">${icon('refresh')} ${esc(t('resetData'))}</button>
      </div>
    </div>
  </aside>
  <div class="main-column" id="mainColumn">
    <header class="topbar">
      <button class="icon-btn" type="button" data-action="toggle-sidebar" aria-label="طيّ القائمة / فتح القائمة" title="طيّ القائمة">
        ${icon('menu')}
      </button>
      <div class="breadcrumbs">
        <small>${esc(t('appName'))}</small>
        <strong>${esc(currentPageLabel)}</strong>
      </div>
      <div class="topbar-spacer"></div>
      <div class="global-search">
        ${icon('search')}
        <input type="search" placeholder="${esc(t('search'))}" value="${esc(state.globalSearch)}" id="globalSearchInput" aria-label="${esc(t('search'))}"/>
      </div>
      <select class="lang-select" id="langSelect" aria-label="${esc(t('changeLanguage'))}">
        <option value="ar"${lang==='ar'?' selected':''}>العربية</option>
        <option value="fr"${lang==='fr'?' selected':''}>Français</option>
        <option value="en"${lang==='en'?' selected':''}>English</option>
      </select>
      <div class="header-notif-wrap">
        <button class="icon-btn" type="button" data-action="toggle-notif" aria-label="${esc(t('notifications'))}">
          ${icon('bell')}
          ${alertCount > 0 ? '<span class="notif-dot"></span>' : ''}
        </button>
        <div class="notification-menu" id="notifMenu" hidden>
          <div class="notif-head">
            <strong>${esc(t('notifications'))}</strong>
            <button type="button" style="border:none;background:none;color:var(--accent-teal);font-size:10px;cursor:pointer" data-action="mark-all-read">${esc(t('markAllRead'))}</button>
          </div>
          ${state.alerts.filter(a=>a.status==='new').slice(0,5).map(a=>`
            <button class="notif-item" type="button" data-nav="alerts">
              <strong>${esc(tl(a.title))}</strong>
              <small>${esc(formatDate(a.createdAt))}</small>
            </button>`).join('') || `<div style="padding:12px;text-align:center;color:var(--text-muted);font-size:11px">${esc(t('noNotifications'))}</div>`}
        </div>
      </div>
      <button class="icon-btn" type="button" data-action="toggle-profile" aria-label="${esc(t('profile'))}">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="8" r="4"/><path d="M6 21v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2"/></svg>
      </button>
      <div class="profile-menu-header" id="profileMenuHeader" hidden>
        <button type="button" data-action="export-data">${icon('download')} ${esc(t('exportData'))}</button>
        <button type="button" data-action="reset-data">${icon('refresh')} ${esc(t('resetData'))}</button>
      </div>
      <button class="primary-button" type="button" data-action="start-demo" style="gap:6px">
        ${icon('play')}<span>${esc(t('startDemo'))}</span>
      </button>
    </header>
    <main class="page-wrap" id="pageRoot"></main>
  </div>`;
}

function renderPage() {
  const root = $('#pageRoot');
  if (!root) return;
  const renderers = {
    overview: renderOverview,
    cycle: renderCycle,
    'needs-list': renderNeedsList,
    domains: renderDomains,
    profiles: renderProfiles,
    sources: renderSourcesPage,
    'sources-classification': renderSourcesClassification,
    'sources-status': renderSourcesStatus,
    records: renderRecordsPage,
    'review-queue': renderReviewQueue,
    analysis: renderAnalysisPage,
    alerts: renderAlertsPage,
    'priority-items': renderPriorityItems,
    'related-info': renderRelatedInfo,
    reports: renderReportsPage,
    distributions: renderDistributions,
    archive: renderArchive,
    effectiveness: renderEffectiveness
  };
  const renderer = renderers[state.page] || renderOverview;
  root.innerHTML = demoProgressHTML() + renderer();
  attachPageEvents();
}

// ============================================================
// DEMO PROGRESS
// ============================================================
function demoProgressHTML() {
  if (!state.demo) return `<div class="demo-notice"><span class="demo-dot"></span><span><strong>${esc(t('appName'))} · ${esc(t('prototype'))}</strong> — ${esc(t('demoDisclaimer'))}</span></div>`;
  const stages = ['stageScope','stageMonitor','stageCollect','stageAnalyze','stageSignal','stageAlert','stageReport'];
  const done = state.demo.completed || 0;
  const pct = Math.round(done/7*100);
  const stepsHTML = stages.map((s,i)=>`
    <div class="demo-step${i<done?' done':i===done?' current':''}">
      <span class="step-index">${i+1}</span>
      <span>${esc(t(s))}</span>
    </div>`).join('');
  return `<div class="demo-progress">
    <div class="demo-progress-head">
      <h3>${esc(t('demoProgress'))} ${done>=7?'✓':''}</h3>
      <button type="button" class="quiet-button" style="font-size:11px" data-action="stop-demo">${esc(t('demoStop'))}</button>
    </div>
    <div class="progress-track"><span style="width:${pct}%"></span></div>
    <div class="demo-steps">${stepsHTML}</div>
    ${state.demo.lastLog?`<p style="margin:8px 0 0;font-size:11px;color:var(--text-muted)">${esc(state.demo.lastLog)}</p>`:''}
  </div>`;
}

// ============================================================
// OVERVIEW — لوحة القيادة
// ============================================================
function renderOverview() {
  // حساب الإحصاءات الحقيقية
  const totalItems = state.items.length;
  const activeSources = state.sources.filter(s => s.status === 'active').length;
  const pendingItems = state.items.filter(i => i.status === 'new' || i.status === 'watching').length;
  const newAlerts = state.alerts.filter(a => a.status === 'new').length;
  const totalNeeds = state.needs.length;
  const coveredNeeds = state.needs.filter(n => n.coverageStatus !== 'none').length;
  const coverageRate = totalNeeds > 0 ? Math.round(coveredNeeds / totalNeeds * 100) : 0;

  // توزيع الموضوعات
  const domainCounts = {};
  state.domains.forEach(d => { domainCounts[d.id] = 0; });
  state.items.forEach(item => {
    if (item.domainId && domainCounts[item.domainId] !== undefined) {
      domainCounts[item.domainId]++;
    }
  });

  // آخر 4 مواد
  const latestItems = [...state.items]
    .sort((a,b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 4);

  // بناء صفوف الجدول
  const itemRows = latestItems.map(item => {
    const domain = state.domains.find(d => d.id === item.domainId);
    const domainName = domain ? tl(domain.name) : '—';
    const statusChip = {
      'new': '<span class="chip status-new">جديدة</span>',
      'watching': '<span class="chip status-watching">قيد الدراسة</span>',
      'analyzing': '<span class="chip status-analyzing">تم تحليلها</span>',
      'reviewed': '<span class="chip status-reviewed">تمت المعالجة</span>',
    }[item.status] || `<span class="chip">${item.status}</span>`;

    return `<tr>
      <td style="max-width:300px">
        <div style="font-weight:600;font-size:13px;color:var(--text-primary);line-height:1.5">${esc(tl(item.title))}</div>
        <div style="font-size:11px;color:var(--text-muted);margin-top:2px">${esc(nameOf(state.sources.find(s=>s.id===item.sourceId)||{name:{ar:'—'}}))} · ${new Date(item.createdAt).toLocaleDateString('ar-SA')}</div>
      </td>
      <td><span class="tag" style="background:${domain?.color||'var(--accent-teal-dim)'}22;color:${domain?.color||'var(--accent-teal)'};border-color:${domain?.color||'var(--accent-teal)'}44">${domainName}</span></td>
      <td style="font-weight:700;color:var(--accent-teal);text-align:center">${item.priority || 85}%</td>
      <td>${statusChip}</td>
      <td>
        <button class="quiet-button" style="min-height:28px;font-size:11px" data-action="view-item" data-id="${esc(item.id)}">التفاصيل</button>
      </td>
    </tr>`;
  }).join('');

  // بناء مخطط التوزيع
  const topicBars = state.domains.map(d => {
    const count = domainCounts[d.id] || 0;
    const pct = totalItems > 0 ? Math.round(count / totalItems * 100) : 0;
    return `<div class="topic-row" data-action="filter-domain" data-id="${esc(d.id)}">
      <div class="topic-bar-head">
        <span>${esc(tl(d.name))}</span>
        <span>${count} مواد · ${pct}%</span>
      </div>
      <div class="bar-track">
        <div class="bar-fill" style="width:${pct}%;background:${d.color}"></div>
      </div>
    </div>`;
  }).join('');

  const today = new Date().toLocaleDateString('ar-SA', {year:'numeric', month:'long', day:'numeric'});

  return `
  <div class="page-heading">
    <div>
      <span class="eyebrow">مِرْصَاد · نموذج تجريبي</span>
      <h1>${esc(t('overviewTitle'))}</h1>
      <p>${esc(t('overviewSub'))} · <strong>${today}</strong></p>
    </div>
    <div class="heading-actions">
      <button class="primary-button" data-action="start-demo">${icon('play')} ${esc(t('startDemo'))}</button>
    </div>
  </div>

  <div class="demo-notice">
    <span class="demo-dot"></span>
    <span>${esc(t('demoDisclaimer'))}</span>
  </div>

  <!-- KPI Cards - 6 بطاقات -->
  <div class="stats-grid" style="grid-template-columns:repeat(3,minmax(0,1fr))">
    <div class="kpi-card">
      <div class="kpi-label">${esc(t('kpiItems'))}</div>
      <div class="kpi-value">${num(totalItems)}</div>
      <div class="kpi-note">من ${activeSources} مصادر موثوقة</div>
    </div>
    <div class="kpi-card blue-kpi">
      <div class="kpi-label">${esc(t('kpiSources'))}</div>
      <div class="kpi-value">${num(activeSources)}</div>
      <div class="kpi-note">آخر تحقق: ${new Date().toLocaleDateString('ar-SA', {month:'long', day:'numeric'})}</div>
    </div>
    <div class="kpi-card amber-kpi">
      <div class="kpi-label">${esc(t('kpiPending'))}</div>
      <div class="kpi-value">${num(pendingItems)}</div>
      <div class="kpi-note">مواد تحتاج إلى المعالجة</div>
    </div>
    <div class="kpi-card alert-kpi">
      <div class="kpi-label">${esc(t('kpiAlerts'))}</div>
      <div class="kpi-value">${num(newAlerts)}</div>
      <div class="kpi-note">مستجدات تستحق الانتباه</div>
    </div>
    <div class="kpi-card">
      <div class="kpi-label">${esc(t('kpiNeeds'))}</div>
      <div class="kpi-value">${num(totalNeeds)}</div>
      <div class="kpi-note">من ${totalNeeds} جهات مؤسسية</div>
    </div>
    <div class="kpi-card blue-kpi">
      <div class="kpi-label">${esc(t('kpiCoverage'))}</div>
      <div class="kpi-value">${coverageRate}%</div>
      <div class="kpi-note">لكل حاجة مادة مرتبطة</div>
    </div>
  </div>

  <!-- صف رئيسي: مخطط التوزيع + التنبيهات -->
  <div class="overview-grid" style="margin-bottom:16px">
    <div class="panel">
      <div class="panel-head">
        <div>
          <span class="panel-kicker">توزيع</span>
          <h2>توزيع الموضوعات المرصودة</h2>
          <p>توزيع المواد حسب مجال المتابعة</p>
        </div>
      </div>
      <div class="topic-bars">${topicBars || '<div class="empty-state"><p>' + esc(t('noSignal')) + '</p></div>'}</div>
    </div>
    <div class="panel">
      <div class="panel-head">
        <div>
          <span class="panel-kicker">تنبيهات</span>
          <h2>${esc(t('activeAlerts'))}</h2>
          <p>أولوية المتابعة اليوم</p>
        </div>
        <button class="quiet-button" style="font-size:11px" data-nav="alerts">جميع التنبيهات</button>
      </div>
      <div class="alert-grid">
        ${state.alerts.filter(a=>a.status!=='resolved').slice(0,2).map(a=>`
          <div class="alert-card ${a.priority==='medium'?'medium':''}">
            <div class="alert-head">
              <div class="alert-priority">${a.priority==='high'?'ع':a.priority==='medium'?'م':'م'}</div>
              <div class="alert-head-main">
                <h3>${esc(tl(a.title))}</h3>
                <p>${new Date(a.createdAt).toLocaleDateString('ar-SA', {year:'numeric',month:'long',day:'numeric'})} · ${a.priority==='high'?'عالية':'متوسطة'}</p>
              </div>
            </div>
            <div style="margin-top:10px;padding-top:10px;border-top:1px solid var(--border-light);display:flex;justify-content:flex-end">
              <button class="quiet-button" style="font-size:11px;min-height:28px" data-action="mark-alert-read" data-id="${esc(a.id)}">تعليم كمقروء</button>
            </div>
          </div>
        `).join('') || '<div class="empty-state"><p>لا توجد تنبيهات نشطة</p></div>'}
      </div>
    </div>
  </div>

  <!-- جدول أحدث المواد -->
  <div class="panel" style="margin-bottom:16px">
    <div class="panel-head">
      <div>
        <span class="panel-kicker">مواد</span>
        <h2>${esc(t('lastItems'))}</h2>
        <p>مواد مقترحة للمعالجة والمتابعة</p>
      </div>
      <button class="quiet-button" style="font-size:11px" data-nav="records">عرض جميع المواد</button>
    </div>
    <div style="overflow-x:auto">
      <table class="data-table">
        <thead>
          <tr>
            <th>المادة</th>
            <th>الموضوع</th>
            <th style="text-align:center">الملاءمة</th>
            <th>الحالة</th>
            <th style="width:80px"></th>
          </tr>
        </thead>
        <tbody>${itemRows || '<tr><td colspan="5" style="text-align:center;color:var(--text-muted);padding:20px">لا توجد مواد</td></tr>'}</tbody>
      </table>
    </div>
  </div>

  <!-- إجراءات سريعة + حالة مساحة العمل -->
  <div class="dashboard-lower">
    <div class="panel">
      <div class="panel-head">
        <div>
          <span class="panel-kicker">تنقل</span>
          <h2>${esc(t('quickActions'))}</h2>
          <p>ابدأ الخطوة التالية في دورة العمل</p>
        </div>
      </div>
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px">
        ${[
          {nav:'needs-list',ic:'target',label:'الاحتياجات'},
          {nav:'sources',ic:'building',label:'المصادر'},
          {nav:'records',ic:'inbox',label:'المواد المرصودة'},
          {nav:'analysis',ic:'analysis',label:'التحليل والتلخيص'},
          {nav:'reports',ic:'report',label:'التقارير'},
          {nav:'effectiveness',ic:'spark',label:'قياس الأثر'}
        ].map(a=>`
          <button class="data-card" style="text-align:center;cursor:pointer;padding:16px 10px;display:flex;flex-direction:column;align-items:center;gap:8px;background:var(--bg-glass)" data-nav="${a.nav}" type="button">
            <span style="color:var(--accent-teal);opacity:.9">${icon(a.ic)}</span>
            <span style="font-size:12px;font-weight:600;color:var(--text-secondary)">${a.label}</span>
          </button>
        `).join('')}
      </div>
    </div>
    <div class="panel">
      <div class="panel-head">
        <div>
          <span class="panel-kicker">الحالة</span>
          <h2>حالة مساحة العمل</h2>
          <p>ملخص الحالة التشغيلية</p>
        </div>
      </div>
      <div class="activity-list">
        <div class="activity-item">
          <div class="activity-marker"></div>
          <div class="activity-copy">
            <strong>بيانات محلية</strong>
            <small>آخر تحديث تجريبي: اليوم</small>
          </div>
        </div>
        <div class="activity-item">
          <div class="activity-marker amber"></div>
          <div class="activity-copy">
            <strong>دورة اليقظة نشطة</strong>
            <small>${pendingItems} مراحل بانتظار التقدم</small>
          </div>
        </div>
        <div class="activity-item">
          <div class="activity-marker ${newAlerts > 0 ? 'red' : ''}"></div>
          <div class="activity-copy">
            <strong>${newAlerts > 0 ? newAlerts + ' تنبيهات جديدة تستحق الانتباه' : 'لا توجد تنبيهات عاجلة'}</strong>
            <small>${state.reports.length} تقارير منشأة</small>
          </div>
        </div>
        <div class="activity-item">
          <div class="activity-marker"></div>
          <div class="activity-copy">
            <strong>معدل التغطية ${coverageRate}%</strong>
            <small>${coveredNeeds} من ${totalNeeds} احتياجات مغطاة</small>
          </div>
        </div>
      </div>
    </div>
  </div>`;
}

// ============================================================
// CYCLE — دورة اليقظة
// ============================================================
function renderCycle() {
  const steps = [
    {id:'needs-list',n:1,label:t('navNeedsList'),desc:'تحديد الاحتياجات المعلوماتية المؤسسية',icon:'target'},
    {id:'sources',n:2,label:t('navSourcesList'),desc:'تحديد مصادر المتابعة والرصد',icon:'building'},
    {id:'records',n:3,label:t('navRecords'),desc:'رصد المواد وجمع المعلومات',icon:'inbox'},
    {id:'analysis',n:4,label:t('navAnalysis'),desc:'تحليل المواد وتلخيصها',icon:'analysis'},
    {id:'alerts',n:5,label:t('navAlertsList'),desc:'إطلاق التنبيهات الاستراتيجية',icon:'bell'},
    {id:'reports',n:6,label:t('navReports'),desc:'إعداد التقارير والتوصيات',icon:'report'},
    {id:'effectiveness',n:7,label:t('navEffectiveness'),desc:'تقييم الفعالية والجودة',icon:'spark'}
  ];
  return `
  <div class="page-heading">
    <div>
      <span class="eyebrow">${esc(t('appName'))}</span>
      <h1>${esc(t('cycleTitle'))}</h1>
      <p>${esc(t('cycleSub'))}</p>
    </div>
  </div>
  <div class="panel">
    <div style="display:flex;align-items:center;flex-wrap:wrap;gap:4px;justify-content:center;padding:16px 0">
      ${steps.map((s,i)=>`
        <button class="cycle-step" type="button" data-nav="${esc(s.id)}" style="min-width:120px">
          <div class="step-num">${s.n}</div>
          <span>${esc(s.label)}</span>
          <small style="color:var(--text-muted);font-size:10px">${esc(s.desc)}</small>
        </button>
        ${i<steps.length-1?'<span class="cycle-arrow" style="transform:scaleX(-1)">→</span>':''}
      `).join('')}
    </div>
  </div>`;
}

// ============================================================
// NEEDS LIST — قائمة الاحتياجات المعلوماتية
// ============================================================
function renderNeedsList() {
  // Initialize filters for needs if not exist
  if (!state.filters.needsPriority) state.filters.needsPriority = 'all';
  if (!state.filters.needsDomain) state.filters.needsDomain = 'all';
  if (!state.filters.needsSearch) state.filters.needsSearch = '';

  let needs = [...state.needs];
  const domains = state.domains;

  // Apply text search filter (searches in title and description)
  const searchTerm = state.filters.needsSearch.toLowerCase();
  if (searchTerm) {
    needs = needs.filter(n => 
      tl(n.title).toLowerCase().includes(searchTerm) ||
      tl(n.description).toLowerCase().includes(searchTerm)
    );
  }

  // Apply priority filter
  if (state.filters.needsPriority !== 'all') {
    needs = needs.filter(n => n.priority === state.filters.needsPriority);
  }

  // Apply domain filter
  if (state.filters.needsDomain !== 'all') {
    needs = needs.filter(n => n.domainIds && n.domainIds.includes(state.filters.needsDomain));
  }

  // Build table rows
  const needRows = needs.map(n => {
    const cov = computeCoverage(n.id);
    const domain = domains.find(d => n.domainIds && n.domainIds.includes(d.id));
    const covLabel = cov.status === 'full' ? t('coverageFull') : 
                     cov.status === 'partial' ? t('coveragePartial') : 
                     t('coverageNone');
    
    // Determine priority color
    const priorityColor = n.priority === 'عالية' || n.priority === 'High' || n.priority === 'Élevée' ? '#DC2626' :
                         n.priority === 'متوسطة' || n.priority === 'Medium' || n.priority === 'Moyenne' ? '#D97706' :
                         '#64748B';

    return `<tr>
      <td>
        <div style="font-weight:600;color:var(--text-primary)">${esc(tl(n.title))}</div>
        <div style="font-size:11px;color:var(--text-muted);margin-top:2px">${esc(tl(n.responsible))}</div>
      </td>
      <td style="text-align:center">
        <span style="display:inline-block;padding:4px 8px;background:${priorityColor}20;color:${priorityColor};border-radius:4px;font-size:11px;font-weight:600">
          ${esc(n.priority)}
        </span>
      </td>
      <td>
        ${domain ? `<span class="tag" style="border-color:${domain.color}30;color:${domain.color}">${esc(tl(domain.name))}</span>` : '—'}
      </td>
      <td>
        <div class="coverage-bar-track"><div class="coverage-bar-fill ${cov.status}" style="width:${cov.percent}%"></div></div>
        <div class="coverage-pct" style="font-size:10px;color:var(--text-muted);margin-top:2px">${num(cov.percent)}% · ${esc(covLabel)}</div>
      </td>
      <td style="font-size:11px;color:var(--text-muted)">${esc(formatDate(n.createdAt, true))}</td>
      <td style="text-align:center">
        ${n.synthetic ? `<span class="simulated-badge">${esc(t('simulatedData'))}</span>` : ''}
      </td>
      <td>
        <div style="display:flex;gap:4px;justify-content:flex-end">
          <button class="quiet-button" type="button" data-open-need="${esc(n.id)}" style="font-size:11px">${esc(t('details'))}</button>
        </div>
      </td>
    </tr>`;
  }).join('');

  return `
  <div class="page-heading">
    <div>
      <span class="eyebrow">${esc(t('navNeeds'))}</span>
      <h1>${esc(t('needsTitle'))}</h1>
      <p>${esc(t('needsSub'))}</p>
    </div>
    <div class="heading-actions">
      <button class="primary-button" type="button" data-action="new-need">${icon('plus')} ${esc(t('addNeed'))}</button>
    </div>
  </div>

  <div class="panel">
    <!-- Filters Row -->
    <div class="filter-row" style="margin-bottom:12px;padding-bottom:12px;border-bottom:1px solid var(--border)">
      <input 
        type="search" 
        placeholder="${esc(t('search'))}" 
        value="${esc(state.filters.needsSearch)}" 
        data-filter="needsSearch" 
        style="min-width:200px;min-height:34px;padding:0 10px;border:1px solid var(--border);border-radius:7px;font-size:12px"
        aria-label="${esc(t('search'))}"
      />
      <select 
        data-filter="needsPriority" 
        style="min-height:34px;padding:0 10px;border:1px solid var(--border);border-radius:7px;font-size:12px"
        aria-label="${esc(t('needPriority'))}"
      >
        <option value="all">${esc(t('all'))}</option>
        <option value="عالية" ${state.filters.needsPriority === 'عالية' ? 'selected' : ''}>${esc(t('priorityHigh'))}</option>
        <option value="متوسطة" ${state.filters.needsPriority === 'متوسطة' ? 'selected' : ''}>${esc(t('priorityMedium'))}</option>
        <option value="منخفضة" ${state.filters.needsPriority === 'منخفضة' ? 'selected' : ''}>${esc(t('priorityLow'))}</option>
      </select>
      <select 
        data-filter="needsDomain" 
        style="min-height:34px;padding:0 10px;border:1px solid var(--border);border-radius:7px;font-size:12px"
        aria-label="${esc(t('needDomain'))}"
      >
        <option value="all">${esc(t('all'))}</option>
        ${domains.map(d => `<option value="${esc(d.id)}" ${state.filters.needsDomain === d.id ? 'selected' : ''}>${esc(tl(d.name))}</option>`).join('')}
      </select>
      <button 
        class="quiet-button" 
        type="button" 
        data-action="reset-needs-filters" 
        style="font-size:11px"
      >
        ${esc(t('resetFilters'))}
      </button>
    </div>

    <!-- Results Count -->
    <div style="font-size:11px;color:var(--text-muted);margin-bottom:8px">
      ${esc(t('selected'))}: <strong>${num(needs.length)}</strong> من <strong>${num(state.needs.length)}</strong>
    </div>

    <!-- Table -->
    <div style="overflow-x:auto">
      <table class="data-table">
        <thead>
          <tr>
            <th>${esc(t('needTitle'))}</th>
            <th style="text-align:center;min-width:100px">${esc(t('needPriority'))}</th>
            <th style="min-width:140px">${esc(t('needDomain'))}</th>
            <th style="min-width:160px">${esc(t('needCoverage'))}</th>
            <th style="min-width:100px">${esc(t('date'))}</th>
            <th style="text-align:center;width:140px"></th>
            <th style="width:100px"></th>
          </tr>
        </thead>
        <tbody>
          ${needs.length > 0 
            ? needRows 
            : `<tr><td colspan="7"><div class="empty-state"><p>${esc(t('noRecords'))}</p><p style="font-size:11px;color:var(--text-muted)">${esc(t('noRecordsSub'))}</p></div></td></tr>`}
        </tbody>
      </table>
    </div>
  </div>`;
}

// ============================================================
// DOMAINS — مجالات اليقظة
// ============================================================
function renderDomains() {
  // جدول المجالات مع أزرار التعديل والحذف
  const domainRows = state.domains.map(d=>{
    const count = state.items.filter(r=>r.domainId===d.id).length;
    const needsCount = state.needs.filter(n=>n.domainIds&&n.domainIds.includes(d.id)).length;
    const sourcesCount = state.sources.filter(s=>s.domainIds&&s.domainIds.includes(d.id)).length;
    return `<tr>
      <td>
        <div style="display:flex;align-items:center;gap:10px">
          <span style="width:16px;height:16px;border-radius:50%;background:${d.color};flex:none"></span>
          <div>
            <div style="font-weight:600;color:var(--text-primary);font-size:13px">${esc(tl(d.name))}</div>
            <div style="font-size:11px;color:var(--text-muted);margin-top:2px">${esc(tl(d.description)||t('noDescription')).substring(0,60)}${tl(d.description).length>60?'…':''}</div>
          </div>
        </div>
      </td>
      <td style="text-align:center">${d.synthetic?simBadge():''}</td>
      <td style="text-align:center;font-weight:600">${num(needsCount)}</td>
      <td style="text-align:center;font-weight:600">${num(sourcesCount)}</td>
      <td style="text-align:center;font-weight:600">${num(count)}</td>
      <td style="text-align:center">
        <button class="icon-button" type="button" data-action="edit-domain" data-id="${esc(d.id)}" title="${esc(t('edit'))}">${icon('edit')}</button>
        <button class="icon-button" type="button" data-action="delete-domain" data-id="${esc(d.id)}" title="${esc(t('delete'))}" style="color:var(--red)">${icon('trash')}</button>
      </td>
    </tr>`;
  }).join('');

  // بطاقات المجالات مع إحصائيات
  const domCards = state.domains.map(d=>{
    const count = state.items.filter(r=>r.domainId===d.id).length;
    const needsCount = state.needs.filter(n=>n.domainIds&&n.domainIds.includes(d.id)).length;
    const sourcesCount = state.sources.filter(s=>s.domainIds&&s.domainIds.includes(d.id)).length;
    return `<div class="data-card" style="border-top:3px solid ${d.color}">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px">
        <div style="display:flex;align-items:center;gap:10px;flex:1">
          <span style="width:14px;height:14px;border-radius:50%;background:${d.color};flex:none"></span>
          <strong style="font-size:14px;color:var(--accent-blue)">${esc(tl(d.name))}</strong>
        </div>
        <div style="display:flex;gap:6px;align-items:center">
          ${d.synthetic?simBadge():''}
          <button class="icon-button" type="button" data-action="edit-domain" data-id="${esc(d.id)}" title="${esc(t('edit'))}">${icon('edit')}</button>
          <button class="icon-button" type="button" data-action="delete-domain" data-id="${esc(d.id)}" title="${esc(t('delete'))}" style="color:var(--red)">${icon('trash')}</button>
        </div>
      </div>
      <p style="font-size:12px;color:var(--text-muted);margin:0 0 12px;min-height:32px">${esc(tl(d.description)||t('noDescription'))}</p>
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;padding-top:12px;border-top:1px solid var(--border-light)">
        <div style="text-align:center">
          <div style="font-size:18px;font-weight:700;color:var(--accent-blue)">${num(needsCount)}</div>
          <div style="font-size:10px;color:var(--text-muted);margin-top:2px">${esc(t('needsTitle'))}</div>
        </div>
        <div style="text-align:center">
          <div style="font-size:18px;font-weight:700;color:var(--accent-teal)">${num(sourcesCount)}</div>
          <div style="font-size:10px;color:var(--text-muted);margin-top:2px">${esc(t('sourcesTitle'))}</div>
        </div>
        <div style="text-align:center">
          <div style="font-size:18px;font-weight:700;color:var(--text-primary)">${num(count)}</div>
          <div style="font-size:10px;color:var(--text-muted);margin-top:2px">${esc(t('kpiItems'))}</div>
        </div>
      </div>
    </div>`;
  }).join('');

  return `
  <div class="page-heading">
    <div>
      <span class="eyebrow">${esc(t('navNeeds'))}</span>
      <h1>${esc(t('domainsTitle'))}</h1>
      <p>${esc(t('domainsSub'))}</p>
    </div>
    <div class="heading-actions">
      <button class="primary-button" type="button" data-action="new-domain">${icon('plus')} ${esc(t('addDomain'))}</button>
    </div>
  </div>
  
  <div class="panel" style="margin-bottom:16px">
    <div class="panel-head">
      <div>
        <span class="panel-kicker">${esc(t('list'))}</span>
        <h2>${esc(t('domainsTitle'))}</h2>
        <p>${esc(t('manageDomainsList'))}</p>
      </div>
    </div>
    <table class="data-table">
      <thead>
        <tr>
          <th>${esc(t('domainName'))}</th>
          <th style="text-align:center;width:100px">${esc(t('status'))}</th>
          <th style="text-align:center;width:80px">${esc(t('needsTitle'))}</th>
          <th style="text-align:center;width:80px">${esc(t('sourcesTitle'))}</th>
          <th style="text-align:center;width:80px">${esc(t('kpiItems'))}</th>
          <th style="text-align:center;width:100px">${esc(t('actions'))}</th>
        </tr>
      </thead>
      <tbody>
        ${domainRows}
      </tbody>
    </table>
  </div>

  <div class="panel" style="margin-bottom:16px">
    <div class="panel-head">
      <div>
        <span class="panel-kicker">${esc(t('cards'))}</span>
        <h2>${esc(t('domainsOverview'))}</h2>
        <p>${esc(t('domainStatistics'))}</p>
      </div>
    </div>
    <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:12px">
      ${domCards}
    </div>
  </div>

  <div class="panel">
    <div class="panel-head">
      <div>
        <span class="panel-kicker">خريطة</span>
        <h2>${esc(t('dsmTitle'))}</h2>
        <p>${esc(t('dsmSub'))}</p>
      </div>
    </div>
    ${renderDSMTable()}
  </div>`;
}

function renderDSMTable() {
  const needs = state.needs;
  const sources = state.sources;
  const matrix = buildDSM();
  const headers = sources.map(s=>`<th class="dsm-th">${esc(nameOf(s))}</th>`).join('');
  const rows = needs.map((n,ni)=>{
    const cells = sources.map((s,si)=>{
      const count = matrix[ni][si];
      const cls = count===0?'zero-coverage':'has-items';
      return `<td class="dsm-cell ${cls}" data-need="${esc(n.id)}" data-src="${esc(s.id)}" ${count>0?`data-action="dsm-click"`:''}>
        ${count===0?'—':num(count)}
      </td>`;
    }).join('');
    const rowTotal = matrix[ni].reduce((a,b)=>a+b,0);
    return `<tr>
      <td class="dsm-row-label">${esc(tl(n.title).substring(0,35))}…</td>
      ${cells}
      <td class="dsm-cell dsm-total">${num(rowTotal)}</td>
    </tr>`;
  }).join('');
  return `<div class="dsm-wrapper"><table class="dsm-table">
    <thead><tr><th class="dsm-th need-header">${esc(t('needsTitle'))}</th>${headers}<th class="dsm-th">${esc(t('kpiItems'))}</th></tr></thead>
    <tbody>${rows}</tbody>
  </table></div>`;
}

// ============================================================
// PROFILES — ملفات الاهتمام
// ============================================================
function renderProfiles() {
  const profiles = state.profiles;
  const cards = profiles.map(p=>{
    const need = needOf(p.needId);
    const qList = (p.surveillanceQuestions||[]).map(q=>`<li style="font-size:12px;color:var(--text-muted);margin-bottom:4px">${esc(tl(q))}</li>`).join('');
    return `<div class="data-card">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px">
        <div>
          <div style="font-weight:600;color:var(--text-primary);font-size:13px">${need?esc(tl(need.title)):'—'}</div>
          <div style="font-size:10px;color:var(--text-muted);margin-top:2px">${esc(t('profileNeed'))}</div>
        </div>
        ${p.synthetic?simBadge():''}
      </div>
      <div style="margin-bottom:8px">
        <div style="font-size:11px;font-weight:600;color:var(--text-secondary);margin-bottom:4px">${esc(t('profileQuestions'))}</div>
        <ul style="margin:0;padding-inline-start:16px">${qList}</ul>
      </div>
      ${p.keyTerms&&p.keyTerms.length?`<div style="display:flex;gap:4px;flex-wrap:wrap">${p.keyTerms.map(k=>`<span class="tag">${esc(k)}</span>`).join('')}</div>`:''}
    </div>`;
  }).join('');
  return `
  <div class="page-heading">
    <div>
      <span class="eyebrow">${esc(t('navNeeds'))}</span>
      <h1>${esc(t('profilesTitle'))}</h1>
      <p>${esc(t('profilesSub'))}</p>
    </div>
    <div class="heading-actions">
      <button class="primary-button" type="button" data-action="new-profile">${icon('plus')} ${esc(t('addProfile'))}</button>
    </div>
  </div>
  <div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px">${cards||`<div class="empty-state"><p>لا توجد ملفات اهتمام بعد</p></div>`}</div>`;
}

// ============================================================
// SOURCES — مصادر المعلومات
// ============================================================
function renderSourcesPage() {
  const sources = state.sources;
  const q = (state.filters.sourceType!=='all'||state.filters.sourceStatus!=='all');
  let filtered = [...sources];
  if (state.filters.sourceType!=='all') filtered=filtered.filter(s=>s.type===state.filters.sourceType);
  if (state.filters.sourceStatus!=='all') filtered=filtered.filter(s=>s.status===state.filters.sourceStatus);

  const cards = filtered.map(s=>{
    const count = state.items.filter(r=>r.sourceId===s.id).length;
    const typeLabel = {journal:t('typeJournal')||'دورية',repository:'مستودع',institution:'مؤسسة',network:t('network')||'شبكة مهنية',rss:'RSS'}[s.type]||s.type;
    return `<div class="source-card">
      <div class="source-card-head">
        <div class="source-symbol">${s.type==='journal'?'ج':s.type==='repository'?'م':s.type==='rss'?'R':'و'}</div>
        <div class="source-name-wrap">
          <h3>${esc(nameOf(s))}</h3>
          <div class="source-host">${esc(s.url)}</div>
          <div style="margin-top:4px"><span class="source-status status-${esc(s.status)}">${esc(t(s.status))}</span></div>
        </div>
        ${s.synthetic?simBadge():''}
      </div>
      <p class="source-description">${esc(tl(s.description)||t('noDescription'))}</p>
      <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px">
        <span class="chip">${esc(typeLabel)}</span>
        ${(s.domainIds||[]).map(did=>{ const d=domainOf(did); return d?`<span class="tag" style="color:${d.color}">${esc(tl(d.name))}</span>`:''; }).join('')}
      </div>
      <div class="source-meta">
        <span>${esc(t('lastCheck'))}: ${s.lastCheck?esc(formatDate(s.lastCheck,true)):esc(t('never'))}</span>
        <span>${num(count)} ${esc(t('itemsCount'))}</span>
      </div>
      <div class="source-actions">
        ${s.status==='active'?`<button class="secondary-button" type="button" data-monitor="${esc(s.id)}">${icon('radar')} ${esc(t('monitorSource'))}</button>`:''}
        <button class="quiet-button" type="button" data-change-status="${esc(s.id)}">${esc(t('changeState'))}</button>
      </div>
    </div>`;
  }).join('');

  return `
  <div class="page-heading">
    <div>
      <span class="eyebrow">${esc(t('navSources'))}</span>
      <h1>${esc(t('sourcesTitle'))}</h1>
      <p>${esc(t('sourcesSub'))}</p>
    </div>
    <div class="heading-actions">
      <button class="primary-button" type="button" data-action="new-source">${icon('plus')} ${esc(t('addSource'))}</button>
    </div>
  </div>
  <div class="filter-row">
    <select data-filter="sourceType">
      <option value="all">${esc(t('allSources'))}</option>
      <option value="journal"${state.filters.sourceType==='journal'?' selected':''}>دورية</option>
      <option value="repository"${state.filters.sourceType==='repository'?' selected':''}>مستودع</option>
      <option value="institution"${state.filters.sourceType==='institution'?' selected':''}>مؤسسة</option>
      <option value="network"${state.filters.sourceType==='network'?' selected':''}>شبكة</option>
      <option value="rss"${state.filters.sourceType==='rss'?' selected':''}>RSS</option>
    </select>
    <select data-filter="sourceStatus">
      <option value="all">${esc(t('allStates'))}</option>
      <option value="active"${state.filters.sourceStatus==='active'?' selected':''}>نشط</option>
      <option value="paused"${state.filters.sourceStatus==='paused'?' selected':''}>متوقف</option>
      <option value="error"${state.filters.sourceStatus==='error'?' selected':''}>به خطأ</option>
    </select>
  </div>
  <div class="source-grid">
    ${filtered.length?cards:`<div class="empty-state" style="grid-column:1/-1"><strong>${esc(t('noSource'))}</strong><p>${esc(t('noSourceSub'))}</p></div>`}
  </div>`;
}

function renderSourcesClassification() {
  const types = {journal:'دوريات',repository:'مستودعات',institution:'مواقع مؤسسية',network:'شبكات مهنية',rss:'خلاصات RSS'};
  const groups = {};
  state.sources.forEach(s=>{ if (!groups[s.type]) groups[s.type]=[]; groups[s.type].push(s); });
  const sections = Object.entries(groups).map(([type,srcs])=>`
    <div class="panel" style="margin-bottom:12px">
      <div class="panel-head"><h3>${esc(types[type]||type)} (${num(srcs.length)})</h3></div>
      <div style="display:grid;gap:6px">
        ${srcs.map(s=>`<div style="display:flex;align-items:center;justify-content:space-between;padding:8px;background:var(--bg-surface-alt);border-radius:6px">
          <div><strong style="font-size:12px">${esc(nameOf(s))}</strong><div style="font-size:10px;color:var(--text-muted)">${esc(s.url)}</div></div>
          <span class="source-status status-${esc(s.status)}">${esc(t(s.status))}</span>
        </div>`).join('')}
      </div>
    </div>`).join('');
  return `
  <div class="page-heading"><div><span class="eyebrow">${esc(t('navSources'))}</span><h1>${esc(t('sourceClassTitle'))}</h1><p>${esc(t('sourceClassSub'))}</p></div></div>
  ${sections}`;
}

function renderSourcesStatus() {
  const rows = state.sources.map(s=>`<tr>
    <td><strong>${esc(nameOf(s))}</strong><div style="font-size:10px;color:var(--text-muted)">${esc(s.url)}</div></td>
    <td><span class="source-status status-${esc(s.status)}">${esc(t(s.status))}</span></td>
    <td style="font-size:11px;color:var(--text-muted)">${s.lastCheck?esc(formatDate(s.lastCheck,true)):esc(t('never'))}</td>
    <td>${num(state.items.filter(r=>r.sourceId===s.id).length)} ${esc(t('itemsCount'))}</td>
    <td>
      <div style="display:flex;gap:4px">
        ${['active','paused','error'].map(st=>`<button class="quiet-button${s.status===st?' active':''}" type="button" data-set-status="${esc(s.id)}" data-status="${st}" style="font-size:10px;min-height:28px">${esc(t(st))}</button>`).join('')}
      </div>
    </td>
  </tr>`).join('');
  return `
  <div class="page-heading"><div><span class="eyebrow">${esc(t('navSources'))}</span><h1>${esc(t('sourceStatusTitle'))}</h1><p>${esc(t('sourceStatusSub'))}</p></div></div>
  <div class="panel"><table class="data-table">
    <thead><tr><th>${esc(t('sourceName'))}</th><th>${esc(t('status'))}</th><th>${esc(t('lastCheck'))}</th><th>${esc(t('itemsCount'))}</th><th></th></tr></thead>
    <tbody>${rows}</tbody>
  </table></div>`;
}

// ============================================================
// RECORDS PAGE — سجل المواد المرصودة
// ============================================================
function renderRecordsPage() {
  return `
  <div class="page-heading">
    <div>
      <span class="eyebrow">${esc(t('navMonitoring'))}</span>
      <h1>${esc(t('recordsTitle'))}</h1>
      <p>${esc(t('recordsSub'))}</p>
    </div>
  </div>
  <div class="filter-row">
    <input type="search" placeholder="${esc(t('searchRecords'))}" value="${esc(state.filters.q)}" data-filter="q" style="min-width:200px;min-height:34px;padding:0 10px;border:1px solid var(--border);border-radius:7px;font-size:12px">
    <select data-filter="topic">
      <option value="all">${esc(t('allTopics'))}</option>
      <option value="preservation"${state.filters.topic==='preservation'?' selected':''}>الحفظ الرقمي</option>
      <option value="ai"${state.filters.topic==='ai'?' selected':''}>الذكاء الاصطناعي</option>
      <option value="metadata"${state.filters.topic==='metadata'?' selected':''}>الميتاداتا</option>
      <option value="continuity"${state.filters.topic==='continuity'?' selected':''}>الاستمرارية</option>
    </select>
    <select data-filter="status">
      <option value="all">${esc(t('allStates'))}</option>
      <option value="new"${state.filters.status==='new'?' selected':''}>جديدة</option>
      <option value="watching"${state.filters.status==='watching'?' selected':''}>قيد الدراسة</option>
      <option value="analyzing"${state.filters.status==='analyzing'?' selected':''}>تم تحليلها</option>
      <option value="reviewed"${state.filters.status==='reviewed'?' selected':''}>تمت المعالجة</option>
    </select>
    <select data-filter="sort">
      <option value="newest"${state.filters.sort==='newest'?' selected':''}>الأحدث</option>
      <option value="oldest"${state.filters.sort==='oldest'?' selected':''}>الأقدم</option>
      <option value="priority"${state.filters.sort==='priority'?' selected':''}>الأولوية</option>
    </select>
    <button class="quiet-button" type="button" data-action="reset-filters" style="font-size:11px">${esc(t('resetFilters'))}</button>
    <button class="quiet-button" type="button" data-action="export-csv" style="font-size:11px">${icon('download')} CSV</button>
  </div>
  <div id="recordRegion"></div>`;
}

function renderRecordRegion() {
  const reg = $('#recordRegion');
  if (!reg) return;
  const filtered = getFilteredRecords();
  if (!filtered.length) {
    reg.innerHTML = `<div class="empty-state"><strong>${esc(t('noRecords'))}</strong><p>${esc(t('noRecordsSub'))}</p></div>`;
    return;
  }
  const cards = filtered.map(r=>{
    const src = sourceOf(r.sourceId);
    const isSelected = state.selectedIds.includes(r.id);
    return `<div class="record-card${isSelected?' selected':''}">
      <input type="checkbox" ${isSelected?'checked':''} data-select="${esc(r.id)}" aria-label="تحديد">
      <div class="record-content">
        <div class="record-meta">
          <span>${esc(nameOf(src))}</span>
          <span>·</span>
          <span>${esc(formatDate(r.createdAt,true))}</span>
          ${r.synthetic?`<span>·</span>${simBadge(r.demoItem)}`:''}
        </div>
        <h3>${esc(titleOf(r))}</h3>
        <p>${esc(summaryOf(r))}</p>
        <div class="record-footer">
          ${statusBadge(r.status)}
          <span class="chip">${esc({preservation:'الحفظ الرقمي',ai:'الذكاء الاصطناعي',metadata:'الميتاداتا',continuity:'الاستمرارية'}[r.topic]||r.topic)}</span>
          <span class="chip"><strong>${num(r.priority)}</strong></span>
        </div>
      </div>
      <div class="record-actions">
        <button class="icon-btn" type="button" data-toggle-save="${esc(r.id)}" aria-label="${r.saved?t('unsaveItem'):t('saveItem')}" title="${r.saved?t('unsaveItem'):t('saveItem')}">
          <svg viewBox="0 0 24 24" fill="${r.saved?'currentColor':'none'}" stroke="currentColor" stroke-width="1.7" class="${r.saved?'saved-mark':''}"><path d="M6 4.5A1.5 1.5 0 0 1 7.5 3h9A1.5 1.5 0 0 1 18 4.5V21l-6-4-6 4V4.5Z"/></svg>
        </button>
        <button class="icon-btn" type="button" data-open-item="${esc(r.id)}" aria-label="${esc(t('details'))}" title="${esc(t('details'))}">${icon('eye')}</button>
      </div>
    </div>`;
  }).join('');
  reg.innerHTML = `
  <div class="toolbar-bottom">
    <span>${num(filtered.length)} ${esc(t('kpiItems'))}</span>
    ${state.selectedIds.length?`<div class="bulk-tools">
      <span>${num(state.selectedIds.length)} ${esc(t('selected'))}</span>
      <button class="quiet-button" type="button" data-bulk-status="watching" style="font-size:11px">${esc(t('markWatching'))}</button>
      <button class="quiet-button" type="button" data-bulk-status="reviewed" style="font-size:11px">${esc(t('markReviewed'))}</button>
    </div>`:''}
  </div>
  <div class="record-list">${cards}</div>`;
}

// ============================================================
// REVIEW QUEUE — طابور المراجعة
// ============================================================
function renderReviewQueue() {
  const queue = reviewQueueItems();
  if (!queue.length) return `
  <div class="page-heading"><div><span class="eyebrow">${esc(t('navMonitoring'))}</span><h1>${esc(t('reviewTitle'))}</h1><p>${esc(t('reviewSub'))}</p></div></div>
  <div class="empty-state"><strong>✓ ${esc(t('reviewEmpty'))}</strong></div>`;

  const cards = queue.map(r=>{
    const src = sourceOf(r.sourceId);
    return `<div class="data-card" style="margin-bottom:10px">
      <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:10px">
        <div style="flex:1;min-width:0">
          <div class="record-meta" style="margin-bottom:4px">
            <span>${esc(nameOf(src))}</span> · <span>${esc(formatDate(r.createdAt,true))}</span>
            ${r.synthetic?simBadge():''}
          </div>
          <h3 style="margin:0 0 6px;font-size:14px;color:var(--accent-blue)">${esc(titleOf(r))}</h3>
          <p style="margin:0 0 10px;font-size:12px;color:var(--text-muted)">${esc(summaryOf(r))}</p>
          <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap">
            ${statusBadge(r.status)}
            <span class="chip"><strong>${num(r.priority)}</strong></span>
          </div>
        </div>
        <div style="display:flex;flex-direction:column;gap:6px;flex:none">
          <button class="primary-button" type="button" data-accept-item="${esc(r.id)}" style="font-size:11px">${icon('check')} ${esc(t('acceptAnalyze'))}</button>
          <button class="quiet-button" type="button" data-archive-item="${esc(r.id)}" style="font-size:11px">${esc(t('archiveItem'))}</button>
          <button class="quiet-button" type="button" data-ignore-item="${esc(r.id)}" style="font-size:11px">${esc(t('ignoreItem'))}</button>
        </div>
      </div>
      <textarea placeholder="${esc(t('addNote'))}" style="width:100%;margin-top:10px;min-height:52px;padding:7px;border:1px solid var(--border);border-radius:6px;font-size:12px;resize:vertical" data-note-item="${esc(r.id)}">${esc(r.reviewNote||'')}</textarea>
      <button class="quiet-button" type="button" data-save-note="${esc(r.id)}" style="font-size:11px;margin-top:4px">حفظ الملاحظة</button>
    </div>`;
  }).join('');

  return `
  <div class="page-heading">
    <div>
      <span class="eyebrow">${esc(t('navMonitoring'))}</span>
      <h1>${esc(t('reviewTitle'))}</h1>
      <p>${esc(t('reviewSub'))}</p>
    </div>
    <div class="heading-actions"><span class="chip priority-medium">${num(queue.length)} ${esc(t('kpiPending'))}</span></div>
  </div>
  ${cards}`;
}

// ============================================================
// ANALYSIS PAGE — مختبر التحليل
// ============================================================
function createAnalysis(item) {
  const hash = item.id.split('').reduce((a,c)=>a+c.charCodeAt(0),0);
  const scores = [88,92,75,85,68,72,80,65,70,78];
  const score = scores[hash % scores.length];
  const kinds = ['kindPolicy','kindTechnology','kindContinuity','kindAccess'];
  const kindKey = kinds[hash % kinds.length];
  const keywordSets = {
    preservation:['OAIS','ISO 14721','حفظ رقمي','استمرارية','مستودع','معيار'],
    ai:['GPT-4','LLM','ذكاء اصطناعي','فهرسة آلية','NLP','تعلم آلي'],
    metadata:['Dublin Core','MARC21','ميتاداتا','RDA','وصف','تشغيل بيني'],
    continuity:['هجرة','تقادم','PDF/A','استمرارية','حفظ طويل المدى','تنسيقات']
  };
  const keywords = keywordSets[item.topic]||keywordSets.preservation;
  return {
    score,
    kindKey,
    createdAt:nowISO2(),
    summary:{
      ar:`ملخص تجريبي لـ «${tl(item.title)}»: تُمثّل هذه المادة ${score>=80?'إشارة استراتيجية بالغة الأهمية':'معلومة ذات صلة'} في مجال ${item.topic||'الحفظ الرقمي'}، وتستوجب ${score>=80?'متابعة أولوية':'مراجعة دورية'} من المختصين.`,
      fr:`Résumé simulé : cette information représente ${score>=80?'un signal stratégique majeur':'une information pertinente'}.`,
      en:`Simulated summary: this item represents ${score>=80?'a high-priority strategic signal':'a relevant information'} in the domain.`
    },
    keywords: keywords.slice(0,6),
    primaryTopic:item.topic||'preservation',
    secondaryTopic:'standards',
    entities:{
      organisations:['IFLA','ISO','UNESCO'],
      persons:[],
      technologies:keywords.slice(0,3)
    },
    relevance:{
      ar:'ذات صلة مباشرة بمهام اليقظة المعلوماتية في المكتبات ومؤسسات الأرشيف.',
      fr:'Directement pertinent pour la veille informationnelle en bibliothèques et archives.',
      en:'Directly relevant to information vigilance tasks in libraries and archival institutions.'
    },
    impact:{
      ar:score>=80?'تأثير محتمل على السياسات المؤسسية وقرارات الاستثمار التقني.':'تأثير عملي يحتاج إلى تقييم من المختصين.',
      fr:score>=80?'Impact potentiel sur les politiques institutionnelles.':'Impact pratique nécessitant évaluation.',
      en:score>=80?'Potential impact on institutional policies and technical investment decisions.':'Practical impact requiring specialist evaluation.'
    },
    reason:{
      ar:score>=80?t('scoreWhyHigh'):score>=60?t('scoreWhyMedium'):t('scoreWhyLow'),
      fr:score>=80?'Impact potentiel élevé sur les politiques ou la continuité.':'Intérêt opérationnel à confirmer.',
      en:score>=80?'High potential impact on policies or access continuity.':'Operational interest to be confirmed.'
    },
    reasons:[
      {ar:'المادة مصدرها مؤسسة أو دورية ذات مصداقية في مجال المكتبات والأرشيف.',fr:'Source provenant d\'une institution ou revue de référence.',en:'Source from a credible library or archival institution or journal.'},
      {ar:score>=80?'المحتوى يتناول تطوراً جوهرياً يؤثر على ممارسات الحفظ أو الفهرسة.':'المحتوى يوفر معلومات عملية مفيدة رغم محدودية أثرها المباشر.',fr:score>=80?'Le contenu porte sur un développement majeur.':'Le contenu fournit des informations pratiques.',en:score>=80?'Content addresses a major development affecting preservation or cataloging practices.':'Content provides useful practical information with limited direct impact.'}
    ],
    synthetic:true
  };
}

function renderAnalysisPage() {
  const items = state.items;
  const selId = state.selectedRecord;
  const selItem = selId ? recordOf(selId) : null;
  const existing = selId ? state.analyses[selId] : null;

  const opts = items.map(r=>`<option value="${esc(r.id)}"${r.id===selId?' selected':''}>${esc(titleOf(r).substring(0,60))}</option>`).join('');

  let resultHTML = `<div class="empty-state"><strong>${esc(t('analysisNone'))}</strong><p>${esc(t('analysisNoneSub'))}</p></div>`;
  if (existing && selItem) {
    const an = existing;
    const scoreClass = an.score>=80?'':'';
    const badgeColor = an.score>=80?'var(--priority-high)':an.score>=60?'var(--priority-medium)':'var(--priority-low)';
    resultHTML = `
    <div class="analysis-score">
      <div class="score-ring" style="border-color:${badgeColor};color:${badgeColor}">${num(an.score)}</div>
      <div class="score-copy">
        <h3>${esc(t('analysisReady'))} ${simBadge()}</h3>
        <p>${esc(t('importance'))}: ${an.score>=80?t('high'):an.score>=60?t('medium'):t('low')}</p>
        <p style="font-size:10px;color:var(--text-muted)">${esc(formatDate(an.createdAt))}</p>
      </div>
    </div>
    ${an.score>=80?`<div style="margin-bottom:12px"><button class="primary-button" type="button" data-create-alert="${esc(selId)}">${icon('bell')} ${esc(t('createAlert'))}</button></div>`:''}
    <div class="analysis-section">
      <h3>${esc(t('executiveSummary'))}</h3>
      <p>${esc(tl(an.summary))}</p>
    </div>
    <div class="analysis-section">
      <h3>${esc(t('keywords'))}</h3>
      <div style="display:flex;gap:5px;flex-wrap:wrap">${(an.keywords||[]).map(k=>`<span class="tag">${esc(k)}</span>`).join('')}</div>
    </div>
    <div class="analysis-section">
      <h3>${esc(t('mainTopic'))}</h3>
      <p>${esc(an.primaryTopic)} / ${esc(an.secondaryTopic)}</p>
    </div>
    <div class="analysis-section">
      <h3>${esc(t('entities'))}</h3>
      ${an.entities?`<div>
        ${an.entities.organisations?.length?`<div class="entity-row"><span>مؤسسات</span><span>${an.entities.organisations.join('، ')}</span></div>`:''}
        ${an.entities.technologies?.length?`<div class="entity-row"><span>تقنيات</span><span>${an.entities.technologies.join('، ')}</span></div>`:''}
      </div>`:''}
    </div>
    <div class="analysis-section">
      <h3>${esc(t('institutionImpact'))}</h3>
      <p>${esc(tl(an.relevance))}</p>
    </div>
    <div class="analysis-section">
      <h3>${esc(t('analysisReason'))}</h3>
      <p>${esc(tl(an.reason))}</p>
      ${(an.reasons||[]).map(r=>`<p style="margin-top:4px;font-size:11px;color:var(--text-muted)">• ${esc(tl(r))}</p>`).join('')}
    </div>`;
  }

  return `
  <div class="page-heading">
    <div>
      <span class="eyebrow">${esc(t('navMonitoring'))}</span>
      <h1>${esc(t('analysisTitle'))}</h1>
      <p>${esc(t('analysisSub'))}</p>
    </div>
  </div>
  <div class="analysis-layout">
    <div class="analysis-main">
      <div style="display:flex;gap:10px;align-items:center;margin-bottom:16px;flex-wrap:wrap">
        <select style="flex:1;min-height:36px;padding:0 10px;border:1px solid var(--border);border-radius:7px;font-size:12px" id="analysisSelect">
          <option value="">${esc(t('selectRecord'))}</option>
          ${opts}
        </select>
        <button class="primary-button" type="button" data-action="run-analysis">${icon('analysis')} ${esc(t('runAnalysis'))}</button>
      </div>
      ${resultHTML}
    </div>
    <div class="analysis-aside">
      ${selItem?`
      <div class="analysis-side-card">
        <h3>${esc(t('evidence'))}</h3>
        <p>${esc(titleOf(selItem))}</p>
        <div style="margin-top:6px;font-size:11px;color:var(--text-muted)">
          ${esc(nameOf(sourceOf(selItem.sourceId)))} · ${esc(formatDate(selItem.createdAt,true))}
        </div>
      </div>`:`<div class="analysis-side-card"><p style="color:var(--text-muted);font-size:12px">${esc(t('noEvidence'))}</p></div>`}
    </div>
  </div>`;
}

// ============================================================
// ALERTS PAGE — التنبيهات
// ============================================================
function renderAlertsPage() {
  let alerts = [...state.alerts].sort((a,b)=>new Date(b.createdAt)-new Date(a.createdAt));
  if (state.filters.alertStatus!=='all') alerts=alerts.filter(a=>a.status===state.filters.alertStatus);

  const cards = alerts.map(a=>{
    const item = recordOf(a.itemId);
    const statusColors = {new:'status-new',investigating:'status-watching',resolved:'status-reviewed'};
    return `<div class="alert-card${a.priority==='medium'?' medium':a.priority==='low'?' low':''}">
      <div class="alert-head">
        <div class="alert-priority">${a.priority==='high'?'!':'~'}</div>
        <div class="alert-head-main">
          <h3>${esc(tl(a.title))}</h3>
          <p>${esc(tl(a.reason))}</p>
          <div style="display:flex;gap:6px;align-items:center;margin-top:4px">
            <span class="chip ${statusColors[a.status]||'status-new'}">${a.status==='new'?t('newAlert'):a.status==='investigating'?t('investigating'):t('resolved')}</span>
            ${a.synthetic?simBadge():''}
          </div>
        </div>
      </div>
      <div class="alert-detail-grid">
        <div class="alert-detail"><small>${esc(t('eventType'))}</small><span>${esc(a.type||'—')}</span></div>
        <div class="alert-detail"><small>${esc(t('impact'))}</small><span>${esc(tl(a.impact))}</span></div>
        <div class="alert-detail"><small>${esc(t('followup'))}</small><span>${esc(tl(a.action))}</span></div>
      </div>
      <div class="alert-foot">
        <span style="font-size:10px;color:var(--text-muted)">${esc(formatDate(a.createdAt))}</span>
        <div style="display:flex;gap:6px;flex-wrap:wrap">
          ${item?`<button class="quiet-button" type="button" data-open-item="${esc(a.itemId)}" style="font-size:11px">${esc(t('openEvidence'))}</button>`:''}
          ${['new','investigating','resolved'].filter(s=>s!==a.status).map(s=>`<button class="quiet-button" type="button" data-alert-status="${esc(a.id)}" data-status="${s}" style="font-size:11px">${s==='investigating'?t('investigating'):s==='resolved'?t('resolved'):t('newAlert')}</button>`).join('')}
        </div>
      </div>
    </div>`;
  }).join('');

  return `
  <div class="page-heading">
    <div>
      <span class="eyebrow">${esc(t('navAlerts'))}</span>
      <h1>${esc(t('alertsTitle'))}</h1>
      <p>${esc(t('alertsSub'))}</p>
    </div>
    <div class="heading-actions">
      <button class="primary-button" type="button" data-action="new-alert">${icon('plus')} ${esc(t('createAlert'))}</button>
    </div>
  </div>
  <div class="filter-row">
    <select data-filter="alertStatus">
      <option value="all">${esc(t('allStates'))}</option>
      <option value="new"${state.filters.alertStatus==='new'?' selected':''}>جديد</option>
      <option value="investigating"${state.filters.alertStatus==='investigating'?' selected':''}>قيد الدراسة</option>
      <option value="resolved"${state.filters.alertStatus==='resolved'?' selected':''}>تمت المعالجة</option>
    </select>
  </div>
  <div class="alert-grid">
    ${alerts.length?cards:`<div class="empty-state"><strong>${esc(t('noAlerts'))}</strong><p>${esc(t('noAlertsSub'))}</p></div>`}
  </div>`;
}

// ============================================================
// PRIORITY ITEMS — المواد ذات الأولوية
// ============================================================
function renderPriorityItems() {
  const items = priorityItems();
  return `
  <div class="page-heading"><div><span class="eyebrow">${esc(t('navAlerts'))}</span><h1>${esc(t('priorityItemsTitle'))}</h1><p>${esc(t('priorityItemsSub'))}</p></div></div>
  <div class="record-list">
    ${items.length?items.map(r=>{
      const src=sourceOf(r.sourceId);
      const an=state.analyses[r.id];
      return `<div class="record-card">
        <div></div>
        <div class="record-content">
          <div class="record-meta">${esc(nameOf(src))} · ${esc(formatDate(r.createdAt,true))} ${simBadge()}</div>
          <h3>${esc(titleOf(r))}</h3>
          <p>${esc(summaryOf(r))}</p>
          <div class="record-footer">${statusBadge(r.status)}<span class="chip priority-high">الأهمية: ${num(an?.score||r.priority)}</span></div>
        </div>
        <div class="record-actions">
          <button class="primary-button" type="button" data-create-alert="${esc(r.id)}" style="font-size:11px">${icon('bell')} تنبيه</button>
          <button class="icon-btn" type="button" data-open-item="${esc(r.id)}">${icon('eye')}</button>
        </div>
      </div>`;
    }).join(''):`<div class="empty-state"><strong>لا توجد مواد عالية الأولوية بدون تنبيه حالياً</strong></div>`}
  </div>`;
}

// ============================================================
// RELATED INFO — المعلومات المرتبطة
// ============================================================
function renderRelatedInfo() {
  const groups = {};
  state.items.forEach(r=>{ if(!groups[r.topic]) groups[r.topic]=[]; groups[r.topic].push(r); });
  const topicNames = {preservation:t('topicPreservation'),ai:t('topicAI'),metadata:t('topicMetadata'),continuity:t('kindContinuity')};
  const sections = Object.entries(groups).map(([topic,items])=>`
    <div class="panel" style="margin-bottom:12px">
      <div class="panel-head"><h3>${esc(topicNames[topic]||topic)} (${num(items.length)})</h3></div>
      <div class="record-list">
        ${items.map(r=>`<div class="record-card">
          <div></div>
          <div class="record-content">
            <div class="record-meta">${esc(nameOf(sourceOf(r.sourceId)))} · ${esc(formatDate(r.createdAt,true))}</div>
            <h3>${esc(titleOf(r))}</h3>
          </div>
          <button class="icon-btn" type="button" data-open-item="${esc(r.id)}">${icon('eye')}</button>
        </div>`).join('')}
      </div>
    </div>`).join('');
  return `
  <div class="page-heading"><div><span class="eyebrow">${esc(t('navAlerts'))}</span><h1>${esc(t('relatedTitle'))}</h1><p>${esc(t('relatedSub'))}</p></div></div>
  ${sections}`;
}

// ============================================================
// REPORTS PAGE — التقارير
// ============================================================
function renderReportsPage() {
  const rep = state.currentReport ? state.reports.find(r=>r.id===state.currentReport) : null;
  return `
  <div class="page-heading">
    <div>
      <span class="eyebrow">${esc(t('navPublication'))}</span>
      <h1>${esc(t('reportsTitle'))}</h1>
      <p>${esc(t('reportsSub'))}</p>
    </div>
  </div>
  <div class="report-layout">
    <div class="report-form">
      <h2>${esc(t('createReport'))}</h2>
      <div class="report-fields">
        <div class="field"><label>${esc(t('reportTitle'))}</label><input type="text" id="repTitle" placeholder="عنوان التقرير…"></div>
        <div class="field"><label>${esc(t('reportTopic'))}</label>
          <select id="repTopic">
            <option value="all">${esc(t('allTopics'))}</option>
            <option value="preservation">الحفظ الرقمي</option>
            <option value="ai">الذكاء الاصطناعي</option>
            <option value="metadata">الميتاداتا</option>
          </select>
        </div>
        <div class="field"><label>${esc(t('period'))}</label>
          <select id="repRange">
            <option value="all">${esc(t('allDates'))}</option>
            <option value="7">آخر 7 أيام</option>
            <option value="30">آخر 30 يوماً</option>
          </select>
        </div>
        <button class="primary-button" type="button" data-action="create-report" style="margin-top:4px">${esc(t('createReport'))}</button>
      </div>
      <div class="report-history">
        <h3>${esc(t('reportsHistory'))}</h3>
        ${state.reports.map(r=>`<button type="button" data-open-report="${esc(r.id)}">
          ${esc(tl(r.title))} <small style="display:block;color:var(--text-muted)">${esc(formatDate(r.createdAt,true))}</small>
        </button>`).join('')||`<p style="font-size:11px;color:var(--text-muted)">لا توجد تقارير محفوظة</p>`}
      </div>
    </div>
    <div>
      ${rep ? reportPreview(rep) : `<div class="empty-state" style="min-height:400px"><strong>${esc(t('noReport'))}</strong><p>${esc(t('noReportSub'))}</p></div>`}
    </div>
  </div>`;
}

function reportPreview(rep) {
  const rows = (rep.itemIds||[]).map(id=>recordOf(id)).filter(Boolean);
  const highlights = rows.slice(0,5);
  const dir = state.language==='ar'?'rtl':'ltr';
  return `<div class="report-preview" dir="${dir}">
    <div class="report-brand">
      <span>${esc(t('appName'))} · ${esc(t('prototype'))}</span>
      <span>${esc(formatDate(rep.createdAt,true))}</span>
    </div>
    <h1>${esc(tl(rep.title))}</h1>
    <p class="report-subtitle">${esc(t('reportTopic'))}: ${esc(rep.topic==='all'?t('allTopics'):rep.topic)} · ${esc(formatDate(rep.period?.from,true))} — ${esc(formatDate(rep.period?.to,true))}</p>
    <div class="report-meta-grid">
      <div><small>${esc(t('kpiItems'))}</small><strong>${num(rows.length)}</strong></div>
      <div><small>${esc(t('kpiAlerts'))}</small><strong>${num((rep.alertIds||[]).length)}</strong></div>
      <div><small>${esc(t('kpiNeeds'))}</small><strong>—</strong></div>
    </div>
    <h2>${esc(t('summary'))}</h2>
    <p>${esc(tl(rep.content?.summary))}</p>
    <h2>${esc(t('findings'))}</h2>
    <ul>${(rep.content?.findings||[]).map(f=>`<li>${esc(tl(f))}</li>`).join('')}</ul>
    <h2>${esc(t('trends'))}</h2>
    <p>${esc(tl(rep.content?.trends))}</p>
    <h2>${esc(t('recommendation'))}</h2>
    <ul>${(rep.content?.recommendations||[]).map(r=>`<li>${esc(tl(r))}</li>`).join('')}</ul>
    <h2>${esc(t('references'))}</h2>
    <ul>${rows.map(r=>`<li>${esc(titleOf(r))} — ${esc(nameOf(sourceOf(r.sourceId)))}</li>`).join('')||`<li>—</li>`}</ul>
    <div class="report-disclaimer">${esc(t('reportDisclaimer'))}</div>
    <div style="margin-top:16px;display:flex;gap:8px">
      <button class="primary-button" type="button" onclick="window.print()">${icon('print')} ${esc(t('exportPdf'))}</button>
    </div>
  </div>`;
}

function makeReport(title, topic, range) {
  const cutoff = range==='7'?Date.now()-7*86400000:range==='30'?Date.now()-30*86400000:0;
  const recs = state.items.filter(r=>(topic==='all'||r.topic===topic)&&(!cutoff||new Date(r.createdAt).getTime()>=cutoff));
  const ids = recs.map(r=>r.id);
  return {
    id:`report-${uid()}`,
    title: {ar:title,fr:title,en:title},
    topic, range,
    period:{from:cutoff?new Date(cutoff).toISOString():state.items.length?[...state.items].sort((a,b)=>new Date(a.createdAt)-new Date(b.createdAt))[0].createdAt:new Date().toISOString(),to:new Date().toISOString()},
    itemIds:ids,
    alertIds:state.alerts.filter(a=>ids.includes(a.itemId)).map(a=>a.id),
    content:{
      summary:{ar:`تقرير ${topic==='all'?'شامل':'موضوعي'} يستعرض ${recs.length} مادة مرصودة. ${t('reportDisclaimer')}`,fr:'Rapport simulé.',en:'Simulated report.'},
      findings:[
        {ar:`رُصدت ${recs.length} مادة معلوماتية في الفترة المحددة.`,fr:`${recs.length} éléments identifiés.`,en:`${recs.length} items identified.`},
        {ar:`أُنجزت ${recs.filter(r=>r.status==='analyzing'||r.status==='reviewed').length} تحليلاً منها.`,fr:'Analyses réalisées.',en:'Analyses completed.'},
        {ar:`تُغطّي المواد ${new Set(recs.map(r=>r.topic)).size} موضوعاً رئيسياً.`,fr:'Thèmes couverts.',en:'Main topics covered.'}
      ],
      trends:{ar:'الاتجاه العام نحو تبني معايير دولية وأدوات رقمية متطورة.',fr:'Tendance vers les normes internationales.',en:'Trend toward international standards and advanced digital tools.'},
      recommendations:[
        {ar:t('recOne'),fr:t('recOne'),en:t('recOne')},
        {ar:t('recTwo'),fr:t('recTwo'),en:t('recTwo')}
      ]
    },
    createdAt:nowISO2(), synthetic:false
  };
}

// ============================================================
// DISTRIBUTIONS — توزيع المعلومات
// ============================================================
function renderDistributions() {
  const dists = state.distributions || [];
  return `
  <div class="page-heading">
    <div>
      <span class="eyebrow">${esc(t('navPublication'))}</span>
      <h1>${esc(t('distributionsTitle'))}</h1>
      <p>${esc(t('distributionsSub'))}</p>
    </div>
    <div class="heading-actions">
      <button class="primary-button" type="button" data-action="new-distribution">${icon('plus')} ${esc(t('addDistribution'))}</button>
    </div>
  </div>
  <div class="panel">
    <table class="data-table">
      <thead><tr><th>${esc(t('distTitle'))}</th><th>${esc(t('distGroup'))}</th><th>${esc(t('date'))}</th><th>${esc(t('priority'))}</th><th>${esc(t('kpiItems'))}</th><th></th></tr></thead>
      <tbody>
        ${dists.length?dists.map(d=>`<tr>
          <td><strong>${esc(tl(d.title))}</strong><div style="font-size:11px;color:var(--text-muted);margin-top:2px">${esc(tl(d.contentSummary||''))}</div></td>
          <td><span class="chip">${esc(tl(d.recipientGroup))}</span></td>
          <td style="font-size:11px">${esc(formatDate(d.distributionDate,true))}</td>
          <td>${priorityBadge(d.priority)}</td>
          <td>${num((d.itemIds||[]).length)}</td>
          <td>${d.synthetic?simBadge():''}</td>
        </tr>`).join(''):`<tr><td colspan="6"><div class="empty-state"><p>لا توجد ملاحظات توزيع بعد</p></div></td></tr>`}
      </tbody>
    </table>
  </div>`;
}

// ============================================================
// ARCHIVE — الأرشيف
// ============================================================
function renderArchive() {
  const archived = state.items.filter(r=>r.status==='reviewed');
  return `
  <div class="page-heading"><div><span class="eyebrow">${esc(t('navPublication'))}</span><h1>${esc(t('archiveTitle'))}</h1><p>${esc(t('archiveSub'))}</p></div></div>
  <div class="record-list">
    ${archived.length?archived.map(r=>`<div class="record-card">
      <div></div>
      <div class="record-content">
        <div class="record-meta">${esc(nameOf(sourceOf(r.sourceId)))} · ${esc(formatDate(r.createdAt,true))} ${simBadge()}</div>
        <h3>${esc(titleOf(r))}</h3>
        <p>${esc(summaryOf(r))}</p>
        <div class="record-footer">${statusBadge(r.status)}</div>
      </div>
      <button class="icon-btn" type="button" data-open-item="${esc(r.id)}">${icon('eye')}</button>
    </div>`).join(''):`<div class="empty-state"><strong>لا توجد مواد مؤرشفة بعد</strong><p>المواد التي تمت معالجتها ستظهر هنا.</p></div>`}
  </div>`;
}

// ============================================================
// EFFECTIVENESS — تقييم الفعالية
// ============================================================
function renderEffectiveness() {
  const kpis = computeKPIs();
  const trend = trendDirection();
  const trendIcon = trend===t('trendInsufficient')?'—':trend==='up'?'↑':trend==='down'?'↓':'→';
  const trendClass = trend==='up'?'up':trend==='down'?'down':'flat';

  // Build bar chart SVG for topics
  const topicsData = {};
  state.items.forEach(r=>{ topicsData[r.topic]=(topicsData[r.topic]||0)+1; });
  const maxVal = Math.max(...Object.values(topicsData),1);
  const barW = 60; const barGap = 20; const chartH = 100;
  const topicEntries = Object.entries(topicsData);
  const svgW = topicEntries.length*(barW+barGap)+barGap;
  const bars = topicEntries.map(([topic,count],i)=>{
    const h = Math.round(count/maxVal*chartH);
    const x = barGap+i*(barW+barGap);
    const y = chartH-h+20;
    const name = {preservation:'حفظ',ai:'ذكاء',metadata:'ميتا',continuity:'استمر'}[topic]||topic;
    return `<rect x="${x}" y="${y}" width="${barW}" height="${h}" rx="3" fill="var(--accent-teal)" opacity="0.8"/>
      <text x="${x+barW/2}" y="${chartH+36}" text-anchor="middle" font-size="10" fill="var(--text-muted)">${esc(name)}</text>
      <text x="${x+barW/2}" y="${y-4}" text-anchor="middle" font-size="10" fill="var(--accent-teal)" font-weight="600">${count}</text>`;
  }).join('');

  const kpiCards = [
    {label:t('kpiItems'),value:kpis.totalItems,note:`${t('kpiSources')}: ${kpis.activeSources}`,cls:''},
    {label:t('kpiAnalysisRate'),value:`${kpis.analysisRate}%`,note:'نسبة المواد المحللة',cls:''},
    {label:t('kpiAlerts'),value:unreadAlerts(),note:'تنبيهات جديدة',cls:'alert-kpi'},
    {label:'معدل حل التنبيهات',value:`${kpis.alertResolutionRate}%`,note:'من إجمالي التنبيهات',cls:''},
    {label:t('kpiCoverage'),value:`${kpis.coverageRate}%`,note:'من الاحتياجات مغطاة',cls:''},
    {label:t('kpiReports'),value:kpis.reportsThisMonth,note:'هذا الشهر',cls:'blue-kpi'}
  ].map(k=>`<div class="kpi-card ${k.cls}">
    <div class="kpi-label">${esc(k.label)}</div>
    <div class="kpi-value">${esc(String(k.value))}</div>
    <div class="kpi-note">${esc(k.note)}</div>
  </div>`).join('');

  return `
  <div class="page-heading">
    <div>
      <span class="eyebrow">${esc(t('navEvaluation'))}</span>
      <h1>${esc(t('effectivenessTitle'))}</h1>
      <p>${esc(t('effectivenessSub'))}</p>
    </div>
    <div class="heading-actions">
      <button class="quiet-button" type="button" data-action="export-kpis">${icon('download')} تصدير JSON</button>
    </div>
  </div>

  <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin-bottom:20px">${kpiCards}</div>

  <div class="panel" style="margin-bottom:16px">
    <div class="panel-head"><h2>توزيع المواد حسب الموضوع</h2>
      <div class="kpi-trend ${trendClass}">${trendIcon} ${esc(typeof trend==='string'&&trend===t('trendInsufficient')?trend:'اتجاه التدفق')}</div>
    </div>
    <svg viewBox="0 0 ${svgW} 140" preserveAspectRatio="xMidYMid meet" style="width:100%;max-height:160px">
      ${bars}
    </svg>
  </div>

  <div class="panel">
    <div class="panel-head"><h2>التقييم النوعي</h2><p>مقياس 1-5 — محاكاة تجريبية</p></div>
    <div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px">
      ${[['الصلة','relevance',4],['التوقيت','timeliness',3],['التغطية','coverage',3],['قابلية الاستخدام','usability',4]].map(([label,key,val])=>`
        <div style="padding:12px;background:var(--bg-surface-alt);border-radius:8px">
          <div style="font-size:11px;font-weight:600;color:var(--text-secondary);margin-bottom:6px">${esc(label)}</div>
          <div style="display:flex;gap:4px;margin-bottom:6px">
            ${[1,2,3,4,5].map(i=>`<span style="width:20px;height:20px;border-radius:50%;border:1.5px solid var(--accent-teal);background:${i<=val?'var(--accent-teal)':'transparent'};display:inline-block"></span>`).join('')}
            <strong style="margin-inline-start:4px;font-size:12px">${val}/5</strong>
          </div>
          <p style="margin:0;font-size:10px;color:var(--text-muted)">تقييم تجريبي — ${simBadge()}</p>
        </div>`).join('')}
    </div>
  </div>`;
}

// ============================================================
// DETAIL DIALOGS — نوافذ التفاصيل
// ============================================================
function openItemDetail(itemId) {
  const r = recordOf(itemId);
  if (!r) return;
  const src = sourceOf(r.sourceId);
  const need = needOf(r.needId);
  const an = state.analyses[r.id];
  const related = state.items.filter(x=>x.topic===r.topic&&x.id!==r.id).slice(0,3);
  const histHTML = (r.history||[]).map(h=>`<div style="font-size:10px;color:var(--text-muted);padding:3px 0;border-bottom:1px solid var(--border-light)">${esc(formatDate(h.createdAt))} — ${esc(h.key||h.value||'')}</div>`).join('');
  const body = `
  <div class="detail-hero">
    <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;margin-bottom:6px">
      ${statusBadge(r.status)} ${r.synthetic?simBadge(r.demoItem):''}
    </div>
    <h3>${esc(titleOf(r))}</h3>
    <p>${esc(tl(r.summary))}</p>
  </div>
  <div class="detail-metrics">
    <div><small>${esc(t('source'))}</small><strong>${esc(nameOf(src))}</strong></div>
    <div><small>${esc(t('date'))}</small><strong>${esc(formatDate(r.createdAt,true))}</strong></div>
    <div><small>${esc(t('priority'))}</small><strong>${num(r.priority)}</strong></div>
  </div>
  ${tl(r.body)?`<div style="margin-bottom:14px"><p style="font-size:12px;color:var(--text-muted);line-height:1.9">${esc(tl(r.body))}</p></div>`:''}
  ${(r.keywords||[]).length?`<div style="display:flex;gap:5px;flex-wrap:wrap;margin-bottom:12px">${r.keywords.map(k=>`<span class="tag">${esc(k)}</span>`).join('')}</div>`:''}
  ${an?`<div style="padding:10px;background:var(--accent-teal-light);border:1px solid #B6E8DF;border-radius:8px;margin-bottom:12px">
    <div style="font-size:11px;font-weight:600;color:var(--accent-teal);margin-bottom:4px">التحليل: ${an.score>=80?t('high'):an.score>=60?t('medium'):t('low')} (${num(an.score)})</div>
    <p style="margin:0;font-size:12px;color:var(--text-muted)">${esc(tl(an.summary))}</p>
  </div>`:''}
  ${need?`<div style="font-size:11px;color:var(--text-muted);margin-bottom:10px">الاحتياج المرتبط: <strong>${esc(tl(need.title))}</strong></div>`:''}
  ${histHTML?`<div style="margin-bottom:12px"><div style="font-size:11px;font-weight:600;margin-bottom:4px">${esc(t('processingHistory'))}</div>${histHTML}</div>`:''}
  ${related.length?`<div><div style="font-size:11px;font-weight:600;margin-bottom:6px">${esc(t('relatedItems'))}</div>${related.map(x=>`<div style="padding:6px 0;border-bottom:1px solid var(--border-light);font-size:12px"><button type="button" class="text-action" data-open-item="${esc(x.id)}" style="text-align:start">${esc(titleOf(x))}</button></div>`).join('')}</div>`:''}
  <div class="form-actions" style="margin-top:14px">
    <button class="quiet-button" type="button" data-toggle-save="${esc(r.id)}">${r.saved?esc(t('unsaveItem')):esc(t('saveItem'))}</button>
    <button class="quiet-button" type="button" data-accept-item="${esc(r.id)}">${esc(t('acceptAnalyze'))}</button>
    <button class="primary-button" type="button" data-create-alert="${esc(r.id)}">${icon('bell')} ${esc(t('createAlert'))}</button>
  </div>`;
  openDialog(titleOf(r), body);
}

function openNeedDetail(needId) {
  const n = needOf(needId);
  if (!n) return;
  const domain = state.domains.find(d=>n.domainIds&&n.domainIds.includes(d.id));
  const cov = computeCoverage(needId);
  const profile = state.profiles.find(p=>p.needId===needId);
  const body = `
  <div class="detail-hero">
    <div style="margin-bottom:6px">${priorityBadge(n.priority)} ${n.synthetic?simBadge():''}</div>
    <h3>${esc(tl(n.title))}</h3>
    <p>${esc(tl(n.description))}</p>
  </div>
  <div class="detail-metrics">
    <div><small>${esc(t('needDomain'))}</small><strong>${esc(domain?tl(domain.name):'—')}</strong></div>
    <div><small>${esc(t('needResponsible'))}</small><strong>${esc(tl(n.responsible))}</strong></div>
    <div><small>${esc(t('needCoverage'))}</small><strong>${num(cov.percent)}%</strong></div>
  </div>
  ${(n.keywords||[]).length?`<div style="display:flex;gap:5px;flex-wrap:wrap;margin:10px 0">${n.keywords.map(k=>`<span class="tag">${esc(k)}</span>`).join('')}</div>`:''}
  <div class="coverage-bar-track"><div class="coverage-bar-fill ${cov.status}" style="width:${cov.percent}%"></div></div>
  <p style="font-size:11px;color:var(--text-muted);margin-top:4px">${num(cov.count)} مادة مرتبطة من أصل ${num(cov.total)}</p>
  ${profile?`
  <div style="margin-top:14px;padding:12px;background:var(--bg-surface-alt);border-radius:8px">
    <div style="font-size:11px;font-weight:600;color:var(--accent-blue);margin-bottom:8px">${esc(t('profilesTitle'))}</div>
    ${(profile.surveillanceQuestions||[]).map(q=>`<p style="font-size:12px;color:var(--text-muted);margin:0 0 6px">• ${esc(tl(q))}</p>`).join('')}
    ${(profile.keyTerms||[]).length?`<div style="display:flex;gap:4px;flex-wrap:wrap;margin-top:6px">${profile.keyTerms.map(k=>`<span class="tag">${esc(k)}</span>`).join('')}</div>`:''}
  </div>`:''}
  <div class="form-actions" style="margin-top:16px">
    <button class="primary-button" type="button" data-edit-need="${esc(n.id)}">${icon('edit')} ${esc(t('editNeed'))}</button>
  </div>`;
  openDialog(tl(n.title), body);
}

// ============================================================
// SOURCE MONITORING
// ============================================================
function monitorSource(srcId) {
  const src = sourceOf(srcId);
  if (!src) return;
  if (src.status==='paused') { showToast(t('monitorPaused'),'error'); return; }
  const domainIds = src.domainIds||[];
  const relatedNeed = state.needs.find(n=>n.domainIds&&n.domainIds.some(d=>domainIds.includes(d)));
  const domainId = domainIds[0];
  const topics = {journal:'preservation',repository:'preservation',institution:'ai',rss:'metadata',network:'ai'};
  const topic = topics[src.type]||'preservation';
  const templates = [
    {title:{ar:`مستجد حول ${tl(src.name)}`,fr:`Actualité de ${tl(src.name)}`,en:`Update from ${tl(src.name)}`},
     summary:{ar:`مادة جديدة رُصدت من ${tl(src.name)} تتعلق بمجال ${domainId||'المعلومات'}.`,fr:'Élément simulé détecté.',en:'Simulated item detected.'}},
    {title:{ar:`تحديث معياري من ${tl(src.name)}`,fr:`Mise à jour normative`,en:`Standard Update`},
     summary:{ar:`رُصد تحديث في مجال ${domainId} من المصدر ${tl(src.name)}.`,fr:'Mise à jour simulée.',en:'Simulated update.'}},
    {title:{ar:`إعلان جديد: ${tl(src.name)}`,fr:`Nouvelle annonce`,en:`New Announcement`},
     summary:{ar:`إعلان جديد رُصد من المصدر ${tl(src.name)}.`,fr:'Annonce simulée.',en:'Simulated announcement.'}}
  ];
  const toAdd = Math.floor(Math.random()*2)+1;
  let added=0, dups=0;
  const existUrls = new Set(state.items.map(r=>normalizeUrl(r.syntheticUrl||'')));
  for (let i=0;i<toAdd;i++){
    const tmpl = templates[i%templates.length];
    const synUrl = `${normalizeUrl(src.url)}/item/${uid()}`;
    if (existUrls.has(normalizeUrl(synUrl))) { dups++; continue; }
    existUrls.add(normalizeUrl(synUrl));
    const newItem = {
      id:`item-${uid()}`, sourceId:srcId,
      needId:relatedNeed?.id||state.needs[0]?.id||'need-1',
      domainId, topic,
      title:tmpl.title, summary:tmpl.summary,
      body:{ar:'مادة محاكاة أُنشئت عبر محاكاة الرصد التجريبي.',fr:'Élément simulé.',en:'Simulated item.'},
      keywords:['محاكاة','رصد تجريبي'],
      priority:Math.floor(Math.random()*30)+55,
      status:'new', saved:false, reviewNote:null,
      signalType:'policy', syntheticUrl:synUrl,
      history:[{key:'recordCaptured',createdAt:nowISO2()}],
      createdAt:nowISO2(), synthetic:true
    };
    state.items.unshift(newItem);
    added++;
  }
  src.lastCheck = nowISO2();
  save();
  render();
  showToast(t('monitorDone').replace('{added}',added).replace('{dup}',dups));
}

// ============================================================
// ALERT ACTIONS
// ============================================================
function createAlertFromItem(itemId) {
  const r = recordOf(itemId);
  if (!r) return;
  const existing = state.alerts.find(a=>a.itemId===itemId&&a.status!=='resolved');
  if (existing) { showToast('يوجد تنبيه نشط لهذه المادة بالفعل.','error'); return; }
  const an = state.analyses[itemId];
  const title = an?{ar:`إشارة استراتيجية: ${titleOf(r).substring(0,40)}`,fr:`Signal: ${titleOf(r).substring(0,40)}`,en:`Signal: ${titleOf(r).substring(0,40)}`}:
    {ar:titleOf(r),fr:titleOf(r),en:titleOf(r)};
  const reason = an?an.reason:{ar:'مادة ذات أهمية مرتفعة.',fr:'Élément important.',en:'High importance item.'};
  const newAlert = {
    id:`alert-${uid()}`, itemId,
    title, reason, type:r.signalType||'policy',
    priority:an&&an.score>=80?'high':'medium',
    impact:{ar:'يحتاج إلى تقييم من المختصين.',fr:'Nécessite évaluation.',en:'Requires specialist evaluation.'},
    action:{ar:'مراجعة المادة واتخاذ إجراء مناسب.',fr:'Réviser et agir.',en:'Review and take appropriate action.'},
    status:'new',
    history:[{status:'new',createdAt:nowISO2()}],
    createdAt:nowISO2(), synthetic:true
  };
  state.alerts.unshift(newAlert);
  save(); render();
  showToast(t('alertCreated'));
}

function updateAlertStatus(alertId, newStatus) {
  const a = state.alerts.find(x=>x.id===alertId);
  if (!a) return;
  a.status = newStatus;
  a.history = [...(a.history||[]),{status:newStatus,createdAt:nowISO2()}];
  save(); render();
  showToast(t('statusUpdated'));
}

// ============================================================
// DEMO SCENARIO
// ============================================================
async function startDemo() {
  if (state.demo?.running) { showToast(t('demoAlready'),'error'); return; }
  const demoTopic = 'preservation';
  state.demo = { running:true, completed:0, topic:demoTopic, lastLog:'', runId:Date.now(), itemId:null, reportId:null };
  save(); render();

  const sleep = ms => new Promise(res => setTimeout(res, ms));
  const logStep = (msg) => { if(state.demo) { state.demo.lastLog=msg; save(); const prog=$('#pageRoot .progress-track span'); if(prog) prog.style.width=`${Math.round(state.demo.completed/7*100)}%`; } };

  try {
    // Stage 1
    logStep(`ضُبط مجال الرصد على: الحفظ الرقمي`);
    await sleep(1500); if (!state.demo?.running) return;
    state.demo.completed=1; save();

    // Stage 2
    const demoSrc = state.sources.find(s=>s.status==='active')||state.sources[0];
    if(demoSrc) { demoSrc.lastCheck = nowISO2(); }
    logStep(`شُغّل مسار رصد تجريبي على مصدر: ${nameOf(demoSrc)}`);
    await sleep(1500); if (!state.demo?.running) return;
    state.demo.completed=2; save();

    // Stage 3
    const demoItemId = `demo-${uid()}`;
    state.demo.itemId = demoItemId;
    state.items.unshift({
      id:demoItemId, sourceId:demoSrc?.id||'src-2', needId:'need-1', domainId:'dom-1', topic:'preservation',
      title:{ar:'إشارة استراتيجية: مستجد في الحفظ الرقمي',fr:'Signal stratégique: actualité préservation',en:'Strategic Signal: Digital Preservation Update'},
      summary:{ar:'مادة تجريبية أُنشئت خلال سيناريو العرض التجريبي لمنظومة اليقظة المعلوماتية.',fr:'Élément créé pendant la démo.',en:'Item created during the demo scenario.'},
      body:{ar:'هذه مادة محاكاة أُنشئت تلقائياً لإظهار دورة اليقظة المعلوماتية الكاملة.',fr:'Élément simulé automatiquement.',en:'Auto-generated simulated item demonstrating the full intelligence cycle.'},
      keywords:['عرض تجريبي','يقظة','حفظ رقمي'],
      priority:88, status:'new', saved:false, reviewNote:null, signalType:'policy',
      syntheticUrl:`https://demo.mirsad.example/${demoItemId}`,
      history:[{key:'recordCaptured',createdAt:nowISO2()}],
      createdAt:nowISO2(), synthetic:true, demoItem:true
    });
    logStep('وصلت مادة تجريبية جديدة وربطت بالمصدر والاحتياج.');
    await sleep(1500); if (!state.demo?.running) return;
    state.demo.completed=3; save();

    // Stage 4
    const demoItem = recordOf(demoItemId);
    if(demoItem) {
      const an = createAnalysis(demoItem);
      an.score = 90;
      state.analyses[demoItemId] = an;
      demoItem.status = 'analyzing';
      (demoItem.history=demoItem.history||[]).push({key:'statusUpdated',value:'analyzing',createdAt:nowISO2()});
    }
    logStep('اكتمل قالب التحليل التجريبي — الأهمية: مرتفعة (90).');
    await sleep(1500); if (!state.demo?.running) return;
    state.demo.completed=4; save();

    // Stage 5
    logStep('رُفعت المادة إلى إشارة استراتيجية عالية الأهمية.');
    await sleep(1500); if (!state.demo?.running) return;
    state.demo.completed=5; save();

    // Stage 6
    const demoAlertId = `alert-demo-${uid()}`;
    state.alerts.unshift({
      id:demoAlertId, itemId:demoItemId,
      title:{ar:'تنبيه مبكر: إشارة استراتيجية — الحفظ الرقمي',fr:'Alerte précoce: signal stratégique',en:'Early Warning: Strategic Signal - Digital Preservation'},
      reason:{ar:'المادة التجريبية تكشف عن مستجد استراتيجي في مجال الحفظ الرقمي.',fr:'L\'élément révèle un développement stratégique.',en:'The demo item reveals a strategic development in digital preservation.'},
      type:'policy', priority:'high',
      impact:{ar:'تأثير محتمل على سياسات الحفظ المؤسسية.',fr:'Impact potentiel sur les politiques.',en:'Potential impact on institutional preservation policies.'},
      action:{ar:'مراجعة عاجلة من فريق الحفظ الرقمي.',fr:'Révision urgente requise.',en:'Urgent review by digital preservation team.'},
      status:'new',
      history:[{status:'new',createdAt:nowISO2()}],
      createdAt:nowISO2(), synthetic:true, demoAlert:true
    });
    logStep('أُنشئ تنبيه مبكر مرتبط بالمادة التجريبية.');
    await sleep(1500); if (!state.demo?.running) return;
    state.demo.completed=6; save();

    // Stage 7
    const demoRep = makeReport('تقرير العرض التجريبي — اليقظة المعلوماتية','preservation','7');
    demoRep.synthetic = true;
    state.demo.reportId = demoRep.id;
    state.reports.unshift(demoRep);
    state.currentReport = demoRep.id;
    logStep('أُنشئت معاينة تقرير وملخص توصيات من البيانات الحالية.');
    await sleep(1500);
    state.demo.completed=7;
    state.demo.running=false;
    save(); render();
    showToast(t('demoComplete'));
  } catch(e) {
    if(state.demo) state.demo.running=false;
    save(); render();
  }
}

// ============================================================
// EVENTS — معالجة الأحداث
// ============================================================
let _mobileOpen = false;

function attachPageEvents() {
  renderRecordRegion();

  // Page-level interactions
  $('#pageRoot')?.addEventListener('click', e => {
    const btn = e.target.closest('[data-nav],[data-open-item],[data-open-need],[data-edit-need],[data-toggle-save],[data-monitor],[data-change-status],[data-set-status],[data-accept-item],[data-archive-item],[data-ignore-item],[data-save-note],[data-create-alert],[data-alert-status],[data-open-report],[data-action],[data-select],[data-bulk-status],[data-filter],[data-topic-go],[data-dsm-click]');
    if (!btn) return;
    if (btn.dataset.openItem) { openItemDetail(btn.dataset.openItem); return; }
    if (btn.dataset.openNeed) { openNeedDetail(btn.dataset.openNeed); return; }
    if (btn.dataset.editNeed) { openNeedForm(btn.dataset.editNeed); return; }
    if (btn.dataset.toggleSave) {
      const r=recordOf(btn.dataset.toggleSave); if(r){r.saved=!r.saved; save(); render();}
      return;
    }
    if (btn.dataset.monitor) { monitorSource(btn.dataset.monitor); return; }
    if (btn.dataset.setStatus) {
      const src=sourceOf(btn.dataset.setStatus); if(src){src.status=btn.dataset.status; save(); render();}
      return;
    }
    if (btn.dataset.acceptItem) {
      const r=recordOf(btn.dataset.acceptItem); if(r){r.status='analyzing'; r.history=[...(r.history||[]),{key:'accepted',createdAt:nowISO2()}]; state.selectedRecord=r.id; save(); setPage('analysis');} return;
    }
    if (btn.dataset.archiveItem) {
      const r=recordOf(btn.dataset.archiveItem); if(r){r.status='reviewed'; r.history=[...(r.history||[]),{key:'archived',createdAt:nowISO2()}]; save(); render();} return;
    }
    if (btn.dataset.ignoreItem) {
      const r=recordOf(btn.dataset.ignoreItem); if(r){r.status='reviewed'; r.history=[...(r.history||[]),{key:'ignored',createdAt:nowISO2()}]; save(); render();} return;
    }
    if (btn.dataset.saveNote) {
      const ta=document.querySelector(`[data-note-item="${btn.dataset.saveNote}"]`);
      const r=recordOf(btn.dataset.saveNote); if(r&&ta){r.reviewNote=ta.value; save(); showToast(t('saved'));} return;
    }
    if (btn.dataset.createAlert) { createAlertFromItem(btn.dataset.createAlert); return; }
    if (btn.dataset.alertStatus) { updateAlertStatus(btn.dataset.alertStatus,btn.dataset.status); return; }
    if (btn.dataset.openReport) { state.currentReport=btn.dataset.openReport; save(); render(); return; }
    if (btn.dataset.topicGo) { state.filters.topic=btn.dataset.topicGo; setPage('records'); return; }
    if (btn.dataset.select) {
      const id=btn.dataset.select; const idx=state.selectedIds.indexOf(id);
      if(idx>=0) state.selectedIds.splice(idx,1); else state.selectedIds.push(id);
      save(); renderRecordRegion(); return;
    }
    if (btn.dataset.bulkStatus) {
      state.selectedIds.forEach(id=>{const r=recordOf(id);if(r){r.status=btn.dataset.bulkStatus;r.history=[...(r.history||[]),{key:'bulkUpdate',value:btn.dataset.bulkStatus,createdAt:nowISO2()}];}});
      state.selectedIds=[]; save(); render(); return;
    }
    if (btn.dataset.action==='run-analysis') {
      const sel=$('#analysisSelect')?.value; if(sel){state.selectedRecord=sel; const an=createAnalysis(recordOf(sel)); state.analyses[sel]=an; save(); render();} return;
    }
    if (btn.dataset.action==='create-report') {
      const title=$('#repTitle')?.value||t('demoReport');
      const topic=$('#repTopic')?.value||'all';
      const range=$('#repRange')?.value||'all';
      const rep=makeReport(title,topic,range); state.reports.unshift(rep); state.currentReport=rep.id; save(); render();
      showToast(t('reportSaved')); return;
    }
    if (btn.dataset.action==='reset-filters') { state.filters={q:'',topic:'all',source:'all',status:'all',range:'all',sort:'newest',saved:false,needId:'all',domainId:'all',sourceType:'all',sourceStatus:'all',sourceDomain:'all',alertStatus:'all',alertType:'all',distGroup:'all'}; save(); render(); return; }
    if (btn.dataset.action==='reset-needs-filters') { state.filters.needsSearch=''; state.filters.needsPriority='all'; state.filters.needsDomain='all'; save(); render(); return; }
    if (btn.dataset.action==='export-csv') { exportCsv(); return; }
    if (btn.dataset.action==='export-kpis') { exportKpis(); return; }
    if (btn.dataset.action==='start-demo') { startDemo(); return; }
    if (btn.dataset.action==='stop-demo') { if(state.demo) state.demo.running=false; state.demo=null; save(); render(); return; }
    if (btn.dataset.action==='reset-data') { resetData(); return; }
    if (btn.dataset.action==='export-data') { exportJson(); return; }
    if (btn.dataset.action==='view-item') { openItemDetail(btn.dataset.id); return; }
    if (btn.dataset.action==='mark-alert-read') {
      const al = state.alerts.find(a => a.id === btn.dataset.id);
      if (al) { al.status = 'investigating'; save(); render(); }
      return;
    }
    if (btn.dataset.action==='filter-domain') {
      state.filters.domainId = btn.dataset.id;
      setPage('records');
      return;
    }
  });

  // Filter inputs
  $('#pageRoot')?.addEventListener('change', e=>{
    const el=e.target;
    if (el.dataset.filter) { state.filters[el.dataset.filter]=el.value; save(); render(); }
  });
  $('#pageRoot')?.addEventListener('input', e=>{
    const el=e.target;
    if (el.dataset.filter) { state.filters[el.dataset.filter]=el.value; save(); render(); }
  });
}

// App-level events
document.addEventListener('click', e=>{
  const btn = e.target.closest('[data-nav],[data-action],[data-toggle],[data-open-item]');
  if (!btn) { closeDropdowns(); return; }
  if (btn.dataset.nav) { setPage(btn.dataset.nav); return; }
  if (btn.dataset.action==='close-modal') { closeDialog(); return; }
  if (btn.dataset.action==='toggle-sidebar') {
    if (window.innerWidth <= 660) { state.mobileOpen=!state.mobileOpen; }
    else { state.collapsed=!state.collapsed; }
    save(); render(); return;
  }
  if (btn.dataset.action==='close-mobile') { state.mobileOpen=false; save(); render(); return; }
  if (btn.dataset.action==='toggle-notif') { const m=$('#notifMenu'); if(m) m.hidden=!m.hidden; return; }
  if (btn.dataset.action==='toggle-profile') { const m=$('#profileMenuHeader'); if(m) m.hidden=!m.hidden; return; }
  if (btn.dataset.action==='start-demo') { startDemo(); return; }
  if (btn.dataset.action==='mark-all-read') { state.alerts.forEach(a=>{if(a.status==='new')a.status='investigating';}); save(); render(); return; }
  if (btn.dataset.toggle) { toggleSection(btn.dataset.toggle); return; }
  if (btn.dataset.openItem) { openItemDetail(btn.dataset.openItem); return; }
  if (btn.dataset.openNeed) { openNeedDetail(btn.dataset.openNeed); return; }
  if (btn.dataset.action==='reset-data') { resetData(); return; }
});

document.addEventListener('keydown', e=>{
  if (e.key==='Escape') { closeDialog(); closeDropdowns(); }
});

$('#modalBackdrop')?.addEventListener('click', e=>{ if(e.target===$('#modalBackdrop')) closeDialog(); });

// Global search
document.addEventListener('input', e=>{
  if (e.target.id==='globalSearchInput') {
    state.globalSearch = e.target.value;
    state.filters.q = state.globalSearch;
    if (state.page!=='records') setPage('records');
    else { renderRecordRegion(); }
  }
});

// Language switch
document.addEventListener('change', e=>{
  if (e.target.id==='langSelect') { state.language=e.target.value; save(); render(); }
});

function closeDropdowns() {
  const nm=$('#notifMenu'); if(nm) nm.hidden=true;
  const pm=$('#profileMenu'); if(pm) pm.hidden=true;
  const pmh=$('#profileMenuHeader'); if(pmh) pmh.hidden=true;
}

function toggleSection(sectionId) {
  // Accordion behavior: only one section open at a time
  // If clicking the currently open section, collapse it
  // Otherwise, collapse all others and open the clicked one
  const wasOpen = !state.collapsedSections.includes(sectionId);
  if (wasOpen) {
    // Collapse this section
    state.collapsedSections.push(sectionId);
  } else {
    // Collapse all sections except this one
    state.collapsedSections = NAV_STRUCTURE
      .map(s => s.id)
      .filter(id => id !== sectionId);
  }
  save(); renderShell(); renderPage();
}

// ============================================================
// EXPORT FUNCTIONS
// ============================================================
function exportJson() {
  const blob=new Blob([JSON.stringify(state,null,2)],{type:'application/json'});
  const a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download='mirsad-data.json'; a.click();
  showToast(t('jsonReady'));
}

function exportCsv() {
  const records=getFilteredRecords();
  const hdr='ID,العنوان,المصدر,الموضوع,الحالة,الأولوية,التاريخ';
  const rows=records.map(r=>[r.id,`"${titleOf(r).replace(/"/g,'""')}"`,nameOf(sourceOf(r.sourceId)),r.topic,r.status,r.priority,r.createdAt].join(','));
  const csv=[hdr,...rows].join('\n');
  const blob=new Blob(['\ufeff'+csv],{type:'text/csv;charset=utf-8'});
  const a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download='mirsad-items.csv'; a.click();
  showToast(t('csvReady'));
}

function exportKpis() {
  const kpis=computeKPIs();
  const data={...kpis, exportedAt:nowISO2(), itemCount:state.items.length};
  const blob=new Blob([JSON.stringify(data,null,2)],{type:'application/json'});
  const a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download='mirsad-kpis.json'; a.click();
  showToast('تم تصدير المؤشرات.');
}

// ============================================================
// FORMS — نماذج الإضافة والتعديل
// ============================================================

function openNeedForm(needId) {
  const n = needId ? needOf(needId) : null;
  const domainOpts = state.domains.map(d=>`<option value="${esc(d.id)}"${n&&n.domainIds&&n.domainIds.includes(d.id)?' selected':''}>${esc(tl(d.name))}</option>`).join('');
  
  const body = `
  <div class="form-grid">
    <!-- Title (multilingual - required) -->
    <div class="field full">
      <label>${esc(t('needTitle'))} (عربي) *</label>
      <input type="text" id="nf-title-ar" value="${esc(n&&n.title&&n.title.ar?n.title.ar:'')}" placeholder="عنوان الاحتياج بالعربية…">
    </div>
    <div class="field">
      <label>${esc(t('needTitle'))} (Français)</label>
      <input type="text" id="nf-title-fr" value="${esc(n&&n.title&&n.title.fr?n.title.fr:'')}" placeholder="Titre en français…">
    </div>
    <div class="field">
      <label>${esc(t('needTitle'))} (English)</label>
      <input type="text" id="nf-title-en" value="${esc(n&&n.title&&n.title.en?n.title.en:'')}" placeholder="Title in English…">
    </div>
    
    <!-- Description (multilingual - optional) -->
    <div class="field full">
      <label>${esc(t('needDesc'))} (عربي)</label>
      <textarea id="nf-desc-ar" rows="3">${esc(n&&n.description&&n.description.ar?n.description.ar:'')}</textarea>
    </div>
    <div class="field">
      <label>${esc(t('needDesc'))} (Français)</label>
      <textarea id="nf-desc-fr" rows="3">${esc(n&&n.description&&n.description.fr?n.description.fr:'')}</textarea>
    </div>
    <div class="field">
      <label>${esc(t('needDesc'))} (English)</label>
      <textarea id="nf-desc-en" rows="3">${esc(n&&n.description&&n.description.en?n.description.en:'')}</textarea>
    </div>
    
    <!-- Priority (required) -->
    <div class="field">
      <label>${esc(t('needPriority'))} *</label>
      <select id="nf-priority">
        <option value="">— اختر —</option>
        <option value="عالية"${n&&n.priority==='عالية'?' selected':''}>عالية</option>
        <option value="متوسطة"${n&&n.priority==='متوسطة'?' selected':''}>متوسطة</option>
        <option value="منخفضة"${n&&n.priority==='منخفضة'?' selected':''}>منخفضة</option>
      </select>
    </div>
    
    <!-- Domain (required - support multiple) -->
    <div class="field">
      <label>${esc(t('needDomain'))} *</label>
      <select id="nf-domain">
        <option value="">— اختر —</option>
        ${domainOpts}
      </select>
    </div>
    
    <!-- Responsible (multilingual - optional) -->
    <div class="field full">
      <label>${esc(t('needResponsible'))} (عربي)</label>
      <input type="text" id="nf-responsible-ar" value="${esc(n&&n.responsible&&n.responsible.ar?n.responsible.ar:'')}" placeholder="وحدة أو قسم…">
    </div>
    <div class="field">
      <label>${esc(t('needResponsible'))} (Français)</label>
      <input type="text" id="nf-responsible-fr" value="${esc(n&&n.responsible&&n.responsible.fr?n.responsible.fr:'')}" placeholder="Unité ou département…">
    </div>
    <div class="field">
      <label>${esc(t('needResponsible'))} (English)</label>
      <input type="text" id="nf-responsible-en" value="${esc(n&&n.responsible&&n.responsible.en?n.responsible.en:'')}" placeholder="Unit or department…">
    </div>
    
    <!-- Keywords (optional) -->
    <div class="field">
      <label>${esc(t('needKeywords'))}</label>
      <input type="text" id="nf-keywords" value="${esc(n?(n.keywords||[]).join(', '):'')}" placeholder="كلمة، كلمة…">
    </div>
    
    <!-- Start Date (optional) -->
    <div class="field">
      <label>${esc(t('needStartDate'))}</label>
      <input type="date" id="nf-date" value="${esc(n?n.startDate:'')}">
    </div>
  </div>
  
  <div id="nf-error" style="color:var(--priority-high);font-size:12px;font-weight:600;margin-top:8px;padding:8px;background:#FEE;border-radius:4px;display:none"></div>
  
  <div class="form-actions" style="margin-top:16px">
    <button class="primary-button" type="button" id="nf-save">${esc(t('save'))}</button>
    <button class="quiet-button" type="button" data-action="close-modal">${esc(t('cancel'))}</button>
  </div>`;
  
  openDialog(n ? tl(n.title) : t('addNeed'), body);
  
  $('#nf-save')?.addEventListener('click', () => {
    const errorEl = $('#nf-error');
    errorEl.style.display = 'none';
    errorEl.textContent = '';
    
    // Validate required fields
    const titleAr = $('#nf-title-ar')?.value?.trim();
    const priority = $('#nf-priority')?.value;
    const domainId = $('#nf-domain')?.value;
    
    // Check required fields
    if (!titleAr) {
      errorEl.textContent = 'الحقل «عنوان الاحتياج (عربي)» مطلوب.';
      errorEl.style.display = 'block';
      $('#nf-title-ar')?.focus();
      return; // STOP - do not save
    }
    
    if (!priority) {
      errorEl.textContent = 'الحقل «درجة الأولوية» مطلوب.';
      errorEl.style.display = 'block';
      $('#nf-priority')?.focus();
      return; // STOP - do not save
    }
    
    if (!domainId) {
      errorEl.textContent = 'الحقل «مجال اليقظة» مطلوب. اختر مجالاً واحداً على الأقل.';
      errorEl.style.display = 'block';
      $('#nf-domain')?.focus();
      return; // STOP - do not save
    }
    
    // Collect all field values
    const titleFr = $('#nf-title-fr')?.value?.trim() || '';
    const titleEn = $('#nf-title-en')?.value?.trim() || '';
    
    const descAr = $('#nf-desc-ar')?.value?.trim() || '';
    const descFr = $('#nf-desc-fr')?.value?.trim() || '';
    const descEn = $('#nf-desc-en')?.value?.trim() || '';
    
    const respAr = $('#nf-responsible-ar')?.value?.trim() || '';
    const respFr = $('#nf-responsible-fr')?.value?.trim() || '';
    const respEn = $('#nf-responsible-en')?.value?.trim() || '';
    
    const keywords = $('#nf-keywords')?.value?.split(',').map(k=>k.trim()).filter(Boolean) || [];
    const startDate = $('#nf-date')?.value || '';
    
    // Update or create
    if (n) {
      // Edit mode: update existing need
      n.title = { ar: titleAr, fr: titleFr, en: titleEn };
      n.description = { ar: descAr, fr: descFr, en: descEn };
      n.priority = priority;
      n.domainIds = [domainId];
      n.responsible = { ar: respAr, fr: respFr, en: respEn };
      n.keywords = keywords;
      n.startDate = startDate;
    } else {
      // Create mode: add new need
      const newNeed = {
        id: `need-${Date.now()}`,
        domainIds: [domainId],
        title: { ar: titleAr, fr: titleFr, en: titleEn },
        description: { ar: descAr, fr: descFr, en: descEn },
        priority: priority,
        responsible: { ar: respAr, fr: respFr, en: respEn },
        keywords: keywords,
        startDate: startDate,
        coverageStatus: 'none',
        createdAt: nowISO2(),
        synthetic: false
      };
      state.needs.push(newNeed);
    }
    
    // Save to localStorage and refresh UI
    save();
    closeDialog();
    render();
    showToast(t('saved'));
  });
}

function openSourceForm(srcId) {
  const s = srcId ? sourceOf(srcId) : null;
  const domainOpts = state.domains.map(d=>`<option value="${esc(d.id)}"${s&&s.domainIds&&s.domainIds.includes(d.id)?' selected':''}>${esc(tl(d.name))}</option>`).join('');
  const body = `
  <div class="form-grid">
    <div class="field full"><label>${esc(t('sourceName'))} *</label><input type="text" id="sf-name" value="${esc(s?tl(s.name):'')}" placeholder="اسم المصدر…"></div>
    <div class="field full"><label>${esc(t('sourceUrl'))} *</label><input type="url" id="sf-url" value="${esc(s?s.url:'')}" placeholder="https://…" dir="ltr"></div>
    <div class="field"><label>${esc(t('sourceType'))}</label>
      <select id="sf-type">
        <option value="journal"${s&&s.type==='journal'?' selected':''}>دورية</option>
        <option value="repository"${s&&s.type==='repository'?' selected':''}>مستودع</option>
        <option value="institution"${s&&s.type==='institution'?' selected':''}>مؤسسة</option>
        <option value="network"${s&&s.type==='network'?' selected':''}>شبكة مهنية</option>
        <option value="rss"${s&&s.type==='rss'?' selected':''}>خلاصة RSS</option>
      </select>
    </div>
    <div class="field"><label>${esc(t('sourceDomain'))}</label><select id="sf-domain">${domainOpts}</select></div>
    <div class="field full"><label>${esc(t('sourceDesc'))}</label><textarea id="sf-desc">${esc(s?tl(s.description):'')}</textarea></div>
  </div>
  <p style="font-size:11px;color:var(--text-muted);margin-top:8px">تُسجَّل البطاقة محلياً — لا يبدأ اتصال خارجي.</p>
  <div id="sf-error" style="color:var(--priority-high);font-size:11px"></div>
  <div class="form-actions">
    <button class="primary-button" type="button" id="sf-save">${esc(t('save'))}</button>
    <button class="quiet-button" type="button" data-action="close-modal">${esc(t('cancel'))}</button>
  </div>`;
  openDialog(s ? tl(s.name) : t('addSource'), body);
  $('#sf-save')?.addEventListener('click', () => {
    const name = $('#sf-name')?.value?.trim();
    const url = $('#sf-url')?.value?.trim();
    if (!name) { $('#sf-error').textContent = 'الاسم مطلوب.'; return; }
    if (!url || !/^https?:\/\//i.test(url)) { $('#sf-error').textContent = t('invalidUrl'); return; }
    if (!s) {
      const norm = normalizeUrl(url);
      if (state.sources.some(x=>normalizeUrl(x.url)===norm)) { $('#sf-error').textContent = t('sourceDuplicate'); return; }
      state.sources.push({ id:`src-${uid()}`,
        name:{ar:name,fr:name,en:name}, url,
        type:$('#sf-type')?.value||'institution',
        description:{ar:$('#sf-desc')?.value||'',fr:'',en:''},
        domainIds:[$('#sf-domain')?.value].filter(Boolean),
        status:'active', monitoringFrequency:'weekly',
        lastCheck:null, createdAt:nowISO2(), synthetic:false });
    } else {
      s.name={ar:name,fr:name,en:name}; s.url=url;
      s.type=$('#sf-type')?.value||s.type;
      s.description={ar:$('#sf-desc')?.value||'',fr:'',en:''};
      s.domainIds=[$('#sf-domain')?.value].filter(Boolean);
    }
    save(); closeDialog(); render(); showToast(t('sourceAdded'));
  });
}

function openAlertForm(itemId) {
  const r = itemId ? recordOf(itemId) : null;
  const an = itemId ? state.analyses[itemId] : null;
  const preTitle = an ? tl(an.summary).substring(0,60) : (r ? titleOf(r).substring(0,60) : '');
  const preReason = an ? tl(an.reason) : '';
  const itemOpts = state.items.map(x=>`<option value="${esc(x.id)}"${x.id===itemId?' selected':''}>${esc(titleOf(x).substring(0,50))}</option>`).join('');
  const body = `
  <div class="form-grid">
    <div class="field full"><label>عنوان التنبيه *</label><input type="text" id="af-title" value="${esc(preTitle)}" placeholder="عنوان التنبيه…"></div>
    <div class="field full"><label>${esc(t('alertReason'))}</label><textarea id="af-reason">${esc(preReason)}</textarea></div>
    <div class="field"><label>${esc(t('eventType'))}</label>
      <select id="af-type">
        <option value="policy">سياسة أو معيار</option>
        <option value="technology">تقنية</option>
        <option value="continuity">استمرارية</option>
        <option value="access">إتاحة</option>
      </select>
    </div>
    <div class="field"><label>الأولوية</label>
      <select id="af-priority">
        <option value="high">مرتفعة</option>
        <option value="medium">متوسطة</option>
        <option value="low">منخفضة</option>
      </select>
    </div>
    <div class="field full"><label>${esc(t('impact'))}</label><input type="text" id="af-impact" placeholder="الأثر المحتمل…"></div>
    <div class="field full"><label>${esc(t('followup'))}</label><input type="text" id="af-action" placeholder="الإجراء المقترح…"></div>
    <div class="field full"><label>المادة المرتبطة</label><select id="af-item"><option value="">— اختياري —</option>${itemOpts}</select></div>
  </div>
  <div class="form-actions">
    <button class="primary-button" type="button" id="af-save">${esc(t('save'))}</button>
    <button class="quiet-button" type="button" data-action="close-modal">${esc(t('cancel'))}</button>
  </div>`;
  openDialog(t('createAlert'), body);
  $('#af-save')?.addEventListener('click', () => {
    const title = $('#af-title')?.value?.trim();
    if (!title) return;
    state.alerts.unshift({
      id:`alert-${uid()}`,
      itemId:$('#af-item')?.value||itemId||null,
      title:{ar:title,fr:title,en:title},
      reason:{ar:$('#af-reason')?.value||'',fr:'',en:''},
      type:$('#af-type')?.value||'policy',
      priority:$('#af-priority')?.value||'medium',
      impact:{ar:$('#af-impact')?.value||'',fr:'',en:''},
      action:{ar:$('#af-action')?.value||'',fr:'',en:''},
      status:'new',
      history:[{status:'new',createdAt:nowISO2()}],
      createdAt:nowISO2(), synthetic:false
    });
    save(); closeDialog(); render(); showToast(t('alertCreated'));
  });
}

function openDistributionForm() {
  const itemOpts = state.items.map(r=>`<option value="${esc(r.id)}">${esc(titleOf(r).substring(0,50))}</option>`).join('');
  const repOpts = state.reports.map(r=>`<option value="${esc(r.id)}">${esc(tl(r.title).substring(0,50))}</option>`).join('');
  const body = `
  <div class="form-grid">
    <div class="field full"><label>${esc(t('distTitle'))} *</label><input type="text" id="df-title" placeholder="${esc(t('distTitle'))}…"></div>
    <div class="field"><label>${esc(t('distGroup'))}</label><input type="text" id="df-group" placeholder="فريق التوثيق…"></div>
    <div class="field"><label>${esc(t('distPriority'))}</label>
      <select id="df-priority"><option value="عالية">عالية</option><option value="متوسطة" selected>متوسطة</option><option value="منخفضة">منخفضة</option></select>
    </div>
    <div class="field full"><label>${esc(t('distSummary'))}</label><textarea id="df-summary" placeholder="ملخص المحتوى…"></textarea></div>
    <div class="field"><label>${esc(t('distItems'))}</label><select id="df-items" multiple style="min-height:80px">${itemOpts}</select></div>
    <div class="field"><label>${esc(t('distReports'))}</label><select id="df-reports" multiple style="min-height:80px">${repOpts}</select></div>
    <div class="field"><label>${esc(t('distDate'))}</label><input type="date" id="df-date" value="${new Date().toISOString().slice(0,10)}"></div>
  </div>
  <p style="font-size:10px;color:var(--text-muted);margin-top:6px">${esc(t('notSent'))}</p>
  <div id="df-warn" style="color:var(--priority-medium);font-size:11px"></div>
  <div class="form-actions">
    <button class="primary-button" type="button" id="df-save">${esc(t('save'))}</button>
    <button class="quiet-button" type="button" data-action="close-modal">${esc(t('cancel'))}</button>
  </div>`;
  openDialog(t('addDistribution'), body);
  $('#df-save')?.addEventListener('click', () => {
    const title = $('#df-title')?.value?.trim();
    if (!title) return;
    const selItems = Array.from($('#df-items')?.selectedOptions||[]).map(o=>o.value);
    const selReps = Array.from($('#df-reports')?.selectedOptions||[]).map(o=>o.value);
    if (!selItems.length && !selReps.length) {
      $('#df-warn').textContent = 'تحذير: لم تُرتبط مواد أو تقارير — سيُحفظ مع هذه الملاحظة.';
    }
    state.distributions = state.distributions || [];
    state.distributions.unshift({
      id:`dist-${uid()}`,
      title:{ar:title,fr:title,en:title},
      recipientGroup:{ar:$('#df-group')?.value||'',fr:'',en:''},
      contentSummary:{ar:$('#df-summary')?.value||'',fr:'',en:''},
      priority:$('#df-priority')?.value||'متوسطة',
      itemIds:selItems, reportIds:selReps,
      distributionDate:$('#df-date')?.value||new Date().toISOString().slice(0,10),
      createdAt:nowISO2(), synthetic:false
    });
    save(); closeDialog(); render(); showToast(t('saved'));
  });
}

function openDomainForm(domainId) {
  const existing = domainId ? state.domains.find(d=>d.id===domainId) : null;
  const isEdit = !!existing;
  
  const body = `
  <div class="form-grid">
    <div class="field full">
      <label>${esc(t('domainName'))} (${esc(t('arabic'))}) *</label>
      <input type="text" id="dmf-name-ar" placeholder="${esc(t('domainNamePlaceholder'))}…" value="${esc(existing?tl(existing.name,'ar'):'')}">
    </div>
    <div class="field">
      <label>${esc(t('domainName'))} (${esc(t('french'))})</label>
      <input type="text" id="dmf-name-fr" placeholder="Nom du domaine…" value="${esc(existing&&existing.name.fr?existing.name.fr:'')}">
    </div>
    <div class="field">
      <label>${esc(t('domainName'))} (${esc(t('english'))})</label>
      <input type="text" id="dmf-name-en" placeholder="Domain name…" value="${esc(existing&&existing.name.en?existing.name.en:'')}">
    </div>
    <div class="field full">
      <label>${esc(t('domainDesc'))} (${esc(t('arabic'))})</label>
      <textarea id="dmf-desc-ar" placeholder="${esc(t('domainDescPlaceholder'))}…">${esc(existing?tl(existing.description,'ar'):'')}</textarea>
    </div>
    <div class="field full">
      <label>${esc(t('domainDesc'))} (${esc(t('french'))})</label>
      <textarea id="dmf-desc-fr" placeholder="Description du domaine…">${esc(existing&&existing.description.fr?existing.description.fr:'')}</textarea>
    </div>
    <div class="field full">
      <label>${esc(t('domainDesc'))} (${esc(t('english'))})</label>
      <textarea id="dmf-desc-en" placeholder="Domain description…">${esc(existing&&existing.description.en?existing.description.en:'')}</textarea>
    </div>
    <div class="field">
      <label>${esc(t('domainColor'))}</label>
      <div style="display:flex;align-items:center;gap:10px">
        <input type="color" id="dmf-color" value="${existing?existing.color:'#2A7F6F'}" style="width:60px;height:36px;border:1px solid var(--border);border-radius:6px;cursor:pointer">
        <span id="dmf-color-preview" style="font-size:12px;color:var(--text-muted)">${existing?existing.color:'#2A7F6F'}</span>
      </div>
    </div>
  </div>
  <div class="form-actions">
    <button class="primary-button" type="button" id="dmf-save">${icon('save')} ${esc(t('save'))}</button>
    <button class="quiet-button" type="button" data-action="close-modal">${esc(t('cancel'))}</button>
  </div>`;
  
  openDialog(isEdit ? t('editDomain') : t('addDomain'), body);
  
  // تحديث معاينة اللون عند التغيير
  const colorInput = $('#dmf-color');
  const colorPreview = $('#dmf-color-preview');
  if (colorInput && colorPreview) {
    colorInput.addEventListener('input', (e) => {
      colorPreview.textContent = e.target.value;
    });
  }
  
  $('#dmf-save')?.addEventListener('click', () => {
    const nameAr = $('#dmf-name-ar')?.value?.trim();
    if (!nameAr) {
      showToast(t('domainNameRequired'), 'error');
      return;
    }
    
    const nameFr = $('#dmf-name-fr')?.value?.trim() || nameAr;
    const nameEn = $('#dmf-name-en')?.value?.trim() || nameAr;
    const descAr = $('#dmf-desc-ar')?.value?.trim() || '';
    const descFr = $('#dmf-desc-fr')?.value?.trim() || '';
    const descEn = $('#dmf-desc-en')?.value?.trim() || '';
    const color = $('#dmf-color')?.value || '#2A7F6F';
    
    if (isEdit) {
      // تعديل مجال موجود
      const domain = state.domains.find(d=>d.id===domainId);
      if (domain) {
        domain.name = { ar: nameAr, fr: nameFr, en: nameEn };
        domain.description = { ar: descAr, fr: descFr, en: descEn };
        domain.color = color;
      }
    } else {
      // إضافة مجال جديد
      state.domains.push({
        id: `dom-${uid()}`,
        name: { ar: nameAr, fr: nameFr, en: nameEn },
        description: { ar: descAr, fr: descFr, en: descEn },
        color: color,
        createdAt: nowISO2(),
        synthetic: false
      });
    }
    
    save();
    closeDialog();
    render();
    showToast(t('saved'));
  });
}

function deleteDomain(domainId) {
  const domain = state.domains.find(d=>d.id===domainId);
  if (!domain) return;
  
  // التحقق من الارتباطات
  const linkedNeeds = state.needs.filter(n=>n.domainIds&&n.domainIds.includes(domainId));
  const linkedSources = state.sources.filter(s=>s.domainIds&&s.domainIds.includes(domainId));
  const linkedItems = state.items.filter(r=>r.domainId===domainId);
  
  const hasLinks = linkedNeeds.length > 0 || linkedSources.length > 0 || linkedItems.length > 0;
  
  let confirmMsg = t('confirmDeleteDomain').replace('{name}', tl(domain.name));
  if (hasLinks) {
    confirmMsg += '\n\n' + t('domainHasLinks')
      .replace('{needs}', linkedNeeds.length)
      .replace('{sources}', linkedSources.length)
      .replace('{items}', linkedItems.length);
  }
  
  if (!confirm(confirmMsg)) return;
  
  // حذف المجال
  state.domains = state.domains.filter(d=>d.id!==domainId);
  
  // تنظيف الارتباطات
  linkedNeeds.forEach(n=>{
    n.domainIds = n.domainIds.filter(id=>id!==domainId);
  });
  linkedSources.forEach(s=>{
    s.domainIds = s.domainIds.filter(id=>id!==domainId);
  });
  linkedItems.forEach(r=>{
    if (r.domainId===domainId) {
      r.domainId = null;
    }
  });
  
  save();
  render();
  showToast(t('deleted'));
}

function openProfileForm() {
  const needOpts = state.needs.map(n=>`<option value="${esc(n.id)}">${esc(tl(n.title).substring(0,50))}</option>`).join('');
  const body = `
  <div class="form-grid">
    <div class="field full"><label>${esc(t('profileNeed'))} *</label><select id="pf-need">${needOpts}</select></div>
    <div class="field full"><label>${esc(t('profileQuestions'))}</label><textarea id="pf-q" placeholder="سؤال يقظة واحد في كل سطر…" style="min-height:80px"></textarea></div>
    <div class="field full"><label>${esc(t('profileCriteria'))}</label><textarea id="pf-crit" placeholder="معايير الرصد…"></textarea></div>
    <div class="field full"><label>${esc(t('profileKeyTerms'))}</label><input type="text" id="pf-terms" placeholder="مصطلح، مصطلح…"></div>
  </div>
  <div class="form-actions">
    <button class="primary-button" type="button" id="pf-save">${esc(t('save'))}</button>
    <button class="quiet-button" type="button" data-action="close-modal">${esc(t('cancel'))}</button>
  </div>`;
  openDialog(t('addProfile'), body);
  $('#pf-save')?.addEventListener('click', () => {
    const needId = $('#pf-need')?.value;
    if (!needId) return;
    const qText = $('#pf-q')?.value||'';
    const questions = qText.split('\n').map(s=>s.trim()).filter(Boolean).map(s=>({ar:s,fr:s,en:s}));
    const terms = ($('#pf-terms')?.value||'').split(',').map(k=>k.trim()).filter(Boolean);
    state.profiles.push({ id:`prof-${uid()}`, needId,
      surveillanceQuestions:questions,
      monitoringCriteria:{ar:$('#pf-crit')?.value||'',fr:'',en:''},
      keyTerms:terms, createdAt:nowISO2(), synthetic:false });
    save(); closeDialog(); render(); showToast(t('saved'));
  });
}

// ============================================================
// ACTION HANDLER EXTENSION — extend attachPageEvents
// ============================================================
// Patch: add form actions to app-level click handler
const _origClick = document.onclick;
document.addEventListener('click', e => {
  const btn = e.target.closest('[data-action]');
  if (!btn) return;
  const action = btn.dataset.action;
  const id = btn.dataset.id;
  
  if (action === 'new-need') { openNeedForm(); return; }
  if (action === 'new-source') { openSourceForm(); return; }
  if (action === 'new-alert') { openAlertForm(); return; }
  if (action === 'new-distribution') { openDistributionForm(); return; }
  if (action === 'new-domain') { openDomainForm(); return; }
  if (action === 'edit-domain') { openDomainForm(id); return; }
  if (action === 'delete-domain') { deleteDomain(id); return; }
  if (action === 'new-profile') { openProfileForm(); return; }
});

// ============================================================
// INIT
// ============================================================
loadState();
render();
