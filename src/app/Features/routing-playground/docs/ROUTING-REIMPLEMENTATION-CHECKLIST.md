# Routing Re-implementation Checklist

قائمة مراحل مرتبة تساعدك تعيد بناء الـ Routing Playground بنفسك خطوة بخطوة بدون نسخ مباشر.

---

## Stage 1: Router Configuration
- **Files:** `src/app/app.config.ts`, `src/app/app.routes.ts`, `src/app/app.routes.server.ts`, `src/styles.scss`
- **Expected Behavior:** تفعيل `provideRouter` مع `withComponentInputBinding()` و`withViewTransitions()`، وربط المسارات بالـ lazy loading.
- **Concepts to Recall:** `provideRouter`, `withComponentInputBinding` precedence, `withViewTransitions`, Initial Navigation modes, `RenderMode.Client` vs `Prerender`.
- **Questions Before Coding:**
  - ما ترتيب الأولوية لو نفس المفتاح موجود في `queryParams` و`route.data`؟
  - ليه Angular مش بيحول `:id` لـ `number` تلقائياً؟
- **Verify:** افتح `/routing-lab/config/binding/42;mode=compact?tab=metrics&sharedKey=from-query` وتأكد من ظهور كل القيم والـ `numericId`.

---

## Stage 2: Runtime Configuration & Application Initialization
- **Files:** `public/config.json`, `config/app-config.model.ts`, `config/config.service.ts`, `src/app/app.config.ts`
- **Expected Behavior:** تحميل `config.json` قبل بدء التطبيق عبر `provideAppInitializer()`، التحقق من صحته runtime، والرجوع لـ fallback عند الخطأ مع مراعاة SSR.
- **Concepts to Recall:** `provideAppInitializer`, cold `Observable`, runtime type guard vs Zod, `HttpContextToken` لمنع interceptor loop, `isPlatformBrowser`.
- **Questions Before Coding:**
  - ليه مينفعش نرجع `BehaviorSubject` مفتوح من `provideAppInitializer()`؟
  - إزاي نتجنب الـ circular dependency بين `ConfigService` وAPI Interceptor؟
- **Verify:** جرّب أزرار Load Valid / 404 / Invalid Schema في `/routing-lab/config` وتأكد من تغير الـ status والـ fallback.

---

## Stage 3: CanActivate & Login Flow
- **Files:** `guards/auth.guard.ts`, `pages/login/login.ts`, `services/auth.service.ts`
- **Expected Behavior:** منع غير المسجل من دخول `users/:id` وتحويله لـ `login` مع حفظ `returnUrl`، ثم الرجوع بعد تسجيل الدخول مع التحقق أن `returnUrl` داخلي.
- **Concepts to Recall:** `CanActivateFn`, `UrlTree` vs `router.navigate()`, `returnUrl` validation.
- **Questions Before Coding:**
  - ليه يفضل نرجع `UrlTree` من الـ Guard بدل استدعاء `router.navigate()`؟
  - إيه الخطر الأمني لو قبلنا أي `returnUrl` بدون فحص؟
- **Verify:** اقفل Auth وحاول تفتح `users/1`، المفروض يحولك لـ `login?returnUrl=...` وبعد Login يرجعك لـ `users/1`.

---

## Stage 4: CanActivateChild
- **Files:** `guards/admin-child.guard.ts`, `pages/admin/*`, `routing-playground.routes.ts`
- **Expected Behavior:** حماية كل المسارات الفرعية تحت `admin` من خلال guard واحد على المسار الأب.
- **Concepts to Recall:** `CanActivateChildFn`, parent-child route grouping.
- **Questions Before Coding:**
  - إيه الفرق بين وضع `canActivate` على كل ابن ووضع `canActivateChild` على الأب؟
- **Verify:** جرّب تفتح `/routing-lab/guards-resolvers/admin/audit` مرة و`Admin` مقفول ومرة وهو مفتوح.

---

## Stage 5: CanDeactivate
- **Files:** `guards/unsaved-changes.guard.ts`, `pages/edit-user/edit-user.ts`
- **Expected Behavior:** منع مغادرة صفحة التعديل بدون تأكيد لو الفورم فيه تعديلات غير محفوظة.
- **Concepts to Recall:** `CanDeactivateFn<T>`, component interface contract, dirty state tracking.
- **Questions Before Coding:**
  - إزاي الـ Guard يعرف إن الـ Component عنده تعديلات بدون ما يرتبط بنوع component واحد جامد؟
