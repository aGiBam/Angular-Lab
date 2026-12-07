# Angular Routing & Runtime Configuration Reference

مرجع عملي مختصر يشرح البنية الكاملة للـ Routing Lab في المشروع، وكيف ترتبط مفاهيم Angular 22 Router والـ Runtime Configuration ببعضها.

---

## 1. End-to-End Architecture & Workflow

```mermaid
flowchart LR
  Boot["App Bootstrap"] --> Init["provideAppInitializer (ConfigService.loadConfig)"]
  Init --> Router["provideRouter (withComponentInputBinding + withViewTransitions)"]
  Router --> Nav["RouterLink / Router.navigate"]
  Nav --> Match["Route Matching + CanMatchFn"]
  Match --> Guards["CanActivateFn / CanActivateChildFn"]
  Guards --> Resolve["ResolveFn (userResolver)"]
  Resolve --> Outlet["RouterOutlet Activate Component"]
  Outlet --> Leave["CanDeactivateFn on Leave"]
```

- **Root Config:** `src/app/app.config.ts`
- **Root Routes:** `src/app/app.routes.ts`
- **SSR Routes:** `src/app/app.routes.server.ts`
- **Feature Routes:** `src/app/Features/routing-playground/routing-playground.routes.ts`

---

## 2. Angular Router Configuration (`app.config.ts`)

### `provideRouter()` & DI
- دالة `provideRouter(routes, ...features)` بتسجل الـ `Router`, `ActivatedRoute`, وميزات الـ Router في الـ root `EnvironmentInjector` مرة واحدة فقط.
- **ممنوع** تكرار `provideRouter()` في أكتر من مكان.

### `withComponentInputBinding()`
- **الملف:** `src/app/Features/routing-playground/router-config/input-binding-demo.ts`
- **الفكرة:** بيربط مصادر الـ Route مباشرة بـ `input()` / `input.required()` داخل الـ routed component بدل قراءة `ActivatedRoute` يدوياً.
- **الترتيب (Precedence) من الأعلى للأقل في Angular 22:**
  1. `route.data` (Static `data` + `resolve` data — والـ `resolve` بيكتب فوق الـ static `data` لو نفس المفتاح).
  2. Path Parameters (`:itemId`) و Matrix Parameters (`;mode=compact`).
  3. Query Parameters (`?tab=metrics`).
- **ملاحظات مهمة:**
  - الـ Router دايماً بيبعت القيم كـ `string`؛ لو محتاج `number` استخدم `transform` على الـ `input()`.
  - لو مفيش قيمة مطابقة في الـ Route، الـ optional `input('default')` بيفضل بقيمته الافتراضية.
  - الفرق عن Parent-to-Child Input Binding العادي: هنا الـ Router هو اللي بيمرر القيم من الـ `ActivatedRouteSnapshot` مش parent template.

### `withViewTransitions()`
- **الملفات:** `src/app/app.config.ts`, `src/styles.scss`
- بيستخدم Browser View Transitions API (`document.startViewTransition`) وقت التنقل بين الـ routes.
- المتصفحات غير الداعمة بتعمل fallback تلقائي للتبديل الفوري بدون أخطاء.

### Initial Navigation Modes
- `enabledNonBlocking` (الافتراضي): التطبيق يبدأ فوراً بدون انتظار الـ initial navigation.
- `withEnabledBlockingInitialNavigation()`: ينتظر اكتمال الـ initial navigation والـ guards والـ resolvers قبل إتمام الـ bootstrap (تأثير مباشر على توقيت `provideAppInitializer`).
- `withDisabledInitialNavigation()`: يوقف الـ navigation التلقائي عند البداية (مفيد في حالات خاصة مثل micro-frontends).

---

## 3. External & Runtime Configuration

