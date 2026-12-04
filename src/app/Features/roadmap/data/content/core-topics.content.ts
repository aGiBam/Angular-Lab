import { TopicDeepContent } from '../../models/roadmap.model';

export const CORE_TOPICS_CONTENT: Record<string, TopicDeepContent> = {
  components: {
    topicId: 'components',
    title: 'Components & Templates',
    versionNote: 'Angular v22 (Stable): Signal-based input(), output(), model(), @if/@for/@switch.',
    problem:
      'قبل تقسيم الواجهة إلى Components مستقلة، كانت الصفحات الضخمة تخلط الـ HTML والمنطق والـ CSS في مكان واحد صعب الصيانة وإعادة الاستخدام.',
    mentalModel:
      'فكّر في الـ Component كـ "صندوق مستقل": يستقبل بيانات من الأب عبر input()، ويرسل أحداثًا للأب عبر output()، ويمكنه استقبال قالب حر عبر <ng-content />.',
    behindTheScenes:
      'أثناء الـ Compilation، يحوّل Angular Compiler الـ Template إلى تعليمات Ivy (ɵɵelementStart, ɵɵtextInterpolate). عند تغيير أي Signal مقروءة داخل الـ Template، يعيد Angular تحديث الجزء المتأثر فقط في الـ DOM.',
    coreApis: [
      {
        name: 'input() / output()',
        purpose: 'تواصل آمن ومكتوب بوضوح بين Parent وChild.',
        whenToUse: 'عند تمرير بيانات من الأب للابن أو إشعار الأب بحدث من الابن.',
        example: `title = input.required<string>();\nselected = output<string>();`,
      },
      {
        name: '<ng-content />',
        purpose: 'Content Projection لتمرير HTML من الأب داخل الابن.',
        whenToUse: 'عند بناء Wrapper Components مثل Cards أو Modals أو TopicLab.',
        example: `<div class="card"><ng-content /></div>`,
      },
    ],
    practicalScenario:
      'في لوحة تحكم (Admin Dashboard)، نستخدم TopicLab كـ Wrapper موحد يعرض عنوان الموضوع وقسم الملاحظات، بينما يتغير المحتوى الداخلي حسب كل صفحة.',
    connections: [
      'مرتبط بـ Change Detection: قراءة الـ Signals تحدد متى يتحدث الـ View.',
      'مرتبط بـ Directives: الـ Structural Directives تتحكم في رسم الـ Templates.',
    ],
    commonMistakes: [
      'استخدام <ng-content select="[attr]"> دون تمرير الـ attribute من الأب فيختفي المحتوى.',
      'تعديل الـ input مباشرة بدل استخدام output() أو model().',
    ],
    tradeOffs: [
      {
        comparison: 'input() vs model()',
        useA: 'input() + output() لتدفق بيانات أحادي الاتجاه واضح (One-way).',
        useB: 'model() عند الحاجة لـ Two-way binding بسيط مثل Custom Form Controls.',
      },
      {
        comparison: 'ng-template vs ng-container',
        useA: 'ng-template لتعريف قالب لا يُرسم إلا عند استدعائه.',
        useB: 'ng-container لتجميع عناصر بدون إضافة Tag جديد للـ DOM.',
      },
    ],
    practice: {
      guided: 'افتح Features/components وراقب كيف يمرر الأب title وHTML إلى ChildCard.',
      independent: 'أضف كارتًا رابعًا في components.html واستخدم @if لعرض رسالة خاصة عند اختياره.',
      debuggingChallenge: 'إذا لم يظهر المحتوى داخل <ng-content />، ما أول مكانين تفحصهما؟',
      explainIt: ['اشرح الفرق بين Content Projection وTemplate Outlet بأسلوبك.'],
    },
    references: [
      { label: 'Angular Docs — Components', url: 'https://angular.dev/guide/components' },
      { label: 'Angular.Love Roadmap', url: 'https://angular.love/roadmap' },
    ],
  },
  pipes: {
    topicId: 'pipes',
    title: 'Pipes',
    versionNote: 'Angular v22 (Stable): Standalone Pipes, Built-in & Custom @Pipe.',
    problem:
      'كتابة منطق تنسيق التواريخ والعملات أو قص النصوص داخل دوال في الكومبوننت يكرر الكود ويجعل الـ Template مزدحمًا، أو يعيد حساب القيم في كل Change Detection.',
    mentalModel:
      'الـ Pipe هي "مُحوّل عرض (Display Transformer)": تأخذ قيمة خام وتُرجع قيمة منسقة للعرض فقط دون تعديل البيانات الأصلية.',
    behindTheScenes:
      'الـ Pure Pipe (الافتراضي) تحتفظ بآخر مدخلات؛ ولا يعيد Angular استدعاء transform() إلا إذا تغيرت القيمة البدائية أو تغير الـ Reference الخاص بالـ Object/Array.',
    coreApis: [
      {
        name: '@Pipe({ name: "..." })',
        purpose: 'تعريف Custom Pipe قابلة للاستخدام في أي Template.',
        whenToUse: 'عند تكرار تنسيق مخصص مثل truncate أو timeAgo.',
        example: `transform(value: string, limit = 30): string { ... }`,
      },
    ],
    practicalScenario:
      'في جدول المنتجات أو المهام، نستخدم CurrencyPipe وDatePipe للتنسيق القياسي، وTruncatePipe لاختصار الوصف الطويل.',
    connections: [
      'مرتبط بـ Performance: الـ Pure Pipes تمنع إعادة الحساب غير الضروري.',
      'مرتبط بـ Signals: استخدام Immutable updates ([...list, item]) يضمن عمل الـ Pure Pipe.',
    ],
    commonMistakes: [
      'استخدام .push() على Array مع Pure Pipe ثم الاستغراب من عدم تحديث الـ UI.',
    ],
    tradeOffs: [
      {
        comparison: 'Pure Pipe vs computed()',
        useA: 'Pure Pipe لتنسيق العرض القابل لإعادة الاستخدام في عدة Templates.',
        useB: 'computed() لاشتقاق بيانات/فلترة خاصة بمنطق الكومبوننت نفسه.',
      },
    ],
    practice: {
      guided: 'افتح Features/pipes وجرّب البحث مع TruncatePipe.',
      independent: 'أنشئ Pipe جديدة باسم highlightSearch أو capitalize في Shared/pipes.',
      debuggingChallenge: 'لماذا لا تتحدث Pure Pipe عند تعديل خاصية داخل Object بدون تغيير الـ Reference؟',
      explainIt: ['اشرح الفرق بين Pure وImpure Pipe ومتى تتجنب Impure.'],
    },
    references: [
      { label: 'Angular Docs — Pipes', url: 'https://angular.dev/guide/templates/pipes' },
    ],
  },
  directives: {
    topicId: 'directives',
    title: 'Directives',
    versionNote: 'Angular v22 (Stable): Standalone Directives, host metadata, hostDirectives.',
    problem:
      'أحيانًا نريد إضافة سلوك مشترك (مثل Highlight عند الـ Hover أو Tooltip أو Permission check) لعناصر DOM مختلفة دون إنشاء Component جديد لكل عنصر.',
    mentalModel:
      'الـ Directive هي "سلوك مُلصق بعنصر موجود (Host Element)": لا تملك HTML خاصًا بها، بل تتحكم في العنصر الذي توضع عليه.',
    behindTheScenes:
      'عندما يجد Angular الـ selector الخاص بالـ Directive على عنصر، ينشئ instance منها ويربط مستمعي الأحداث والخصائص المعرفة في host metadata مباشرة بالـ Host Element.',
    coreApis: [
      {
        name: 'host: { ... }',
        purpose: 'ربط أحداث وخصائص العنصر المستضيف بطريقة حديثة بدون decorators إضافية.',
        whenToUse: 'بدل @HostListener و@HostBinding في الكود الجديد.',
        example: `host: { '(mouseenter)': 'isHovered.set(true)' }`,
      },
    ],
    practicalScenario:
      'تمييز الصفوف التفاعلية أو إخفاء أزرار الحذف بناءً على صلاحية المستخدم عبر Directive موحدة.',
    connections: [
      'مرتبط بـ Routing: routerLink وrouterLinkActive هما Directives جاهزة من Angular.',
    ],
    commonMistakes: [
      'وضع Directive على Component wrapper خارجي مثل <p-button> وتوقع تلوين الزر الداخلي رغم تغطيته بستايل المكتبة.',
    ],
    tradeOffs: [
      {
        comparison: 'host metadata vs @HostBinding/@HostListener',
        useA: 'host metadata في المشاريع الحديثة (أوضح وأقصر).',
        useB: '@HostBinding/@HostListener قد تقابلها في المشاريع القديمة.',
      },
    ],
    practice: {
      guided: 'افتح Features/directives وراقب عمل Highlight Directive.',
      independent: 'أضف Directive جديدة تغيّر الـ cursor أو تضيف border عند التركيز.',
      debuggingChallenge: 'لماذا لم يعمل appHighlight عندما كان الـ alias مكتوبًا بشكل خاطئ؟',
      explainIt: ['ما الفرق الجوهري بين Component وDirective؟'],
    },
    references: [
      { label: 'Angular Docs — Attribute Directives', url: 'https://angular.dev/guide/directives/attribute-directives' },
    ],
  },
  routing: {
    topicId: 'routing',
    title: 'Routing',
    versionNote: 'Angular v22 (Stable): Functional Guards (CanActivateFn), ResolveFn, loadComponent.',
    problem:
      'تطبيقات الـ SPA تعمل في صفحة واحدة، ونحتاج لتغيير العرض حسب الـ URL، وحماية الصفحات الحساسة، وتجهيز البيانات قبل العرض، وتحميل الصفحات كسولًا (Lazy Loading).',
    mentalModel:
      'الـ Router يعمل كـ "مراقب حركة": يقرأ الـ URL، يطابقه مع `routes`، يشغّل الـ Guards، ثم الـ Resolvers، ثم يرسم الكومبوننت داخل `<router-outlet />`.',
    behindTheScenes:
      'عند تغيير الـ URL، يمر الـ Router بـ Navigation Lifecycle: مطابقة المسار -> تنفيذ CanMatch/CanActivate -> تنفيذ Resolvers -> تفعيل الكومبوننت. إذا لم يتغير تعريف الـ Route (مثل /routing/1 إلى /routing/2)، يعيد Angular استخدام نفس الكومبوننت.',
    coreApis: [
      {
        name: 'CanActivateFn',
        purpose: 'حماية المسار قبل الدخول.',
        whenToUse: 'التحقق من تسجيل الدخول أو الصلاحيات.',
        example: `export const authGuard: CanActivateFn = () => canAccess() ? true : router.createUrlTree(['/']);`,
      },
      {
        name: 'ResolveFn<T>',
        purpose: 'جلب البيانات قبل تفعيل الـ Route.',
        whenToUse: 'عندما يجب أن تكون البيانات جاهزة قبل رسم الصفحة.',
        example: `export const itemResolver: ResolveFn<string> = (route) => route.paramMap.get('id') ?? '';`,
      },
    ],
    practicalScenario:
      'في لوحة التحكم، نستخدم Nested Routes لعرض تفاصيل عنصر (/routing/:id) داخل الصفحة الرئيسية، مع Guard يتحكم في الصلاحية.',
    connections: [
      'مرتبط بـ Signals: استخدام toSignal(route.paramMap) يحدّث الواجهة تلقائيًا عند تغير :id.',
    ],
    commonMistakes: [
      'قراءة route.snapshot.paramMap مرة واحدة فقط، فلا تتحدث عند الانتقال من /routing/1 إلى /routing/2.',
    ],
    tradeOffs: [
      {
        comparison: 'CanActivate vs CanMatch',
        useA: 'CanActivate لمنع الدخول وإعادة التوجيه.',
        useB: 'CanMatch لتخطي الـ Route تمامًا ومطابقة route آخر بنفس المسار.',
      },
    ],
    practice: {
      guided: 'افتح Features/routing-lab وجرّب Toggle Guard مع التنقل بين العناصر.',
      independent: 'عدّل routingLabGuard ليعيد UrlTree إلى /pipes بدل false عند المنع.',
      debuggingChallenge: 'لماذا لا يُعاد تشغيل ngOnInit عند الانتقال من /routing/1 إلى /routing/2؟',
      explainIt: ['رتب خطوات Navigation Lifecycle من لحظة الضغط على routerLink حتى رسم الصفحة.'],
    },
    references: [
      { label: 'Angular Docs — Routing', url: 'https://angular.dev/guide/routing' },
    ],
  },
};
