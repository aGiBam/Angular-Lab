import { RoadmapTopic } from '../models/roadmap.model';

export const ADVANCED_TOPICS: RoadmapTopic[] = [
  {
    id: 'state-management',
    title: 'State Management',
    category: 'Architecture & Scale',
    level: 'intermediate',
    tooltip: 'إدارة الحالة: Local Component State، Service-based Signals Store، وNgRx SignalStore.',
    subtopics: [
      { id: 'local-vs-shared', label: 'Local vs Shared State', tip: 'أين يجب أن تعيش كل حالة؟' },
      { id: 'signal-store', label: 'Signals Service Store & NgRx', tip: 'Private writable signal + public asReadonly()' },
    ],
    deepContent: {
      problem:
        'تمرير البيانات عبر 5 مستويات من الـ Components (Prop Drilling) أو وضع كل شيء في Service واحدة ضخمة يخلق فوضى.',
      mentalModel:
        'قسّم الحالة إلى: Form State (محلي)، UI State (محلي)، Shared App State (Service بـ Signals)، وServer Cache.',
      behindTheScenes:
        'في Service Store المبني على Signals، نحتفظ بـ `private readonly _items = signal([])` ونصدّر `readonly items = this._items.asReadonly()` لمنع أي Component من تعديل الحالة عشوائياً.',
      coreApis: [
        { name: 'signal.asReadonly()', purpose: 'تصدير Signal للقراءة فقط من الـ Service.', example: 'readonly user = this._user.asReadonly();' },
      ],
      practicalScenario: 'حفظ حالة المستخدم الحالي (`AuthState`) في Service واحدة يقرأها الـ Header والـ Guards والصفحات.',
      connections: ['مرتبط بـ DI (`providedIn: "root"`).', 'مرتبط بـ Signals (`computed`, `asReadonly`).'],
      commonMistakes: ['تخزين حالة فورم مؤقتة في Global Store بدون سبب.'],
      tradeOffs: [
        {
          title: 'Signals Service vs NgRx Store',
          left: 'Signals Service: كافية لـ 80% من التطبيقات بدون boilerplate.',
          right: 'NgRx / SignalStore: مفيدة للتطبيقات الضخمة جداً التي تحتاج DevTools وTime-travel.',
          whenToUse: 'ابدأ بـ Signal-based Service وانتقل لـ NgRx عند الحاجة الفعلية.',
        },
      ],
      versionInfo: 'Signal-based State متاح في v17+؛ `@ngrx/signals` للأدوات المتقدمة.',
      practice: {
        guided: 'تتبع كيف يدير `TopicLab` حالته محلياً بـ `linkedSignal`.',
        independent: 'أنشئ `CounterStore` service بـ `asReadonly()` و`increment()`.',
        hints: ['ضع `_count = signal(0)` كـ `private` و`count = this._count.asReadonly()`.'],
        debuggingChallenge: 'كومبوننت عدّلت قيمة في Store مباشرة فحدثت أخطاء — كيف تمنع ذلك؟',
        explainPrompt: 'متى تضع الحالة في Component ومتى تنقلها إلى Service؟',
        connectionsPrompt: 'كيف يتكامل `AuthState` مع Functional `authGuard`؟',
      },
      references: [{ label: 'Angular Signals State', url: 'https://angular.dev/guide/signals' }],
    },
  },
  {
    id: 'performance',
    title: 'Performance & Change Detection',
    category: 'Architecture & Scale',
    level: 'advanced',
    tooltip: 'آلية Change Detection، OnPush، Zoneless Angular، @defer، وتحسين الـ Bundle.',
    subtopics: [
      { id: 'onpush-zoneless', label: 'OnPush & Zoneless Angular', tip: 'تقليل فحص الشجرة والاعتماد على Signals' },
      { id: 'defer', label: 'Deferrable Views (@defer)', tip: 'تحميل أجزاء ثقيلة من الصفحة عند الحاجة' },
      { id: 'optimization', label: 'NgOptimizedImage & Profiling', tip: 'تحسين الصور وAngular DevTools' },
    ],
    deepContent: {
      problem:
        'فحص كل الـ Components مع كل حركة ماوس أو `setTimeout` يبطئ التطبيقات الكبيرة، وتحميل رسوم بيانية ثقيلة في البداية يبطئ أول ظهور للصفحة.',
      mentalModel:
        '`OnPush` + `Signals` تجعل Angular يحدّث فقط الـ Component الذي تغيرت مدخلاته أو Signals الخاصة به. `@defer` يؤجل تحميل الكود حتى يظهر في الشاشة (`on viewport`) أو يتفاعل المستخدم.',
      behindTheScenes:
        'في Zoneless Angular، لا يوجد `zone.js` يراقب المتصفح؛ بل تقوم Signals و`markForCheck()` وAsync events بإبلاغ Angular Scheduler مباشرة لتحديث الـ Views المتأثرة فقط.',
      coreApis: [
        { name: 'ChangeDetectionStrategy.OnPush', purpose: 'قصر الفحص على تغيّر Inputs/Signals/Events.', example: 'changeDetection: ChangeDetectionStrategy.OnPush' },
        { name: '@defer (on viewport)', purpose: 'Lazy loading لجزء من الـ Template.', example: '@defer (on viewport) { <app-chart /> } @placeholder { <p>Loading...</p> }' },
      ],
      practicalScenario: 'تأجيل تحميل جدول تقارير ضخم أسفل الصفحة باستخدام `@defer (on viewport)` مع `@placeholder`.',
      connections: ['مرتبط بـ Signals.', 'مرتبط بـ Pipes (Pure Pipes) و`@for (...; track ...)`.'],
      commonMistakes: ['تعديل Object في مكانه (Mutation) مع `OnPush` بدون Signals أو Reference جديد.'],
      tradeOffs: [
        {
          title: 'Default vs OnPush / Zoneless',
          left: 'OnPush / Zoneless: أداء أعلى وحجم bundle أصغر.',
          right: 'Default (Zone.js): متسامح مع الكود القديم لكنه أبطأ.',
          whenToUse: 'استخدم `OnPush` دائماً في الكومبوننتس الجديدة.',
        },
      ],
      versionInfo: '`@defer` Stable في v17+؛ Zoneless Experimental/Developer Preview في v18-v20+.',
      practice: {
        guided: 'تأكد من وجود `track` في كل `@for` في مشروعك.',
        independent: 'أضف `@defer (on interaction)` حول قسم ثقيل مع `@placeholder`.',
        hints: ['ضع زر أو نص داخل `@placeholder { ... }`.'],
        debuggingChallenge: 'كومبوننت `OnPush` لم تتحدث بعد `setTimeout` — لماذا؟',
        explainPrompt: 'اشرح كيف يقلل `@defer` من Initial Bundle Size.',
        connectionsPrompt: 'كيف يرتبط `track` في `@for` بأداء الـ DOM؟',
      },
      references: [{ label: 'Deferrable Views', url: 'https://angular.dev/guide/templates/defer' }],
    },
  },
  {
    id: 'testing',
    title: 'Testing',
    category: 'Quality & Delivery',
    level: 'intermediate',
    tooltip: 'اختبار الوحدات بـ TestBed وVitest/Jasmine، اختبار Services وComponents وHTTP وRouter.',
    subtopics: [
      { id: 'testbed', label: 'TestBed & Component Testing', tip: 'ComponentFixture, detectChanges(), Mocking' },
      { id: 'http-router-test', label: 'HTTP, Router & Harnesses', tip: 'HttpTestingController & RouterTestingHarness' },
    ],
    deepContent: {
      problem:
        'تعديل كود في مشروع كبير بدون اختبارات آلية قد يكسر ميزات قديمة دون أن تلاحظ.',
      mentalModel:
        '`TestBed` ينشئ بيئة Angular مصغرة ومعزولة لاختبار Component أو Service واحدة مع استبدال الاعتماديات الحقيقية بـ Mocks.',
      behindTheScenes:
        'ينشئ `TestBed.createComponent(MyComp)` نسخة `ComponentFixture` تتيح لك قراءة الـ DOM (`nativeElement`) وتشغيل Change Detection يدوياً.',
      coreApis: [
        { name: 'TestBed.configureTestingModule', purpose: 'إعداد بيئة الاختبار.', example: 'await TestBed.configureTestingModule({ imports: [Pipes] }).compileComponents();' },
        { name: 'HttpTestingController', purpose: 'محاكاة ردود HTTP بدون شبكة حقيقية.', example: 'httpTesting.expectOne("/api/users").flush([...]);' },
      ],
      practicalScenario: 'اختبار `TruncatePipe` للتأكد من قص النص عند 30 حرفاً وإرجاع نص فارغ عند `null`.',
      connections: ['مرتبط بـ DI (استبدال Services بـ Mocks).'],
      commonMistakes: ['نسيان `fixture.detectChanges()` قبل فحص الـ DOM.'],
      tradeOffs: [
        {
          title: 'Unit Tests vs E2E Tests',
          left: 'Unit: سريعة جداً وتعزل المنطق.',
          right: 'E2E (Playwright/Cypress): تختبر رحلة المستخدم كاملة في المتصفح.',
          whenToUse: 'اكتب Unit tests للمنطق والـ Pipes والـ Services، وE2E للمسارات الحرجة.',
        },
      ],
      versionInfo: 'Angular v22 يدعم Vitest (موجود في `package.json` عندك) بالإضافة إلى Jasmine/Karma.',
      practice: {
        guided: 'افحص `src/app/app.spec.ts` لترى بنية الاختبار.',
        independent: 'اكتب Unit test لـ `TruncatePipe` يختبر نصاً قصيراً ونصاً طويلاً و`null`.',
        hints: ['يمكنك عمل `new TruncatePipe().transform(...)` مباشرة بدون `TestBed`.'],
        debuggingChallenge: 'الاختبار يفشل لأن `title()` غير ظاهر في الـ HTML رغم تمرير Input — ما الذي نسيته؟',
        explainPrompt: 'لماذا يسهل Dependency Injection كتابة Unit Tests؟',
        connectionsPrompt: 'كيف تختبر `authGuard` بدون تشغيل المتصفح؟',
      },
      references: [{ label: 'Angular Testing Guide', url: 'https://angular.dev/guide/testing' }],
    },
  },
  {
    id: 'ssr',
    title: 'Rendering & Server-Side Angular',
    category: 'Quality & Delivery',
    level: 'advanced',
    tooltip: 'CSR vs SSR vs SSG، Hydration، Incremental Hydration، وEvent Replay.',
    subtopics: [
      { id: 'modes', label: 'CSR, SSR & SSG (Prerendering)', tip: 'متى نختار كل نمط؟' },
      { id: 'hydration', label: 'Hydration & Event Replay', tip: 'إعادة إحياء DOM السيرفر بدون وميض' },
    ],
    deepContent: {
      problem:
        'تطبيقات CSR الخالصة ترسل صفحة HTML شبه فارغة لمحركات البحث (SEO) وتحتاج وقتاً قبل ظهور المحتوى.',
      mentalModel:
        'في SSR، يرسم السيرفر الـ HTML أولاً ويرسله للمتصفح فوراً، ثم يقوم Angular بـ **Hydration** لربط الأحداث بنفس الـ DOM دون إعادة بنائه.',
      behindTheScenes:
        'ميزة **Event Replay** تسجل نقرات المستخدم التي تحدث قبل انتهاء تحميل JavaScript وتعيد تشغيلها فور اكتمال الـ Hydration.',
      coreApis: [
        { name: 'provideClientHydration(withEventReplay())', purpose: 'تفعيل Hydration وإعادة تشغيل الأحداث.', example: 'provideClientHydration(withEventReplay())' },
      ],
      practicalScenario: 'متجر إلكتروني يستخدم SSR لصفحات المنتجات (SEO) وCSR للوحة تحكم الإدارة.',
      connections: ['مرتبط بـ Routing (Route-level Render Modes).', 'مرتبط بـ Lifecycle (`afterNextRender` للوصول الآمن لـ `window`/`localStorage`).'],
      commonMistakes: ['استخدام `window` أو `localStorage` مباشرة أثناء SSR بدون فحص `isPlatformBrowser`.'],
      tradeOffs: [
        {
          title: 'CSR vs SSR vs SSG',
          left: 'CSR: أبسط في الاستضافة (مثل GitHub Pages) ومثالي للـ Dashboards.',
          right: 'SSR/SSG: ضروري للـ SEO وسرعة First Contentful Paint.',
          whenToUse: 'استخدم CSR للـ Admin Dashboards وSSR/SSG للمواقع العامة.',
        },
      ],
      versionInfo: 'Incremental Hydration وRoute-level Render Modes أُضيفت في Angular v19+.',
      practice: {
        guided: 'لاحظ أن `Angular-Core-Lab` منشور كـ CSR على GitHub Pages.',
        independent: 'فكّر: لماذا سيسبب `localStorage` في `TopicLab` خطأ لو فعّلنا SSR؟',
        hints: ['`localStorage` موجود في المتصفح فقط وليس في Node.js.'],
        debuggingChallenge: 'خطأ `ReferenceError: window is not defined` عند تشغيل SSR — كيف تحله؟',
        explainPrompt: 'اشرح ما هي Hydration ولماذا تمنع وميض الصفحة.',
        connectionsPrompt: 'كيف تحمي `afterNextRender()` الكود أثناء SSR؟',
      },
      references: [{ label: 'Angular SSR Guide', url: 'https://angular.dev/guide/ssr' }],
    },
  },
  {
    id: 'additional',
    title: 'Security, A11y, i18n & Tooling',
    category: 'Ecosystem & Best Practices',
    level: 'optional',
    tooltip: 'الحماية (XSS/Sanitization)، الوصولية (ARIA)، تعدد اللغات (i18n)، Angular CDK، ونظام البناء.',
    subtopics: [
      { id: 'security', label: 'Security & Sanitization', tip: 'حماية XSS وDomSanitizer' },
      { id: 'a11y-i18n', label: 'Accessibility (ARIA) & i18n', tip: 'Semantic HTML و@angular/localize' },
      { id: 'cdk-build', label: 'Angular CDK & Build System', tip: 'esbuild / Vite وTailwind v4' },
    ],
    deepContent: {
      problem:
        'بناء تطبيق آمن وسهل الاستخدام للجميع (Accessibility) ومتعدد اللغات يتطلب التزاماً بمعايير المتصفح وأدوات البناء.',
      mentalModel:
        'Angular يعقّم (Sanitize) أي HTML أو URL غير موثوق تلقائياً لمنع XSS، ويستخدم esbuild/Vite لبناء سريع جداً.',
      behindTheScenes:
        'عند ربط `[innerHTML]`، يمر النص عبر `DomSanitizer` لحذف `<script>` أو أي كود خبيث قبل إدخاله للـ DOM.',
      coreApis: [
        { name: 'DomSanitizer', purpose: 'التحكم الآمن في المحتوى الموثوق فقط.', example: 'sanitizer.bypassSecurityTrustHtml(...)' },
      ],
      practicalScenario: 'استخدام عناصر HTML دلالية (`<nav>`, `<main>`, `<aside>`, `<button>`) كما فعلنا في `app.html` و`sidebar.html` لدعم قارئات الشاشة ولوحة المفاتيح.',
      connections: ['مرتبط بـ Templates وDirectives وPrimeNG.'],
      commonMistakes: ['استخدام `bypassSecurityTrustHtml` مع بيانات قادمة من المستخدم (ثغرة XSS).'],
      tradeOffs: [
        {
          title: 'Native HTML vs ARIA',
          left: 'Native HTML (`<button>`, `<a>`): يعطي Accessibility مجانية.',
          right: 'ARIA: يُستخدم فقط عند بناء مكونات مخصصة لا تكفيها العناصر القياسية.',
          whenToUse: 'استخدم `<button>` للأزرار و`<a>` للروابط دائماً.',
        },
      ],
      versionInfo: 'Application Builder (esbuild + Vite) افتراضي من Angular v17+.',
      practice: {
        guided: 'راجع استخدام `<aside>`, `<main>`, `<nav>`, `<button>` في مشروعك.',
        independent: 'تأكد من إمكانية التنقل في الـ Sidebar باستخدام زر `Tab` و`Enter` فقط.',
        hints: ['استخدام `<button>` و`<a>` يضمن ذلك تلقائياً.'],
        debuggingChallenge: 'استخدمت `[innerHTML]` لعرض كود فيه `<style>` فحذفه Angular — لماذا؟',
        explainPrompt: 'لماذا لا يجب استخدام `<div (click)="...">` كبديل لـ `<button>`؟',
        connectionsPrompt: 'كيف يساعد `ng build` في Tree-shaking الكود غير المستخدم؟',
      },
      references: [{ label: 'Angular Security', url: 'https://angular.dev/best-practices/security' }],
    },
  },
];