### Build-time vs Runtime
- **Build-time (`environment.ts` + `fileReplacements`):** القيم بتتدمج جوه الـ JS bundle وقت الـ `ng build`. أي تغيير محتاج build جديد.
- **Runtime (`public/config.json`):** ملف JSON خارجي بيتحمل وقت تشغيل التطبيق، فنفس الـ build يشتغل على dev / staging / prod بمجرد تغيير `config.json`.

### `provideAppInitializer()` vs Legacy `APP_INITIALIZER`
- **تاريخياً:** كنا نستخدم `InjectionToken` الـ `APP_INITIALIZER` مع `multi: true`, `useFactory`, و`deps` (وهو الآن deprecated).
- **الطريقة الحديثة في Angular 22:**
  ```ts
  provideAppInitializer(() => {
    const configService = inject(ConfigService);
    return configService.loadConfig();
  })
  ```
- **قواعد حرجة:**
  - لازم الـ initializer **يرجع** الـ `Observable` أو `Promise`؛ لو بدأت HTTP request وما رجعتوش، Angular مش هيستناه.
  - `HttpClient` بيرجع cold `Observable`، وAngular بيشترك فيه وينتظر اكتماله (`complete`).
  - **ممنوع** ترجع `BehaviorSubject` مفتوح لا يكتمل (infinite) مباشرة من الـ initializer، وإلا التطبيق هيفضل معلق للأبد.
  - لو عندك أكتر من initializer معتمدين على بعض، نسّقهم صراحةً (مثلاً بـ `switchMap` داخل initializer واحد) لأن الـ initializers المستقلة بتشتغل بالتوازي.

### Runtime Validation & Failure Strategy
- **الملفات:** `config/app-config.model.ts`, `config/config.service.ts`
- الـ TypeScript generic `http.get<AppRuntimeConfig>()` **لا يتحقق** من شكل الـ JSON وقت التشغيل.
- لو `zod` متثبت تقدر تستخدم `schema.safeParse(raw)` و`z.infer<typeof schema>`. هنا لم نضف مكتبات، فاستخدمنا runtime type guard (`validateAppConfig`).
- **سياسة الفشل:** لو الملف مفقود (404) أو الـ JSON غير صالح، الـ `catchError` بيرجع `DEFAULT_APP_CONFIG` مع إظهار رسالة الخطأ في الـ UI بدل انهيار التطبيق.

### SSR, Prerendering & HTTP Interceptor Cycle
- **SSR:** على السيرفر (`!isPlatformBrowser(platformId)`), `ConfigService` بيرجع `DEFAULT_APP_CONFIG` فوراً لأن طلب `/config.json` كـ relative URL بيفشل على Node أثناء الـ prerendering. في المتصفح بيحمل `/config.json` الفعلي. (في الإنتاج مع SSR ديناميكي يمكن استخدام `REQUEST` context أو قراءة الملف على السيرفر).
- **Interceptor Cycle:** لو عندك Interceptor بيعتمد على `ConfigService` لإضافة `apiBaseUrl`، لازم طلب `config.json` يتخطى الـ Interceptor ده باستخدام `HttpContextToken` (`BYPASS_API_BASE_URL`) لتجنب dependency loop.
- **مفاهيم إضافية من المقالات:**
  - `Observable` vs `BehaviorSubject`: لو خدمة بتخزن الـ config في `BehaviorSubject(null)`، استخدم `filter(Boolean)` + `take(1)` أو `first()` عند الانتظار، وفرق بين القيمة الابتدائية (`null`) وحالة التحميل الفعلية حتى لا تُعامل قيمة fallback كأنها config محمّل.
  - Shallow merge (`{ ...DEFAULT, ...raw }`) لا يدمج الكائنات المتداخلة مثل `features`، لذلك ندمج `features` صراحةً.
  - `PLATFORM_INITIALIZER` بيعمل تهيئة على مستوى الـ platform قبل الـ app، وغالباً نستبدله بـ `provideAppInitializer` أو `ENVIRONMENT_INITIALIZER`.

---

## 4. Route Guards (`guards-resolvers/guards/`)