- **Verify:** عدّل الاسم في `users/1/edit` واضغط Cancel؛ لازم يظهر `confirm`، ولو مفيش تعديل يخرج فوراً.

---

## Stage 6: CanMatch
- **Files:** `guards/feature-flag.guard.ts`, `pages/experiments/*`, `routing-playground.routes.ts`
- **Expected Behavior:** وجود مسارين بنفس الـ path (`experiments`)، و`CanMatchFn` يختار الأول أو يتجاهله لصالح التاني.
- **Concepts to Recall:** `CanMatchFn` vs `CanActivateFn`, fallback route matching.
- **Questions Before Coding:**
  - إيه اللي يحصل لو استخدمنا `CanActivate` بدل `CanMatch` على مسارين بنفس الـ path؟
- **Verify:** بدّل `Experimental Flag` وافتح `experiments` في الحالتين.

---

## Stage 7: Resolver
- **Files:** `resolvers/user.resolver.ts`, `services/user.service.ts`, `pages/user-details/user-details.ts`
- **Expected Behavior:** جلب بيانات المستخدم بشكل async قبل تفعيل `UserDetailsComponent`، وعمل `RedirectCommand` لو المستخدم مش موجود أو حصل خطأ.
- **Concepts to Recall:** `ResolveFn`, `RedirectCommand`, `catchError`, `ActivatedRoute.data` vs `withComponentInputBinding()`.
- **Questions Before Coding:**
  - إيه الفرق بين `Resolver` وبين جلب البيانات جوه الـ Component؟
- **Verify:** افتح `users/1` (ينجح)، ثم `users/999` (يرجع لـ `users` برسالة خطأ)، ثم فعّل `Resolver Error Mode`.

---

## Stage 8: RouterLink & RouterLinkActive
- **Files:** `navigation/navigation-playground.ts`, `navigation/navigation-playground.html`, `navigation/navigation-target.ts`
- **Expected Behavior:** تنقل declarative مطلق ونسبي، مع params وmatrix وquery وfragment، وتمييز الرابط النشط.
- **Concepts to Recall:** `RouterLink`, `RouterLinkActive`, `routerLinkActiveOptions`, `ariaCurrentWhenActive`, `ContentChildren` boundary.
- **Questions Before Coding:**
  - ليه رابط الأب بيفضل active لو نسينا `{ exact: true }`؟
- **Verify:** راقب الروابط النشطة والـ URL والـ Target box في `/routing-lab/navigation`.

---

## Stage 9: Programmatic Navigation
- **Files:** `navigation/navigation-playground.ts`, `navigation/navigation-playground.html`
- **Expected Behavior:** التنقل برمجياً بـ `Router.navigate()` مع `relativeTo` وبـ `Router.navigateByUrl()`.
- **Concepts to Recall:** `Router.navigate()`, `NavigationExtras`, `Router.navigateByUrl()`.
- **Questions Before Coding:**
  - إمتى نستخدم `navigateByUrl` بدل `navigate`؟
- **Verify:** اضغط أزرار الـ programmatic navigation ولاحظ تغير الـ URL والـ Target box.

---

## Stage 10: Primary & Nested RouterOutlets
- **Files:** `outlets/outlets-playground.ts`, `outlets/outlets-playground.html`, `outlets/outlet-child.ts`
- **Expected Behavior:** بقاء الـ parent layout ثابتاً أثناء تبديل الـ child routes (`feed` / `settings`) مع تسجيل أحداث `activate` و`deactivate`.
- **Concepts to Recall:** `<router-outlet>`, DOM sibling placement, `(activate)`, `(deactivate)`, `(attach)` / `(detach)`.
- **Questions Before Coding:**
  - الـ component اللي بيتفعل بيتحط جوه `<router-outlet>` ولا بعده؟
- **Verify:** بدّل بين `Feed` و`Settings` وراقب الـ Events log.

---

## Stage 11: Named RouterOutlet
- **Files:** `outlets/outlets-playground.html`, `outlets/inspector-panel.ts`, `routing-playground.routes.ts`
- **Expected Behavior:** فتح وإغلاق `inspector` outlet بشكل مستقل تماماً عن الـ primary outlet.
- **Concepts to Recall:** `<router-outlet name="inspector">`, auxiliary route URL syntax `(primary//inspector:panel)`, `{ outlets: { inspector: null } }`.
- **Questions Before Coding:**
  - إزاي نقفل named outlet من جواه بدون ما نكسر الـ primary route؟
- **Verify:** افتح Inspector واقفله، وتأكد إن `Feed` أو `Settings` لسه ظاهرين والـ URL بيتحدث صح.
