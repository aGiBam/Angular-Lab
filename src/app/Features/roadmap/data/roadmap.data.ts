import { RoadmapNode } from '../models/roadmap.model';

export const ROADMAP_NODES: RoadmapNode[] = [
  {
    id: 'fundamentals',
    title: 'Fundamentals & Architecture',
    level: 'core',
    tooltip: 'بنية تطبيق Angular الحديثة: Bootstrapping، Standalone Architecture، والفرق بينها وبين NgModules.',
    children: [
      { id: 'arch-overview', label: 'Architecture Overview', tip: 'كيف يتكون التطبيق من Components وServices وRoutes' },
      { id: 'bootstrapping', label: 'Bootstrapping & appConfig', tip: 'bootstrapApplication() وprovideRouter() وproviders' },
      { id: 'standalone', label: 'Standalone vs NgModules', tip: 'لماذا أصبحت Standalone هي الافتراضي في Angular الحديث' },
    ],
  },
  {
    id: 'components',
    title: 'Components',
    route: '/components',
    level: 'core',
    defaultStatus: 'completed',
    tooltip: 'بناء واجهة التطبيق وتقسيمها إلى أجزاء مستقلة قابلة لإعادة الاستخدام، مع تحديد طرق التواصل وتركيب الـ Templates.',
    children: [
      { id: 'comm', label: 'Component Communication', tip: 'التواصل بين Parent وChild باستخدام input() وoutput() وmodel()' },
      { id: 'projection', label: 'Content Projection', tip: 'تمرير محتوى HTML باستخدام <ng-content />' },
      { id: 'templates', label: 'ng-template & TemplateRef', tip: 'قوالب قابلة لإعادة الاستخدام مع ngTemplateOutlet و$implicit' },
      { id: 'containers', label: 'ng-container & Control Flow', tip: '@if و@for مع track و@switch دون عناصر DOM زائدة' },
      { id: 'styling', label: 'Styling & View Encapsulation', tip: 'Sass وViewEncapsulation (Emulated / None / ShadowDom)' },
      { id: 'lifecycle', label: 'Lifecycle & Dynamic', tip: 'ngOnInit, afterNextRender, والـ Dynamic Components' },
    ],
  },
  {
    id: 'modules',
    title: 'Modules (Optional)',
    level: 'optional',
    defaultStatus: 'completed',
    tooltip: 'NgModules الكلاسيكية وعلاقتها بالـ Standalone Architecture في المشاريع القائمة.',
    children: [
      { id: 'ngmodules', label: 'NgModules', tip: 'declarations, imports, exports, providers في المشاريع القديمة' },
    ],
  },
  {
    id: 'pipes',
    title: 'Pipes',
    route: '/pipes',
    level: 'core',
    defaultStatus: 'completed',
    tooltip: 'تحويل وتنسيق البيانات أثناء عرضها في الـ Template دون تغيير البيانات الأصلية.',
    children: [
      { id: 'builtin-pipes', label: 'Built-in Pipes', tip: 'DatePipe, CurrencyPipe, UpperCasePipe, AsyncPipe' },
      { id: 'custom-pipes', label: 'Custom Pipes', tip: 'إنشاء Pipe مخصصة بـ @Pipe لفصل التنسيق عن الـ Template' },
      { id: 'pure-impure', label: 'Pure vs Impure Pipes', tip: 'متى يعيد Angular تنفيذ الـ Pipe والفرق بين Reference وMutation' },
    ],
  },
  {
    id: 'directives',
    title: 'Directives',
    route: '/directives',
    level: 'core',
    defaultStatus: 'completed',
    tooltip: 'إضافة سلوك أو تغيير طريقة تعامل عناصر الـ DOM دون إنشاء Component جديد.',
    children: [
      { id: 'attr-dir', label: 'Attribute Directives', tip: 'تعديل خصائص العنصر باستخدام host metadata' },
      { id: 'host-binding', label: 'HostBinding & HostListener', tip: 'ربط خصائص العنصر والاستماع لأحداثه' },
      { id: 'host-dir', label: 'Host Directives', tip: 'دمج سلوك Directives بـ hostDirectives' },
      { id: 'dir-inputs', label: 'Directive Inputs', tip: 'استقبال القيم بـ input() والـ Aliases' },
    ],
  },
  {
    id: 'routing',
    title: 'Routing',
    route: '/routing',
    level: 'core',
    tooltip: 'إدارة التنقل داخل التطبيق، والتحكم في الوصول إلى Routes، وتحميل البيانات قبل عرض الصفحات.',
    children: [
      { id: 'route-config', label: 'Route Configuration', tip: 'Routes array وloadComponent والـ Lazy Loading' },
      { id: 'navigation', label: 'routerLink & Active', tip: 'Relative Navigation وrouterLinkActive' },
      { id: 'guards', label: 'Guards', tip: 'CanActivateFn وCanMatchFn وUrlTree وRedirectCommand' },
      { id: 'resolvers', label: 'Resolvers', tip: 'ResolveFn وتجهيز البيانات قبل عرض الكومبوننت' },
      { id: 'outlets', label: 'Router Outlets & Nested', tip: 'Nested Routes وwithComponentInputBinding()' },
    ],
  },
  {
    id: 'di',
    title: 'Services & Dependency Injection',
    level: 'core',
    tooltip: 'تنظيم الخدمات المشتركة وحقنها عبر Injector Hierarchy باستخدام inject() وProviders.',
    children: [
      { id: 'inject-fn', label: '@Injectable & inject()', tip: 'حقن التبعيات داخل Injection Context' },
      { id: 'providers', label: 'Providers & Tokens', tip: 'useClass, useValue, useFactory, useExisting, InjectionToken' },
      { id: 'hierarchy', label: 'Injector Hierarchy', tip: 'EnvironmentInjector vs ElementInjector وResolution Modifiers' },
    ],
  },
  {
    id: 'signals',
    title: 'Angular Signals & Reactivity',
    level: 'core',
    tooltip: 'النظام التفاعلي الحديث في Angular لتتبع التغييرات بدقة وتحديث الـ UI بكفاءة.',
    children: [
      { id: 'signal-core', label: 'signal, computed, effect', tip: 'الحالة القابلة للكتابة والمشتقة والآثار الجانبية' },
      { id: 'linked-signal', label: 'linkedSignal()', tip: 'حالة قابلة للكتابة مرتبطة بمصدر متغير' },
      { id: 'interop', label: 'Signals & RxJS Interop', tip: 'toSignal(), toObservable(), resource(), httpResource()' },
    ],
  },
  {
    id: 'rxjs',
    title: 'RxJS & Async Streams',
    level: 'intermediate',
    tooltip: 'التعامل مع تدفقات البيانات غير المتزامنة، والتحويل، والإلغاء، ومعالجة الأخطاء.',
    children: [
      { id: 'observables', label: 'Observables & Subjects', tip: 'Lifecycle, Subscription, Subject, BehaviorSubject' },
      { id: 'operators', label: 'Operators & Mapping', tip: 'map, filter, switchMap, mergeMap, concatMap, catchError' },
      { id: 'cleanup', label: 'Cleanup & Cancellation', tip: 'takeUntilDestroyed() ومنع تسرب الذاكرة' },
    ],
  },
  {
    id: 'http',
    title: 'HTTP & Data Access',
    level: 'intermediate',
    tooltip: 'الاتصال بالـ APIs عبر HttpClient وFunctional Interceptors ومعالجة الأخطاء.',
    children: [
      { id: 'http-client', label: 'HttpClient & Requests', tip: 'GET/POST/PUT/DELETE مع Params وHeaders' },
      { id: 'interceptors', label: 'Functional Interceptors', tip: 'إضافة Auth Token ومعالجة الأخطاء مركزيًا' },
    ],
  },
  {
    id: 'forms',
    title: 'Angular Forms',
    level: 'intermediate',
    tooltip: 'بناء النماذج والتحقق من المدخلات: Reactive Forms، Typed Forms، Custom Controls، وSignal Forms.',
    children: [
      { id: 'reactive', label: 'Reactive & Typed Forms', tip: 'FormControl, FormGroup, FormArray' },
      { id: 'validators', label: 'Validators & CVA', tip: 'Sync/Async Validators وControlValueAccessor' },
      { id: 'signal-forms', label: 'Signal Forms', tip: 'إدارة النماذج بالـ Signals في Angular 22' },
    ],
  },
  {
    id: 'state',
    title: 'State Management',
    level: 'intermediate',
    tooltip: 'التمييز بين حالة الكومبوننت المحلية والحالة المشتركة وإدارة الحالة بـ Signals أو NgRx.',
    children: [
      { id: 'local-shared', label: 'Local vs Shared State', tip: 'متى تبقى الحالة محلية ومتى تنتقل لـ Service' },
      { id: 'signal-store', label: 'Signal Store / NgRx', tip: 'إدارة الحالة في التطبيقات الكبيرة' },
    ],
  },
  {
    id: 'performance',
    title: 'Performance & Change Detection',
    level: 'advanced',
    tooltip: 'آلية اكتشاف التغييرات، OnPush، Zoneless Angular، و@defer لتحسين الأداء.',
    children: [
      { id: 'cd', label: 'OnPush & Zoneless', tip: 'تقليل عمليات الفحص وتحسين الأداء بالـ Signals' },
      { id: 'defer', label: 'Deferrable Views (@defer)', tip: 'تحميل أجزاء من الـ Template عند الحاجة' },
    ],
  },
  {
    id: 'testing',
    title: 'Testing',
    level: 'advanced',
    tooltip: 'اختبار Components وServices وPipes وHTTP وRouting باستخدام TestBed وVitest.',
    children: [
      { id: 'unit', label: 'Unit & Component Testing', tip: 'TestBed, Vitest, Mocking, Component Harnesses' },
      { id: 'http-router-test', label: 'HTTP & Router Testing', tip: 'HttpTestingController وRouterTestingHarness' },
    ],
  },
  {
    id: 'ssr',
    title: 'Rendering & Server-Side Angular',
    level: 'advanced',
    tooltip: 'CSR وSSR وSSG وHydration وIncremental Hydration وEvent Replay.',
    children: [
      { id: 'hydration', label: 'SSR, SSG & Hydration', tip: 'تحسين سرعة التحميل الأولي والـ SEO' },
    ],
  },
  {
    id: 'additional',
    title: 'Security, A11y & Tooling',
    level: 'optional',
    tooltip: 'الأمان (XSS/Sanitization)، إمكانية الوصول (Accessibility)، والـ Build System.',
    children: [
      { id: 'sec-a11y', label: 'Security & Accessibility', tip: 'DomSanitizer وARIA وAngular CDK' },
    ],
  },
];