| Guard Type | File | Purpose | Return Types |
| :--- | :--- | :--- | :--- |
| `CanActivateFn` | `auth.guard.ts` | حماية المسار وتحويل غير المسجل لـ `login` مع `returnUrl` | `boolean \| UrlTree \| RedirectCommand \| Observable \| Promise` |
| `CanActivateChildFn` | `admin-child.guard.ts` | حماية كل child routes تحت `admin` من مكان واحد | نفس الأنواع |
| `CanDeactivateFn` | `unsaved-changes.guard.ts` | سؤال المستخدم قبل الخروج من `EditUserComponent` لو `isDirty` | نفس الأنواع |
| `CanMatchFn` | `feature-flag.guard.ts` | اختيار route من اتنين بنفس الـ path (`experiments`) حسب feature flag | `boolean \| UrlTree \| RedirectCommand \| Observable \| Promise` |

- **سلوك مهم:**
  - الـ Async Guard بياخد **أول قيمة** تنبعث من الـ `Observable` (على عكس الـ App Initializer اللي ينتظر الـ `complete`).
  - لو `CanMatch` رجع `false`، الـ Router بيتجاهل الـ route ده ويكمل البحث عن route تاني مطابق لنفس الـ path.
  - الـ Guards في Angular **لتحسين تجربة المستخدم (UX) فقط** وليست بديلاً عن حماية الـ Backend (Authorization).

---

## 5. Route Resolvers (`guards-resolvers/resolvers/user.resolver.ts`)

- **Trigger:** يشتغل بعد نجاح الـ Guards وقبل تفعيل الـ Component.
- **Behavior:** يقرأ `id` من `ActivatedRouteSnapshot`، ينادي `userService.fetchUserByIdAsync(id)`، ولو المستخدم غير موجود أو حصل خطأ يرجع `new RedirectCommand(router.parseUrl(...))`.
- **Component Integration (`user-details.ts`):** يدعم الطريقتين: `user = input<User>()` عبر `withComponentInputBinding()`، وأيضاً `ActivatedRoute.data`.

---

## 6. RouterLink, RouterLinkActive & Programmatic Navigation (`navigation/`)

- **`RouterLink`:** يدعم المسارات المطلقة (`/routing-lab/...`)، النسبية (`['section', 'beta']`, `['../outlets']`)، Matrix params، Query params، Fragments، و`queryParamsHandling`.
- **`RouterLinkActive`:** يضيف class عند تطابق الـ URL الحالي. `[routerLinkActiveOptions]="{ exact: true }"` يمنع تفعيل رابط الأب عند فتح ابن. يعتمد على `ContentChildren` داخل العنصر نفسه ولا يتجاوز حدود الـ component.
- **`Router.navigate()` vs `Router.navigateByUrl()`:**
  - `navigate(commands, extras)`: يقبل مصفوفة أجزاء ويدعم `relativeTo`, `queryParams`, `fragment`.
  - `navigateByUrl(url)`: يقبل URL كامل كـ `string` مطلق دائماً.

---

## 7. RouterOutlet, Nested & Named Outlets (`outlets/`)

- **`<router-outlet />`:** يظل في الـ DOM كـ marker، والـ Router يدرج الـ activated component كـ sibling بعده مباشرة.
- **Nested Outlets:** الـ parent layout (`OutletsPlaygroundComponent`) يظل ظاهراً بينما يتبدل الابن (`feed` / `settings`).
- **Named Outlet (`name="inspector"`):** يعمل بشكل مستقل في نفس الـ URL بصيغة `(feed//inspector:panel)`؛ فتحه أو إغلاقه (`{ outlets: { inspector: null } }`) لا يدمر محتوى الـ primary outlet.
- **Events:** `(activate)` و`(deactivate)` تشتغل في التنقل العادي، بينما `(attach)` و`(detach)` تشتغل فقط عند استخدام `RouteReuseStrategy` مخصصة.
