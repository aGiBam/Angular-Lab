import { RoadmapTopic } from '../models/roadmap.model';

export const PLATFORM_TOPICS: RoadmapTopic[] = [
  {
    id: 'fundamentals',
    title: 'Fundamentals & Architecture',
    category: 'Platform & Architecture',
    level: 'core',
    tooltip: 'بنية تطبيق Angular، الـ Bootstrapping، الـ CLI، وملف app.config.ts.',
    subtopics: [
      { id: 'bootstrapping', label: 'Bootstrapping & app.config.ts', tip: 'bootstrapApplication() وprovideRouter()' },
      { id: 'structure', label: 'Project Structure & CLI', tip: 'Features, Shared, Core & ng generate' },
    ],
    deepContent: {
      problem:
        'تنظيم تطبيق كبير بدون بنية واضحة يؤدي إلى تشابك الاعتماديات (Circular Dependencies) وصعوبة الصيانة.',
      mentalModel:
        'التطبيق يبدأ من `main.ts` عبر `bootstrapApplication(App, appConfig)`، حيث يجمع `appConfig` الـ Providers العامة (Router, HttpClient, Animations).',
      behindTheScenes:
        'ينشئ Angular `EnvironmentInjector` جذري من `appConfig.providers`، ثم ينشئ الـ Root Component (`App`) ويربطه بـ `<app-root>` في `index.html`.',
      coreApis: [
        { name: 'bootstrapApplication', purpose: 'تشغيل التطبيق بدون AppModule.', example: 'bootstrapApplication(App, appConfig)' },
        { name: 'ApplicationConfig', purpose: 'تعريف Providers التطبيق الأساسية.', example: 'providers: [provideRouter(routes)]' },
      ],
      practicalScenario: 'تقسيم المشروع إلى `Core/` (خدمات عامة)، `Shared/` (أدوات قابلة لإعادة الاستخدام)، و`Features/` (صفحات الأعمال).',
      connections: ['مرتبط بـ Dependency Injection في `appConfig.providers`.', 'مرتبط بـ Routing في `provideRouter`.'],
      commonMistakes: ['وضع منطق أعمال (Business Logic) داخل `App` component أو خلط `Shared` بـ `Features`.'],
      tradeOffs: [
        {
          title: 'Feature-based vs Type-based Folders',
          left: 'Feature-based: يجمع كل ما يخص الميزة معاً (أسهل في الصيانة والتوسع).',
          right: 'Type-based: يضع كل الـ Components في مجلد واحد (يصبح فوضوياً سريعاً).',
          whenToUse: 'استخدم Feature-based دائماً.',
        },
      ],
      versionInfo: 'Standalone Bootstrapping أُضيف في v14 وأصبح الافتراضي في v19+.',
      practice: {
        guided: 'افحص `src/main.ts` و`src/app/app.config.ts` في مشروعك.',
        independent: 'أضف `provideHttpClient()` إلى `app.config.ts`.',
        hints: ['استورد `provideHttpClient` من `@angular/common/http`.'],
        debuggingChallenge: 'أضفت خدمة في `app.config.ts` لكنها لم تعمل في TestBed — لماذا؟',
        explainPrompt: 'اشرح رحلة تشغيل تطبيق Angular من `index.html` حتى ظهور أول Component.',
        connectionsPrompt: 'ما العلاقة بين `appConfig.providers` و`EnvironmentInjector`؟',
      },
      references: [{ label: 'Angular App Config', url: 'https://angular.dev/guide/components/anatomy-of-a-component' }],
    },
  },
  {
    id: 'di',
    title: 'Services & Dependency Injection',
    category: 'Platform & Architecture',
    level: 'core',
    tooltip: 'فصل منطق الأعمال في Services وفهم الـ Injector Hierarchy وinject() وProviders.',
    subtopics: [
      { id: 'inject', label: '@Injectable & inject()', tip: 'providedIn: "root" وInjection Context' },
      { id: 'providers', label: 'useClass, useValue, useFactory, useExisting', tip: 'أنواع الـ Providers وInjectionToken' },
      { id: 'hierarchy', label: 'Injector Hierarchy & Modifiers', tip: 'Environment vs Element Injector, @Optional, @SkipSelf' },
    ],
    deepContent: {
      problem:
        'إنشاء الـ Services يدوياً بـ `new MyService()` يربط الكومبوننت بالتنفيذ المباشر، يمنع مشاركة نفس الـ Instance، ويصعّب عمل Mocking في الاختبارات.',
      mentalModel:
        'نظام الـ DI هو "سجل مركزي للخدمات": تطلب الـ Token عبر `inject(Token)`، فيبحث Angular صعوداً في شجرة الـ Injectors حتى يجد أول Provider مسجل.',
      behindTheScenes:
        'يبحث Angular أولاً في **ElementInjector** (شجرة الـ Components صعوداً)، وإذا لم يجد ينتقل إلى **EnvironmentInjector** (الـ Route ثم الـ Root). خدمات `providedIn: "root"` تُنشأ فقط عند أول طلب لها (Tree-shakable).',
      coreApis: [
        { name: 'inject(Token)', purpose: 'طلب dependency داخل Injection Context.', example: 'private router = inject(Router);' },
        { name: 'InjectionToken<T>', purpose: 'إنشاء مفتاح فريد لقيم غير Class (مثل Config object).', example: 'export const API_URL = new InjectionToken<string>("API_URL");' },
      ],
      practicalScenario: 'توفير `AuthService` على مستوى `root`، بينما توفير `FormDraftService` على مستوى Route أو Component محدد لتُمسح عند الخروج.',
      connections: ['مرتبط بـ Routing (Route-level providers).', 'مرتبط بـ Testing (تبديل الـ Providers بـ Mock في `TestBed`).'],
      commonMistakes: ['استدعاء `inject()` داخل `ngOnInit` أو دالة عادية خارج Injection Context (يرمي خطأ NG0203).'],
      tradeOffs: [
        {
          title: 'inject() vs Constructor Injection',
          left: 'inject(): أبسط في الوراثة، يعمل في Functional Guards/Interceptors، ويدعم Type inference أفضل.',
          right: 'Constructor Injection: النمط التقليدي في المشاريع القديمة.',
          whenToUse: 'استخدم `inject()` في المشاريع الحديثة.',
        },
        {
          title: 'useClass vs useExisting',
          left: 'useClass: ينشئ instance جديداً من الكلاس البديل.',
          right: 'useExisting: يشير إلى نفس الـ instance الموجود لـ Token آخر (Alias).',
          whenToUse: 'استخدم `useExisting` عندما تريد واجهتين تشيران لنفس الـ Singleton.',
        },
      ],
      versionInfo: '`inject()` أصبح متاحاً في Components/Guards من Angular v14+.',
      practice: {
        guided: 'تتبع كيف يستخدم `RouteDetail` دالة `inject(ActivatedRoute)`.',
        independent: 'أنشئ `APP_CONFIG` باستخدام `InjectionToken` ووفّره في `app.config.ts`.',
        hints: ['استخدم `{ provide: APP_CONFIG, useValue: { apiUrl: "..." } }`.'],
        debuggingChallenge: 'خطأ `NG0203: inject() must be called from an injection context` — متى يحدث؟',
        explainPrompt: 'اشرح الفرق بين `ElementInjector` و`EnvironmentInjector`.',
        connectionsPrompt: 'كيف يسهل `InjectionToken` كتابة Unit Tests؟',
      },
      references: [{ label: 'Dependency Injection', url: 'https://angular.dev/guide/di' }],
    },
  },
  {
    id: 'signals',
    title: 'Signals & Reactivity',
    category: 'Reactivity & Data',
    level: 'core',
    tooltip: 'نظام التفاعلية الحديث في Angular: signal, computed, effect, linkedSignal, resource.',
    subtopics: [
      { id: 'core-signals', label: 'signal(), computed(), effect()', tip: 'تتبع الاعتماديات تلقائياً (Fine-grained)' },
      { id: 'linked-resource', label: 'linkedSignal() & resource()', tip: 'حالة مشتقة قابلة للتعديل وجلب بيانات غير متزامن' },
      { id: 'interop', label: 'toSignal() & toObservable()', tip: 'الربط بين Signals وRxJS' },
    ],
    deepContent: {
      problem:
        'الاعتماد الكلي على Zone.js كان يجبر Angular على فحص شجرة الـ Components كلها عند أي حدث، بينما إدارة الحالة بـ RxJS للعمليات البسيطة كانت تزيد التعقيد.',
      mentalModel:
        'الـ Signal هي "صندوق قيمة ذكي": كل من يقرأه داخل `computed` أو `effect` أو Template يُسجَّل تلقائياً كـ Consumer، وعندما تتغير القيمة يُبلَّغ المستهلكون فقط.',
      behindTheScenes:
        'يعتمد Angular Signals على **Reactive Graph (Producer / Consumer)**. عند استدعاء `count()` داخل سياق تفاعلي، يضيف Angular الـ Producer إلى قائمة اعتماديات الـ Consumer. `computed()` تستخدم **Lazy Evaluation + Memoization** ولا تعيد الحساب إلا إذا تغيرت مدخلاتها وقُرئت قيمتها.',
      coreApis: [
        { name: 'signal() / computed()', purpose: 'حالة قابلة للتعديل وحالة مشتقة للقراءة فقط.', example: 'double = computed(() => this.count() * 2);' },
        { name: 'linkedSignal()', purpose: 'Signal قابلة للكتابة تعيد ضبط نفسها عند تغيّر مصدرها.', example: 'notes = linkedSignal({ source: this.topicId, computation: ... });' },
        { name: 'toSignal() / resource()', purpose: 'تحويل Observable إلى Signal وإدارة Async data.', example: 'params = toSignal(this.route.paramMap);' },
      ],
      practicalScenario: 'في `TopicLab`، استخدمنا `linkedSignal` لقراءة نوتس كل صفحة عند تغيّر `topicId()` مع بقائها قابلة للتعديل عند إضافة نوت.',
      connections: ['مرتبط بـ Change Detection (تحديث دقيق بدون Zone.js).', 'مرتبط بـ RxJS عبر `toSignal()` و`toObservable()`.'],
      commonMistakes: ['استخدام `effect()` لحساب قيمة مشتقة بدل `computed()`.', 'تعديل Signal داخل `effect()` بدون حذر مما يسبب حلقات لا نهائية.'],
      tradeOffs: [
        {
          title: 'computed() vs effect()',
          left: 'computed(): لحساب قيم مشتقة (Pure, Synchronous).',
          right: 'effect(): للـ Side Effects فقط (مثل `localStorage` أو Logging).',
          whenToUse: 'تجنب `effect()` متى أمكن استخدام `computed()`.',
        },
        {
          title: 'Signals vs RxJS',
          left: 'Signals: مثالية لحالة الـ UI والبيانات المتزامنة.',
          right: 'RxJS: مثالية لتدفقات الأحداث المعقدة، الـ Cancellation (`switchMap`)، وWebSockets.',
          whenToUse: 'استخدم كلاً منهما في مكانه واربطهما بـ `toSignal()`.',
        },
      ],
      versionInfo: '`signal/computed/effect` Stable في v17+؛ `linkedSignal` و`resource` في v19-v22.',
      practice: {
        guided: 'راجع `Shared/topic-lab/topic-lab.ts` ولاحظ كيف يعمل `linkedSignal` مع `effect`.',
        independent: 'حوّل `Pipes` component لاستخدام `computed()` لفلترة `items()` بـ `searchTerm()`.',
        hints: ['اقرأ `this.searchTerm().toLowerCase()` داخل `computed(() => ...)`.'],
        debuggingChallenge: 'تغيّر `effect` لكنه لم يلتقط قراءة Signal بعد `await` — لماذا؟',
        explainPrompt: 'اشرح كيف يتتبع Angular الاعتماديات داخل `computed()` تلقائياً.',
        connectionsPrompt: 'كيف يمهد Signals الطريق لـ Zoneless Angular؟',
      },
      references: [{ label: 'Angular Signals', url: 'https://angular.dev/guide/signals' }],
    },
  },
  {
    id: 'rxjs',
    title: 'RxJS & Async Streams',
    category: 'Reactivity & Data',
    level: 'intermediate',
    tooltip: 'البرمجة التفاعلية بالـ Observables، الـ Operators، الـ Higher-order Mapping، وإلغاء الاشتراكات.',
    subtopics: [
      { id: 'observables', label: 'Observables, Subjects & Lifecycle', tip: 'next, error, complete, Subject vs BehaviorSubject' },
      { id: 'operators', label: 'Operators & Higher-Order Mapping', tip: 'map, filter, switchMap, mergeMap, concatMap' },
      { id: 'cleanup', label: 'Error Handling & Cleanup', tip: 'catchError, takeUntilDestroyed(), AsyncPipe' },
    ],
    deepContent: {
      problem:
        'العمليات غير المتزامنة المتتالية (مثل البحث أثناء الكتابة `Search-as-you-type`) تعاني من Race Conditions إذا لم نلغِ الطلبات القديمة.',
      mentalModel:
        'الـ Observable هو "أنبوب أحداث عبر الزمن" لا يعمل إلا عند الاشتراك (`subscribe`)، والـ Operators تحوّل البيانات داخل الأنبوب.',
      behindTheScenes:
        '`switchMap` يلغي الـ Inner Observable السابق فور وصول قيمة جديدة (مما يلغي HTTP Request القديم تلقائياً). `takeUntilDestroyed()` يشترك في `DestroyRef` لإلغاء الاشتراك عند تدمير الكومبوننت ومنع Memory Leaks.',
      coreApis: [
        { name: 'switchMap / mergeMap / concatMap', purpose: 'إدارة Observables متداخلة.', example: 'search$.pipe(debounceTime(300), switchMap(q => api.search(q)))' },
        { name: 'takeUntilDestroyed()', purpose: 'إنهاء الاشتراك تلقائياً عند تدمير الكومبوننت.', example: 'obs$.pipe(takeUntilDestroyed()).subscribe(...)' },
      ],
      practicalScenario: 'مربع بحث في لوحة التحكم يستخدم `debounceTime(300)` + `distinctUntilChanged()` + `switchMap()` لجلب النتائج بدون إغراق السيرفر.',
      connections: ['مرتبط بـ HttpClient (كل طلب HTTP هو Observable).', 'مرتبط بـ Signals عبر `toSignal()`.'],
      commonMistakes: ['عمل Nested `subscribe()` داخل `subscribe()`.', 'نسيان إلغاء الاشتراك في Observables لا تنتهي مثل `Router.events`.'],
      tradeOffs: [
        {
          title: 'switchMap vs concatMap vs mergeMap',
          left: 'switchMap: يلغي القديم (للبحث).',
          right: 'concatMap: ينفذ بالترتيب (للحفظ المتسلسل). mergeMap: ينفذ بالتوازي.',
          whenToUse: 'اختر حسب سلوك الإلغاء أو الترتيب المطلوب.',
        },
      ],
      versionInfo: '`takeUntilDestroyed()` أُضيفت في Angular v16 (`@angular/core/rxjs-interop`).',
      practice: {
        guided: 'افهم كيف حوّلنا `route.paramMap` إلى Signal في `route-detail.ts`.',
        independent: 'اكتب pipeline بحث باستخدام `debounceTime` و`switchMap`.',
        hints: ['استخدم `toObservable(this.searchTerm).pipe(...)`.'],
        debuggingChallenge: 'طلب بحث قديم وصل متأخراً وغطى على النتيجة الجديدة — أي Operator يحلها؟',
        explainPrompt: 'اشرح الفرق بين Cold Observable وHot Observable (Subject).',
        connectionsPrompt: 'متى تفضل `toSignal()` على `AsyncPipe`؟',
      },
      references: [{ label: 'RxJS Interop', url: 'https://angular.dev/ecosystem/rxjs-interop' }],
    },
  },
  {
    id: 'http',
    title: 'HTTP & Data Access',
    category: 'Reactivity & Data',
    level: 'core',
    tooltip: 'التواصل مع الـ Backend عبر HttpClient، Functional Interceptors، ومعالجة الأخطاء.',
    subtopics: [
      { id: 'httpclient', label: 'HttpClient & provideHttpClient()', tip: 'GET/POST/PUT/DELETE مع Types' },
      { id: 'interceptors', label: 'Functional Interceptors', tip: 'إضافة Auth Token ومعالجة الأخطاء مركزياً' },
      { id: 'http-resource', label: 'httpResource()', tip: 'جلب البيانات التفاعلي المبني على Signals' },
    ],
    deepContent: {
      problem:
        'تكرار إضافة الـ Authorization Header ومعالجة أخطاء 401/500 في كل Service يسبب تكراراً وأخطاءً أمنية.',
      mentalModel:
        'الـ `HttpInterceptorFn` هو "نقطة تفتيش" يمر عبرها كل طلب HTTP قبل خروجه وكل استجابة عند عودتها.',
      behindTheScenes:
        'عند استدعاء `http.get<User[]>(url)`، لا يُرسل الطلب إلا عند الـ `subscribe`. يمر الطلب عبر سلسلة `withInterceptors([...])` بالترتيب، حيث يُنشأ `req.clone()` (لأن `HttpRequest` Immutable) لإضافة الـ Headers.',
      coreApis: [
        { name: 'provideHttpClient(withInterceptors([...]))', purpose: 'تفعيل HttpClient وربط Interceptors.', example: 'provideHttpClient(withInterceptors([authInterceptor]))' },
        { name: 'HttpInterceptorFn', purpose: 'تعديل الطلبات أو التقاط الأخطاء مركزياً.', example: 'return next(req.clone({ setHeaders: { Authorization: token } }));' },
      ],
      practicalScenario: 'إضافة JWT Token تلقائياً لكل طلب، وتوجيه المستخدم لصفحة الدخول عند استلام `401 Unauthorized`.',
      connections: ['مرتبط بـ RxJS (`catchError`, `retry`).', 'مرتبط بـ DI (`inject(AuthService)` داخل Interceptor).'],
      commonMistakes: ['تعديل `req` مباشرة بدون `req.clone()`.', 'نسيان `provideHttpClient()` في `app.config.ts`.'],
      tradeOffs: [
        {
          title: 'Functional Interceptors vs Class Interceptors',
          left: 'Functional: أبسط، يدعم `inject()`، ولا يحتاج `HTTP_INTERCEPTORS` token.',
          right: 'Class-based: النمط القديم.',
          whenToUse: 'استخدم Functional Interceptors في المشاريع الحديثة.',
        },
      ],
      versionInfo: '`provideHttpClient` وFunctional Interceptors من v15+؛ `httpResource` تجريبية في v19.2+.',
      practice: {
        guided: 'راجع `app.config.ts` وأضف `provideHttpClient()`.',
        independent: 'اكتب `errorInterceptor` يطبع رسالة خطأ موحدة عند فشل أي طلب.',
        hints: ['استخدم `next(req).pipe(catchError(err => ...))`.'],
        debuggingChallenge: 'استدعيت `this.http.post(...)` لكن لم يظهر أي طلب في Network Tab — لماذا؟',
        explainPrompt: 'لماذا كائن `HttpRequest` غير قابل للتعديل (Immutable) ونستخدم `req.clone()`؟',
        connectionsPrompt: 'كيف يتعاون Interceptor مع `AuthState`؟',
      },
      references: [{ label: 'Angular HttpClient', url: 'https://angular.dev/guide/http' }],
    },
  },
  {
    id: 'forms',
    title: 'Angular Forms',
    category: 'User Input & Validation',
    level: 'core',
    tooltip: 'بناء النماذج بـ Reactive Forms، Typed Forms، FormArray، Custom Validators، وControlValueAccessor.',
    subtopics: [
      { id: 'reactive', label: 'Reactive & Typed Forms', tip: 'FormGroup, FormControl, NonNullableFormBuilder' },
      { id: 'validation', label: 'Sync, Async & Custom Validators', tip: 'التحقق المتزامن وغير المتزامن' },
      { id: 'cva', label: 'FormArray & ControlValueAccessor', tip: 'حقول ديناميكية وعناصر إدخال مخصصة' },
    ],
    deepContent: {
      problem:
        'إدارة قيم الحقول، أخطاء التحقق، وحالة اللمس (`touched`/`dirty`) يدوياً تصبح مستحيلة في النماذج المعقدة.',
      mentalModel:
        'في Reactive Forms، نموذج البيانات (`FormGroup` / `FormControl`) يعيش في TypeScript وهو مصدر الحقيقة، والـ HTML يرتبط به عبر `formControlName`.',
      behindTheScenes:
        'يربط `FormControlDirective` عنصر الـ DOM بنموذج البيانات، ويشغل Validators مع كل تغيير. في Typed Forms، يضمن TypeScript نوع القيمة بدقة.',
      coreApis: [
        { name: 'FormGroup / FormControl / FormArray', purpose: 'هيكلة النماذج والتحقق منها.', example: 'email = new FormControl("", { nonNullable: true, validators: [Validators.email] });' },
        { name: 'ControlValueAccessor', purpose: 'جعل أي Custom Component يعمل مع `formControlName`.', example: 'implements ControlValueAccessor' },
      ],
      practicalScenario: 'نموذج تسجيل مستخدم مع التحقق من تطابق كلمة المرور (Cross-field Validator) والتحقق من توفر البريد عبر API (Async Validator).',
      connections: ['مرتبط بـ RxJS (`valueChanges`, `statusChanges`).', 'مرتبط بـ HTTP (إرسال النموذج وعرض أخطاء السيرفر).'],
      commonMistakes: ['نسيان استيراد `ReactiveFormsModule`.', 'الافتراض أن نجاح Client-side Validation يغني عن Backend Validation.'],
      tradeOffs: [
        {
          title: 'Reactive Forms vs Template-driven Forms',
          left: 'Reactive: أفضل للنماذج المعقدة، الاختبارات، والتحقق الديناميكي.',
          right: 'Template-driven: مناسب للنماذج البسيطة جداً.',
          whenToUse: 'استخدم Reactive Forms في نماذج الأعمال والـ Dashboards.',
        },
      ],
      versionInfo: 'Typed Forms من Angular v14+؛ Signal Forms قيد التطوير/الاستقرار في الإصدارات الحديثة.',
      practice: {
        guided: 'تذكر بنية `FormGroup` في `tasksProject`.',
        independent: 'أنشئ نموذج دخول بـ `FormGroup` و`Validators.required` و`Validators.email`.',
        hints: ['استورد `ReactiveFormsModule` في `imports` الخاصة بالكومبوننت.'],
        debuggingChallenge: 'عملت `form.reset()` فأصبحت القيم `null` بدل `""` — كيف تمنع ذلك؟',
        explainPrompt: 'اشرح متى نستخدم `FormArray` ومتى نحتاج `ControlValueAccessor`.',
        connectionsPrompt: 'كيف نربط `valueChanges` مع `toSignal()`؟',
      },
      references: [{ label: 'Reactive Forms', url: 'https://angular.dev/guide/forms/reactive-forms' }],
    },
  },
];
