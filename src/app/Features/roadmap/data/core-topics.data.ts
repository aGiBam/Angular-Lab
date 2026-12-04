import { RoadmapTopic } from '../models/roadmap.model';

export const CORE_TOPICS: RoadmapTopic[] = [
  {
    id: 'components',
    title: 'Components',
    category: 'Core Building Blocks',
    level: 'core',
    labRoute: '/components',
    tooltip:
      'بناء واجهة التطبيق وتقسيمها إلى أجزاء مستقلة قابلة لإعادة الاستخدام، مع تحديد طرق التواصل وتركيب الـ Templates.',
    subtopics: [
      { id: 'communication', label: 'Inputs / Outputs / model()', tip: 'تواصل Parent-Child بـ input(), output(), و model()' },
      { id: 'projection', label: 'Content Projection', tip: 'تمرير HTML من الأب للابن عبر <ng-content />' },
      { id: 'templates', label: 'TemplateRef & ngTemplateOutlet', tip: 'قوالب قابلة لإعادة الاستخدام مع Context ($implicit)' },
      { id: 'control-flow', label: 'Control Flow (@if, @for, @switch)', tip: 'التحكم في العرض مع track للأداء' },
      { id: 'lifecycle', label: 'Lifecycle & Change Detection', tip: 'دورة حياة الكومبوننت وتحديث الـ View' },
      { id: 'styling', label: 'Styling & View Encapsulation', tip: 'Sass, Angular Material, Emulated vs None' },
      { id: 'dynamic', label: 'Dynamic Components', tip: 'إنشاء Components برمجياً وقت التشغيل' },
    ],
    deepContent: {
      problem:
        'قبل الـ Component-based architecture، كانت الواجهات تُبنى كصفحات HTML ضخمة متشابكة مع جافاسكربت عالمي، مما يجعل إعادة الاستخدام، عزل الـ CSS، وتتبع مصدر تغيّر البيانات صعباً جداً.',
      mentalModel:
        'فكّر في الـ Component كـ "وحدة مستقلة لها عقد (Contract)": تستقبل بيانات عبر `input()`، تُصدر أحداثاً عبر `output()`، وتتحكم في شجرة DOM خاصة بها (View). الأب يمرر البيانات للأسفل والابن يبلغ بالأحداث للأعلى.',
      behindTheScenes:
        'أثناء الـ Compilation، يحوّل Angular Compiler (Ivy) الـ Template إلى تعليمات DOM منخفضة المستوى (`ɵɵelementStart`, `ɵɵtextInterpolate`). عند تغيّر Signal مقروءة في الـ Template، يعلّم Angular الـ View كـ dirty ويعيد فحص التعبيرات المرتبطة فقط دون إعادة بناء الـ DOM بالكامل. الـ View Encapsulation يضيف attributes فريدة (`_ngcontent-...`) لعزل الـ CSS.',
      coreApis: [
        {
          name: 'input() / input.required()',
          purpose: 'استقبال بيانات من الـ Parent كـ Signal للقراءة فقط.',
          example: 'title = input.required<string>();',
        },
        {
          name: 'output()',
          purpose: 'إرسال أحداث من الـ Child إلى الـ Parent.',
          example: 'selected = output<string>();',
        },
        {
          name: 'model()',
          purpose: 'Two-way binding مبني على Signals بين الأب والابن.',
          example: 'checked = model(false);',
        },
        {
          name: '<ng-content /> & ngTemplateOutlet',
          purpose: 'تمرير محتوى حر أو قوالب قابلة لإعادة الاستخدام مع Context ($implicit).',
          example: '<ng-container *ngTemplateOutlet="tpl; context: { $implicit: user }" />',
        },
      ],
      practicalScenario:
        'في Admin Dashboard، تبني `DataCard` تستقبل `title = input.required<string>()`، وتعرض محتوى متغير عبر `<ng-content />`، وتصدر حدث `actionClicked = output<void>()` عند الضغط على زر الإجراء.',
      connections: [
        'مرتبط بـ Signals في إدارة الحالة الداخلية والـ Inputs.',
        'مرتبط بـ Change Detection في متى وكيف يُعاد رسم الـ Template.',
        'مرتبط بـ Directives في تعديل سلوك العناصر داخل الـ Template.',
      ],
      commonMistakes: [
        'نسيان `track` في `@for` أو استخدام قيمة غير فريدة مما يسبب إعادة رسم خاطئة للـ DOM.',
        'استدعاء دوال ثقيلة داخل الـ Template فتُنفذ مع كل Change Detection cycle.',
        'استخدام `select` في `<ng-content>` دون وضع الـ attribute المطابق في الأب.',
      ],
      tradeOffs: [
        {
          title: 'input() vs model()',
          left: 'input() للقراءة فقط (Unidirectional data flow).',
          right: 'model() يسمح للابن بتعديل القيمة وإبلاغ الأب تلقائياً (Two-way).',
          whenToUse: 'استخدم `input()` كافتراضي، و`model()` فقط لعناصر مثل Custom Toggle أو Input.',
        },
      ],
      versionInfo: 'Angular v17+ قدّم `@if/@for` و`input()/output()` (Stable في v19-v22). المشاريع القديمة تستخدم `@Input()/@Output()` و`*ngIf/*ngFor`.',
      practice: {
        guided: 'أنشئ `UserCard` تستقبل `user` بـ `input.required()` وتُصدر `delete` بـ `output<number>()`.',
        independent: 'ابنِ `Tabs` component تستخدم `ng-template` و`ngTemplateOutlet` لعرض محتوى كل Tab ديناميكياً.',
        hints: [
          'استخدم `TemplateRef` مع `@ContentChild` أو `contentChild()` لالتقاط القالب.',
          'مرر `{ $implicit: activeTab() }` كـ context للـ `ngTemplateOutlet`.',
        ],
        debuggingChallenge: 'كومبوننت يعرض `<ng-content select="[header]" />` لكن المحتوى لا يظهر — ما السبب؟',
        explainPrompt: 'اشرح الفرق بين `ng-content` و`ngTemplateOutlet` ولماذا نحتاج `$implicit`.',
        connectionsPrompt: 'كيف يؤثر استخدام `input()` (Signal) على Change Detection مقارنة بـ `@Input()` التقليدي؟',
      },
      references: [
        { label: 'Angular Components Guide', url: 'https://angular.dev/guide/components' },
        { label: 'Angular Content Projection', url: 'https://angular.dev/guide/components/content-projection' },
      ],
    },
  },
  {
    id: 'modules',
    title: 'Modules (NgModules)',
    category: 'Core Building Blocks',
    level: 'optional',
    tooltip: 'تنظيم التطبيقات القديمة عبر NgModules ومقارنتها بـ Standalone Architecture الحديثة.',
    subtopics: [
      { id: 'ngmodule', label: 'NgModule Anatomy', tip: 'declarations, imports, exports, providers' },
      { id: 'standalone-diff', label: 'NgModules vs Standalone', tip: 'لماذا انتقل Angular إلى Standalone؟' },
    ],
    deepContent: {
      problem:
        'في Angular قبل v14، لم يكن ممكناً استخدام Component أو Pipe دون تسجيله داخل `NgModule`، مما سبب boilerplate كبيراً وصعوبة في Tree-shaking وLazy Loading على مستوى الـ Component.',
      mentalModel:
        'الـ `NgModule` كان يعمل كـ "صندوق تجميع" يحدد: ما الذي يملكه (`declarations`)، ما الذي يحتاجه (`imports`)، وما الذي يشاركه (`exports`). في Standalone، كل Component يعلن عن `imports` الخاصة به مباشرة.',
      behindTheScenes:
        'الـ Compiler يبني Compilation Scope لكل Component. في NgModules، يأخذ الـ Scope من الـ Module الحاوي. في Standalone (الافتراضي في Angular v19-v22)، يأخذ الـ Scope مباشرة من مصفوفة `imports` داخل `@Component`.',
      coreApis: [
        {
          name: '@NgModule({ declarations, imports, exports })',
          purpose: 'تجميع Components/Pipes/Directives في المشاريع القديمة.',
          example: '@NgModule({ declarations: [OldCard], exports: [OldCard] })',
        },
        {
          name: 'Standalone Component',
          purpose: 'استقلالية الكومبوننت بدون NgModule (افتراضي في Angular 19+).',
          example: '@Component({ imports: [RouterLink], ... })',
        },
      ],
      practicalScenario:
        'عند صيانة مشروع شركة قديم (Angular 12-15)، ستجد `SharedModule` يصدّر Pipes وComponents. في المشاريع الجديدة (v22)، تستورد ما تحتاجه مباشرة في `imports` كل Component.',
      connections: [
        'مرتبط بـ Lazy Loading في Routing (`loadComponent` vs `loadChildren`).',
        'مرتبط بـ Dependency Injection (`providers` على مستوى الـ Module vs `EnvironmentInjector`).',
      ],
      commonMistakes: [
        'إعلان نفس الـ Component في أكثر من `NgModule`.',
        'استيراد `CommonModule` بالكامل في Standalone Component بدل استيراد `DatePipe` أو `CurrencyPipe` فقط.',
      ],
      tradeOffs: [
        {
          title: 'Standalone vs NgModules',
          left: 'Standalone: أسرع في الـ Tree-shaking، أقل boilerplate، وأسهل في Lazy Loading.',
          right: 'NgModules: موجودة في المشاريع القديمة أو عند تجميع مكتبات legacy.',
          whenToUse: 'استخدم Standalone دائماً في المشاريع الجديدة.',
        },
      ],
      versionInfo: 'Standalone أصبح Stable في v15 والافتراضي في v19+.',
      practice: {
        guided: 'افحص `app.ts` و`app.config.ts` ولاحظ غياب `AppModule`.',
        independent: 'حوّل Component قديم يعتمد على `CommonModule` لاستيراد `DatePipe` فقط.',
        hints: ['احذف `CommonModule` من `imports` وأضف `DatePipe` مكانه.'],
        debuggingChallenge: 'خطأ: `Component X is standalone, and cannot be declared in an NgModule` — كيف تحله؟',
        explainPrompt: 'اشرح لماذا يقلل Standalone حجم الـ Bundle مقارنة بـ NgModules.',
        connectionsPrompt: 'كيف تغيّر `provideRouter(routes)` مكان `RouterModule.forRoot(routes)`؟',
      },
      references: [
        { label: 'Standalone Components', url: 'https://angular.dev/guide/components/importing' },
      ],
    },
  },
  {
    id: 'pipes',
    title: 'Pipes',
    category: 'Core Building Blocks',
    level: 'core',
    labRoute: '/pipes',
    tooltip: 'تحويل وتنسيق البيانات أثناء عرضها في الـ Template دون تغيير البيانات الأصلية، مع فهم Pure vs Impure.',
    subtopics: [
      { id: 'builtin-pipes', label: 'Built-in Pipes', tip: 'DatePipe, CurrencyPipe, UpperCasePipe, AsyncPipe' },
      { id: 'custom-pipes', label: 'Custom Pipes (@Pipe)', tip: 'فصل منطق التنسيق عن الـ Template' },
      { id: 'pure-impure', label: 'Pure vs Impure Pipes', tip: 'متى يعيد Angular تنفيذ الـ Pipe؟ (Reference vs Mutation)' },
    ],
    deepContent: {
      problem:
        'عرض التواريخ، العملات، أو النصوص الطويلة مباشرة في الـ Template يلوّث الكومبوننت بدوال تنسيق متكررة، واستدعاء دوال عادية في الـ Template يعيد تنفيذها مع كل Change Detection.',
      mentalModel:
        'الـ Pipe هي "مرشّح عرض (Display Filter)": تأخذ قيمة خام، تحوّلها للعرض فقط، ولا تعدّل الـ Signal أو المتغير الأصلي.',
      behindTheScenes:
        'الـ **Pure Pipe** (الافتراضي `pure: true`) تُخزّن آخر مدخلات ومخرجات (Memoization). لا يعيد Angular استدعاء `transform()` إلا إذا تغيّر **الـ Reference** للمدخل (أو تغيّرت القيمة الأولية). أما `pure: false` (Impure) فتُنفذ في كل Change Detection cycle.',
      coreApis: [
        {
          name: '@Pipe({ name: "truncate" })',
          purpose: 'تعريف Pipe مخصصة تنفذ `PipeTransform`.',
          example: 'transform(value: string, limit = 30): string { ... }',
        },
        {
          name: 'DatePipe / CurrencyPipe / AsyncPipe',
          purpose: 'Pipes جاهزة لتنسيق التواريخ والعملات والاشتراك في Observables.',
          example: '{{ price | currency:"USD" }}',
        },
      ],
      practicalScenario:
        'في جدول طلبات (Requests Table)، نعرض `createdAt | date:"mediumDate"`، `total | currency`، و`notes | truncate:40` دون تعديل كائن الطلب القادم من الـ API.',
      connections: [
        'مرتبط بـ Performance & Change Detection لأن Pure Pipes تمنع الحسابات المتكررة.',
        'مرتبط بـ Signals: استخدام `.update(list => [...list, item])` يغير الـ Reference فتعمل Pure Pipe.',
      ],
      commonMistakes: [
        'عمل `.push()` على Array وتوقع أن Pure Pipe ستكتشف التغيير.',
        'إنشاء `pure: false` بدون ضرورة مما يضرب الأداء.',
      ],
      tradeOffs: [
        {
          title: 'Pure Pipe vs Method in Template vs computed()',
          left: 'Pure Pipe: ممتازة لتنسيق متكرر عبر عدة Components.',
          right: 'computed(): أفضل لحسابات/فلترة مرتبطة بـ Signals داخل نفس الكومبوننت.',
          whenToUse: 'تجنب استدعاء دوال عادية في الـ Template؛ استخدم Pure Pipe أو `computed()`.',
        },
      ],
      versionInfo: 'Pipes موجودة منذ Angular 2 وStandalone Pipes مدعومة من v15+.',
      practice: {
        guided: 'افتح `Shared/pipes/truncate-pipe.ts` ولاحظ التعامل مع `null | undefined`.',
        independent: 'أنشئ `TimeAgoPipe` تحوّل التاريخ إلى "منذ X دقيقة/ساعة".',
        hints: ['احسب الفرق بالمللي ثانية بين `Date.now()` و`new Date(value).getTime()`.'],
        debuggingChallenge: 'أضفت عنصر لـ Array بـ `.push()` لكن `FilterPipe` لم تتحدث — لماذا؟',
        explainPrompt: 'اشرح لماذا Pure Pipe أسرع من استدعاء Method في الـ Template.',
        connectionsPrompt: 'كيف يرتبط `AsyncPipe` بإدارة الاشتراكات (Subscription Cleanup) في RxJS؟',
      },
      references: [
        { label: 'Angular Pipes Guide', url: 'https://angular.dev/guide/templates/pipes' },
      ],
    },
  },
  {
    id: 'directives',
    title: 'Directives',
    category: 'Core Building Blocks',
    level: 'core',
    labRoute: '/directives',
    tooltip: 'إضافة سلوك أو تغيير خصائص عناصر الـ DOM دون إنشاء Component جديد، مع host metadata وHost Directives.',
    subtopics: [
      { id: 'attribute', label: 'Attribute Directives', tip: 'تعديل سلوك/ستايل عنصر موجود عبر host metadata' },
      { id: 'host-binding', label: 'host vs HostBinding/HostListener', tip: 'ربط خصائص وأحداث الـ Host Element' },
      { id: 'host-directives', label: 'Host Directives (Composition)', tip: 'دمج Directives جاهزة داخل Component/Directive' },
      { id: 'directive-inputs', label: 'Directive Inputs & Aliases', tip: 'استقبال قيم عبر input() مع alias' },
    ],
    deepContent: {
      problem:
        'أحياناً تريد إضافة سلوك مشترك (مثل Highlight عند الـ hover، منع النقرات المزدوجة، أو التحقق من الصلاحيات) لعناصر HTML مختلفة (`<button>`, `<div>`, `<a>`) دون تغليفها بـ Component جديد.',
      mentalModel:
        'الـ Directive هي "سلوك بلا قالب (Behavior without Template)" يلتصق بـ Host Element موجود بالفعل في الـ DOM.',
      behindTheScenes:
        'عندما يرى Angular Compiler الـ `selector` الخاص بالـ Directive (مثل `[appHighlight]`)، ينشئ instance من الـ Directive ويربطه بـ `ElementRef` الخاص بالعنصر المستضيف، ويربط مستمعي الأحداث (`host`) مباشرة أثناء إنشاء الـ View.',
      coreApis: [
        {
          name: '@Directive({ selector, host })',
          purpose: 'تعريف Directive وربط أحداث وخصائص الـ Host Element.',
          example: "host: { '(mouseenter)': 'onEnter()', '[style.backgroundColor]': 'bg()' }",
        },
        {
          name: 'hostDirectives',
          purpose: 'تركيب وإعادة استخدام سلوك Directive أخرى داخل Component أو Directive.',
          example: 'hostDirectives: [{ directive: Highlight, inputs: ["appHighlight: color"] }]',
        },
      ],
      practicalScenario:
        'في لوحة تحكم، ننشئ `HasPermissionDirective` تخفي أو تعطل أزرار الحذف بناءً على صلاحيات المستخدم، أو `DisableOnSubmitDirective` تمنع إرسال الفورم مرتين.',
      connections: [
        'مرتبط بـ Components في `hostDirectives` لإعادة استخدام السلوك.',
        'مرتبط بـ Dependency Injection عبر `inject(ElementRef)` وخدمات الصلاحيات.',
      ],
      commonMistakes: [
        'نسيان تطابق الـ `alias` في `input(..., { alias: "appHighlight" })` مع الـ `selector`.',
        'استخدام `@HostBinding`/`@HostListener` في كود جديد بدل `host` metadata الموصى بها.',
      ],
      tradeOffs: [
        {
          title: 'host metadata vs @HostBinding/@HostListener',
          left: 'host metadata: الطريقة الرسمية الموصى بها في Modern Angular (أوضح وأفضل للـ static analysis).',
          right: '@HostBinding/@HostListener: موجودة في المشاريع القديمة.',
          whenToUse: 'استخدم `host` في `@Directive` و`@Component` دائماً في المشاريع الجديدة.',
        },
      ],
      versionInfo: '`hostDirectives` أُضيفت في Angular v15 (Stable).',
      practice: {
        guided: 'افحص `Shared/directives/highlight.ts` ولاحظ استخدام `host` و`alias`.',
        independent: 'أنشئ `CopyOnClickDirective` تنسخ نص العنصر للـ Clipboard عند الضغط وتعرض تنبيهاً.',
        hints: ['استخدم `navigator.clipboard.writeText(...)` داخل دالة مربوطة بـ `(click)` في `host`.'],
        debuggingChallenge: 'وضعت `appHighlight="red"` على `<p>` لكن اللون بقي أزرق — أين تبحث أولاً؟',
        explainPrompt: 'اشرح كيف تحل `hostDirectives` مشكلة الوراثة المتعددة (Multiple Inheritance) في Angular.',
        connectionsPrompt: 'ما العلاقة بين Structural Directives و`<ng-template>`؟',
      },
      references: [
        { label: 'Attribute Directives', url: 'https://angular.dev/guide/directives/attribute-directives' },
        { label: 'Directive Composition', url: 'https://angular.dev/guide/directives/directive-composition-api' },
      ],
    },
  },
  {
    id: 'routing',
    title: 'Routing',
    category: 'Navigation & Architecture',
    level: 'core',
    labRoute: '/routing',
    tooltip: 'إدارة التنقل، حماية المسارات بـ Guards، تجهيز البيانات بـ Resolvers، وتنظيم Nested Routes.',
    subtopics: [
      { id: 'config', label: 'Configuration & Lazy Loading', tip: 'Routes array + loadComponent + children' },
      { id: 'guards', label: 'Functional Guards (CanActivate, CanMatch)', tip: 'boolean, UrlTree, RedirectCommand' },
      { id: 'resolvers', label: 'Resolvers (ResolveFn)', tip: 'تحميل البيانات قبل تفعيل الـ Route' },
      { id: 'links', label: 'routerLink & routerLinkActive', tip: 'التنقل النسبي وتمييز الرابط النشط' },
      { id: 'outlets', label: 'Router Outlets & Nested Routes', tip: 'عرض child routes وwithComponentInputBinding()' },
    ],
    deepContent: {
      problem:
        'في تطبيقات SPA، نحتاج لتغيير الواجهة مع تغيّر الـ URL دون إعادة تحميل الصفحة، مع حماية الصفحات الخاصة، تحميل الكود عند الحاجة فقط (Lazy Loading)، وتجهيز البيانات قبل العرض.',
      mentalModel:
        'الـ Router يعمل كـ "خط أنابيب (Navigation Pipeline)": يطابق الـ URL مع `Routes` (First-match wins) ← يفحص الـ Guards ← يشغّل الـ Resolvers ← يرسم الـ Component داخل `<router-outlet />`.',
      behindTheScenes:
        'عند حدوث Navigation، ينشئ Angular شجرة `ActivatedRouteSnapshot`. إذا رجع Guard قيمة `false` يتوقف المسار؛ إذا رجع `UrlTree` أو `RedirectCommand` يبدأ تحويلاً جديداً. عند الانتقال من `/routing/1` إلى `/routing/2`، يعيد Angular استخدام نفس الـ `RouteDetail` instance، لذا نعتمد على `toSignal(route.paramMap)` أو `withComponentInputBinding()`.',
      coreApis: [
        {
          name: 'CanActivateFn / CanMatchFn',
          purpose: 'التحكم في السماح بالدخول أو مطابقة الـ Route أصلاً.',
          example: 'export const authGuard: CanActivateFn = () => inject(Auth).isLoggedIn();',
        },
        {
          name: 'ResolveFn<T>',
          purpose: 'جلب البيانات قبل تفعيل الـ Route.',
          example: 'resolve: { itemData: routingLabResolver }',
        },
        {
          name: 'withComponentInputBinding()',
          purpose: 'ربط route params وquery params وresolved data مباشرة بـ `input()` في الكومبوننت.',
          example: 'provideRouter(routes, withComponentInputBinding())',
        },
      ],
      practicalScenario:
        'في Admin Dashboard، مسار `/users/:id` محمي بـ `authGuard`، يجهز بيانات المستخدم عبر `userResolver`، ويعرض تبويبات فرعية (`/users/:id/orders`) عبر Nested `<router-outlet />`.',
      connections: [
        'مرتبط بـ Dependency Injection لأن Functional Guards/Resolvers تعمل داخل Injection Context (`inject()`).',
        'مرتبط بـ RxJS لأن `Router.events` و`ActivatedRoute.paramMap` هي Observables.',
      ],
      commonMistakes: [
        'قراءة `route.snapshot.paramMap` لمرة واحدة فتفشل عند تغيّر `:id` في نفس الكومبوننت.',
        'وضع مسار `**` (Wildcard) في بداية مصفوفة `routes` فيبتلع كل المسارات.',
      ],
      tradeOffs: [
        {
          title: 'CanActivate vs CanMatch',
          left: 'CanActivate: يمنع الدخول بعد مطابقة الـ Route.',
          right: 'CanMatch: يمنع مطابقة الـ Route أصلاً (مفيد لعرض واجهة مختلفة لنفس الـ URL حسب الصلاحية).',
          whenToUse: 'استخدم `CanMatch` عندما تملك مسارين بنفس الـ `path` لـ roles مختلفة.',
        },
      ],
      versionInfo: 'Functional Guards/Resolvers و`withComponentInputBinding()` قُدمت في Angular v15-v16 (Stable).',
      practice: {
        guided: 'جرّب Toggle Guard في `/routing` ولاحظ كيف يمنع فتح `/routing/1`.',
        independent: 'عدّل `routingLabGuard` ليرجع `inject(Router).createUrlTree(["/pipes"])` عند المنع.',
        hints: ['استورد `Router` و`inject` من `@angular/router` و`@angular/core`.'],
        debuggingChallenge: 'انتقلت من `/users/1` إلى `/users/2` لكن الاسم بقي كما هو — ما السبب؟',
        explainPrompt: 'اشرح ترتيب تنفيذ: Route Matching → Guards → Resolvers → Component Render.',
        connectionsPrompt: 'لماذا نستطيع استخدام `inject()` داخل `CanActivateFn` مباشرة؟',
      },
      references: [
        { label: 'Angular Routing Guide', url: 'https://angular.dev/guide/routing' },
      ],
    },
  },
];
