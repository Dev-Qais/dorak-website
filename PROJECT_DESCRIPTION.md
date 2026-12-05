# توصيف مشروع دورك

> مرجع عربي لبنية المشروع ووظائف ملفاته وسير العمل فيه. يصف هذا المستند الشيفرة والأصول الموجودة في المستودع، لا وظائف مفترضة في الخادم. لا يشمل `node_modules` أو مخرجات البناء لأنها تبعيات/ملفات مولّدة.

## 1. فكرة المشروع

«دورك» واجهة متجر عربية باتجاه من اليمين إلى اليسار لمنتجات وتجارب ألعاب الطاولة. تتيح للمستخدم استكشاف الألعاب والباقات، معرفة تفاصيلها ودليل اللعب، إضافة ألعاب إلى السلة إما للإيجار أو الشراء، ثم إنشاء طلب ومتابعة حالته من الحساب. تعرض الواجهة أيضًا قسمًا لطلبات تجهيز الفعاليات والاشتراكات المؤسسية (مثل المقاهي والمدارس).

تتضمن الصفحة الرئيسية مشهدًا ثلاثي الأبعاد وصندوق ألعاب تفاعليًا. معظم بيانات المنتجات والطلبات والحساب تأتي من واجهة API خارجية؛ توجد مجموعة ألعاب محلية لعرض واجهة الصفحة الرئيسية.

## 2. التقنيات والمكتبات

الإصدارات أدناه كما هي محددة في `package.json`، وقد يختار `package-lock.json` إصدارات فرعية مطابقة لقيود semver:

### تبعيات وقت التشغيل

| المكتبة | الاستخدام |
|---|---|
| `react` و`react-dom` (`^19.3.1`) | بناء الواجهة وعرضها في المتصفح. |
| `react-router-dom` (`^7.18.7`) | التنقل بين الصفحات، المسارات الديناميكية، حراسة المسارات وقراءة حالة التنقل. |
| `@tanstack/react-query` (`^5.108.4`) | جلب بيانات الخادم وتخزينها المؤقت وإدارة حالات التحميل والأخطاء والطفرات. |
| `axios` (`^1.22.0`) | اتصالات HTTP مع API واعتراض الطلبات والاستجابات. |
| `zustand` (`^5.1.0`) | حالة المصادقة والسلة، مع حفظ انتقائي في تخزين المتصفح. |
| `framer-motion` (`^14.14.0`) | حركات عناصر الواجهة، خصوصًا الصفحة الرئيسية وصفحة الحساب. |
| `gsap` (`^3.15.1`) | الجدول الزمني لحركات المقدمة ثلاثية الأبعاد. |
| `three` (`^0.187.0`) | محرك الرسوم والمجسمات ثلاثية الأبعاد. |
| `@react-three/fiber` (`^9.8.2`) | كتابة مشهد Three.js كمكونات React. |
| `@react-three/drei` (`^10.7.9`) | مساعدات للمشهد مثل تحميل الخامات والظلال. |
| `@react-three/postprocessing` (`^3.2.2`) و`postprocessing` (`^6.39.6`) | مؤثرات ما بعد المعالجة الرسومية؛ وجودهما لا يعني أن كل مؤثر مستخدم في الواجهة الحالية. |
| `lucide-react` (`^1.86.0`)، `@phosphor-icons/react` (`^2.1.10`)، `react-icons` (`^5.7.0`) | مجموعات الأيقونات المستخدمة في الواجهات. |

### أدوات التطوير

| الأداة | الاستخدام |
|---|---|
| `vite` (`^8.4.0`) | خادم التطوير وتجميع التطبيق ومعاينة البناء. |
| `@vitejs/plugin-react` (`^6.3.0`) | دعم React وJSX ضمن Vite. |
| `tailwindcss` (`^4.3.5`) و`@tailwindcss/vite` (`^4.3.5`) | أنماط Tailwind CSS v4 عبر إضافة Vite واستيراد CSS. |
| `eslint` (`^10.15.0`)، `@eslint/js`، `globals` | فحص الشيفرة وإعداد القواعد والبيئات. |
| `eslint-plugin-react-hooks` و`eslint-plugin-react-refresh` | قواعد Hooks ودعم تحديث React السريع. |
| `@types/react` و`@types/react-dom` | تعريفات TypeScript لمكتبات React؛ التطبيق نفسه مكتوب JavaScript/JSX وليس TypeScript. |
| `@vitejs/devtools` و`@vitejs/devtools-rolldown` و`@vitejs/devtools-vite` | أدوات تطوير Vite المضافة إلى التبعيات. |

لا توجد مكتبة اختبار أو أمر اختبار معرّف في سكربتات `package.json`.

## 3. التشغيل والبناء

يتطلب المشروع Node.js وnpm وتثبيت التبعيات أولًا.

```bash
npm install
npm run dev
npm run build
npm run preview
npm run lint
```

| الأمر | الوظيفة |
|---|---|
| `npm run dev` | تشغيل خادم تطوير Vite؛ إعداد `.claude/launch.json` يحدد المنفذ `5173`. |
| `npm run build` | إنتاج ملفات النشر في `dist`. |
| `npm run preview` | تشغيل معاينة محلية لبناء Vite. |
| `npm run lint` | تشغيل ESLint على المشروع. |

يوفر `vite.config.js` وسيطًا محليًا للمسارين `/api` و`/uploads` إلى `https://dorakapi-production.up.railway.app`. في المقابل، `src/api/axiosInstance.js` يحدد عنوان API كاملًا مع `/api/v1`؛ لذلك فإن طلبات Axios الحالية لا تمر تلقائيًا عبر وسيط `/api` لمجرد تشغيل خادم التطوير.

## 4. نظرة معمارية

التطبيق SPA يعمل في المتصفح، ويبدأ من `index.html` ثم `src/main.jsx`. يحيط مزود React Query التطبيق، ويدير React Router التنقل، وتنفذ الصفحات المكونات الخاصة بالميزات. تنقسم مسؤوليات الوصول إلى الخادم بين ملفات API (طلبات وتحويل بيانات) وHooks (تخزين مؤقت/إدارة الحالة). يحتفظ Zustand بالحالة المشتركة للسلة والمصادقة.

```text
index.html
└── src/main.jsx
    ├── QueryClientProvider
    ├── BrowserRouter
    └── src/App.jsx
        ├── استعادة جلسة المصادقة
        ├── مقدمة ثلاثية الأبعاد عند أول زيارة للجلسة
        └── src/router/AppRouter.jsx
            └── MainLayout (Header + Outlet + Footer)
                └── صفحات الميزات
```

### مسارات التطبيق

المسارات التالية معرفة في `src/router/AppRouter.jsx`، وتظهر الصفحات ضمن التخطيط العام إلا إذا كان المسار غير معروف:

| المسار | الوصول | الصفحة |
|---|---|---|
| `/` | عام | الصفحة الرئيسية. |
| `/cart` | عام | السلة. |
| `/catalog` | عام | الكتالوج والبحث والتصفية. |
| `/catalog/:slug` | عام | تفاصيل منتج. |
| `/catalog/:slug/guide` | عام | دليل اللعبة. |
| `/cafes` | عام | محتوى المقاهي وB2B بإعادة استخدام قسم الشركات والفعاليات. |
| `/login` | للزوار فقط | تسجيل الدخول أو إنشاء حساب ضمن صفحة واحدة. |
| `/checkout` | يتطلب المصادقة | إتمام الطلب. |
| `/checkout/confirmation` و`/checkout/confirmation/:orderId` | يتطلب المصادقة | تأكيد الطلب. |
| `/account` | يتطلب المصادقة | لوحة الحساب. |
| `/account/orders` | يتطلب المصادقة | قائمة الطلبات مع تصنيفات. |
| `/account/orders/:id` | يتطلب المصادقة | تفاصيل طلب واحد. |
| `*` | عام | صفحة غير موجودة. |

`src/features/events/pages/EventsPage.jsx` موجودة، لكنها **غير مربوطة بمسار** في `AppRouter.jsx` حاليًا. صفحة `/cafes` لا تعرض `EventsPage` بل تعيد استخدام `B2BSection` و`PawnTrackBanner`.

### تدفق البيانات والسلوك

1. **التهيئة:** `src/App.jsx` يحاول تجديد الجلسة المحفوظة ثم يستعلم عن `/auth/me`. أثناء الاستعادة تعرض المسارات المحمية حالة انتظار. أخطاء 401/403 تنهي الجلسة؛ أما الأخطاء الأخرى فتحاول الإبقاء على لقطة المستخدم الموجودة محليًا. مقدمة Three.js تُحمّل كسولًا وتظهر مرة لكل جلسة متصفح باستخدام `sessionStorage`.
2. **المصادقة:** تسجيل الدخول والتسجيل يرسلان البيانات إلى API، ثم يحفظان بيانات المستخدم ورمز التحديث في Zustand/`sessionStorage`. يضيف Axios رمز الوصول إلى الطلبات ويعيد محاولة الطلب مرة واحدة بعد تحديث الرمز عند 401.
3. **الكتالوج:** React Query يطلب التصنيفات والمنتجات. محول الكتالوج يوحد شكل استجابة الخادم وروابط الصور. تدعم الصفحة نوع المنتج والتصنيف والعمر والتوفر والبحث والترتيب؛ نطاقات عدد اللاعبين تُصفّى محليًا في الواجهة. قيم البحث والنوع تحفظ في query string.
4. **السلة:** `cartStore` يوحّد مدخلات منتجات API والألعاب المحلية. مفتاح العنصر يميز المنتج بين الإيجار والشراء؛ تكرار الإيجار يضيف أسابيع، وتكرار الشراء يزيد الكمية. السلة تحفظ في `localStorage`.
5. **إتمام الطلب:** المسار محمي بالمصادقة. تتحقق الصفحة من العنوان وحد أقصى قدره ستة عناصر، تطلب عرض سعر من `/cart/quote`، وتعرض حسابًا محليًا احتياطيًا عند تعذر توفر سعر خادم. يرسل الطلب إلى `/orders` ثم يفرغ السلة وينتقل إلى التأكيد.
6. **متابعة الطلب:** Hooks الطلبات تجلب قائمة الطلبات وتفاصيلها، وتعرض الصفحات الحالة والملخص والعنوان ومراحل الطلب. صفحة القائمة تصنف الحالات إلى نشطة ومكتملة وتوفر إعادة التحميل ورابط استفسار واتساب.
7. **الطلبات المؤسسية:** نموذج الفعالية/الاشتراك يرسل إلى `/event-requests`، ويستعمل قائمة المحافظات من `/governorates`.

> ملاحظات عن السلوك الحالي: نصوص واجهة إتمام الطلب تقصر التوصيل على مدينة حلب، مع أن النموذج يعرض المحافظة المحفوظة للمستخدم. كما أن بعض المحافظات المدعومة في قائمة API قد تكون أوسع من التوصيل الفعلي. مصدر الأسعار والطلب النهائي هو الخادم، لا الحسابات الظاهرة في المتصفح.

## 5. دليل الملفات

### ملفات الجذر والإعداد

| الملف | الوظيفة |
|---|---|
| `package.json` | بيانات الحزمة والاعتماديات وأوامر التطوير والبناء والفحص. |
| `package-lock.json` | تثبيت شجرة إصدارات npm الفعلية لضمان تكرار التثبيت. |
| `index.html` | غلاف HTML؛ يحدد العربية واتجاه RTL، عنوان الصفحة، الأيقونة وعنصر React الجذري. |
| `vite.config.js` | إضافات React وTailwind في Vite وإعدادات وسيط API والتحميلات محليًا. |
| `eslint.config.js` | إعداد ESLint للـ JavaScript/JSX وقواعد React Hooks وReact Refresh واستثناء `dist`. |
| `.gitignore` | يستثني التبعيات ومخرجات البناء والبيئة والسجلات والتغطية وملفات المحررات المحلية. يسمح بتتبع `.env.example` إن أضيف. |
| `.claude/launch.json` | إعداد تشغيل تطوير باسم `dorak-dev` عبر `npm run dev` على المنفذ 5173. |
| `README.md` | ما يزال نص قالب React/Vite الافتراضي؛ لا يقدم توثيقًا فعليًا خاصًا بالمشروع. |
| `PROJECT_DESCRIPTION.md` | هذا الدليل الوظيفي والمعماري للمشروع. |

### نقطة الدخول والتخطيط والتنقل

| الملف | الوظيفة |
|---|---|
| `src/main.jsx` | ينشئ React root ويثبت `StrictMode` و`QueryClientProvider` و`BrowserRouter` ويستورد CSS العام. |
| `src/App.jsx` | يستعيد جلسة المستخدم، ويقرر إظهار المقدمة ثلاثية الأبعاد، ثم يعرض موجه التطبيق. |
| `src/router/AppRouter.jsx` | تعريف جميع المسارات العامة والمحمية وصفحة 404. |
| `src/router/ProtectedRoute.jsx` | ينتظر تهيئة الجلسة، ثم يسمح للمستخدم المسجل أو يعيده إلى تسجيل الدخول مع حفظ وجهته. |
| `src/router/GuestRoute.jsx` | يمنع المستخدم المسجل من دخول صفحة الدخول ويعيده إلى حسابه. |
| `src/layouts/MainLayout.jsx` | يحيط صفحات المسارات برأس الصفحة ومحتواها (`Outlet`) والتذييل. |
| `src/data/navigation.js` | بيانات روابط التنقل الرئيسية: الرئيسية والكتالوج والمقاهي. |
| `src/index.css` | استيراد Tailwind، تسجيل الخطوط المحلية، متغيرات ألوان وهوية دورك، واتجاه RTL والأنماط العامة. |
| `src/App.css` | ملف أنماط التطبيق؛ فارغ حاليًا. |

### المكونات المشتركة

| الملف | الوظيفة |
|---|---|
| `src/components/shared/Brand.jsx` | عرض علامة دورك/الشعار بمقاسات وأنماط متغيرة. |
| `src/components/shared/Header.jsx` | رأس الموقع وروابطه وأدوات التنقل والحساب والبحث. |
| `src/components/shared/HeaderSearch.jsx` | البحث السريع في رأس الموقع والتنقل إلى نتائج الكتالوج. |
| `src/components/shared/MobileMenu.jsx` | قائمة التنقل للشاشات الصغيرة، مع اختلاف الروابط حسب حالة المصادقة. |
| `src/components/shared/Footer.jsx` | تذييل الموقع وروابط ومعلومات العلامة. |
| `src/components/shared/PageLoader.jsx` | حالة تحميل عامة مع نص قابل للتخصيص. |
| `src/components/ui/Button.jsx` | زر مشترك بخيارات الشكل والحجم. |
| `src/components/ui/Input.jsx` | حقل إدخال مشترك يدعم تسمية ورسالة خطأ. |
| `src/components/ui/SectionHeading.jsx` | عنوان قسم مشترك. |
| `src/components/ui/index.js` | نقطة تصدير مختصرة لعناصر Button وInput وSectionHeading. |

### API وطبقة تحويل البيانات

الأساس المشترك في `src/api/axiosInstance.js` يحدد عنوان `https://dorakapi-production.up.railway.app/api/v1`، مهلة 15 ثانية، ترويسات JSON، وإضافة access token وتجديده عند الحاجة. كما يصدر `MEDIA_BASE_URL` وعميل Axios منفصلًا للتجديد.

| الملف | الوظيفة |
|---|---|
| `src/api/axiosInstance.js` | إعداد Axios واعتراض المصادقة وتجديد الرمز وإعادة الطلب المتعثر مرة واحدة. |
| `src/api/loginApi.js` | إرسال بيانات تسجيل الدخول إلى `/auth/login`. |
| `src/api/registerApi.js` | إرسال بيانات التسجيل إلى `/auth/register`. |
| `src/api/refreshApi.js` | طلب رمز جلسة جديد من `/auth/refresh` عبر عميل التجديد. |
| `src/api/governoratesApi.js` | جلب قائمة المحافظات من `/governorates`. |
| `src/api/eventRequestsApi.js` | إنشاء طلب فعالية/اشتراك عبر `/event-requests`. |
| `src/api/catalog/getCatalogCategories.js` | جلب التصنيفات وتوحيد استجابة القائمة. |
| `src/api/catalog/getCatalogProducts.js` | جلب المنتجات مع الصفحة والحد والنوع والتصنيف واللاعبين والعمر والتوفر والبحث والترتيب؛ يتضمن جلب صفحات متعددة وإزالة التكرار. |
| `src/api/catalog/getCatalogProduct.js` | جلب منتج واحد حسب slug وتحويله بالشكل الموحد. |
| `src/api/catalog/getProductBox.js` | جلب محتوى العلبة ودليلها وقائمة المكونات وتنظيف أشكال القائمة النصية/المصفوفة. |
| `src/api/catalog/catalogMapper.js` | تطبيع المنتج وألعاب الباقة والأسعار والخصائص وروابط الصور النسبية. |
| `src/api/orders/postCartQuote.js` | طلب تسعيرة السلة ورسوم التوصيل من `/cart/quote` وتحويلها. |
| `src/api/orders/createOrder.js` | إنشاء طلب في `/orders` وتحويل بياناته. |
| `src/api/orders/getMyOrders.js` | جلب صفحات طلبات المستخدم من `/orders/me`. |
| `src/api/orders/getMyOrder.js` | جلب تفاصيل طلب واحد من `/orders/me/{id}` وتحويله. |
| `src/api/orders/orderMapper.js` | تحويل حالات الطلب والمحافظات والعناصر والمجاميع، وإنشاء صيغة عناصر الطلب/عرض السعر. |

### Hooks والبيانات البعيدة

| الملف | الوظيفة |
|---|---|
| `src/hooks/useLogin.js` | طفرة تسجيل الدخول وتحديث مخزن المصادقة عند النجاح. |
| `src/hooks/useRegister.js` | طفرة التسجيل ثم إنشاء جلسة محلية عند النجاح. |
| `src/hooks/useGovernorates.js` | استعلام المحافظات وإرجاع النشطة فقط. |
| `src/hooks/useCreateEventRequest.js` | طفرة إرسال طلب فعالية أو اشتراك. |
| `src/hooks/catalog/useCatalogCategories.js` | استعلام التصنيفات وتخزينها عبر React Query. |
| `src/hooks/catalog/useCatalogProducts.js` | استعلام المنتجات بمفتاح يعتمد على معاملات البحث والفلاتر مع إبقاء النتائج السابقة أثناء التحديث. |
| `src/hooks/catalog/useCatalogProduct.js` | استعلام تفاصيل المنتج حسب slug، مع إيقاف إعادة المحاولة لخطأ 404. |
| `src/hooks/catalog/useCatalogSearch.js` | بحث محدود بثمانية منتجات ولا ينفذ قبل إدخال نص. |
| `src/hooks/catalog/useProductBox.js` | استعلام محتوى صندوق المنتج ودليله. |
| `src/hooks/orders/useCartQuote.js` | استعلام تسعير السلة، متوقف عند خلوها ومن دون إعادة محاولة تلقائية. |
| `src/hooks/orders/useCreateOrder.js` | طفرة إنشاء الطلب وإبطال ذاكرة قائمة الطلبات عند النجاح. |
| `src/hooks/orders/useMyOrders.js` | استعلام قائمة طلبات المستخدم حسب معاملات الصفحة. |
| `src/hooks/orders/useMyOrder.js` | استعلام تفاصيل طلب حسب المعرّف. |

### الحالة المحلية

| الملف | الوظيفة |
|---|---|
| `src/store/authStore.js` | Zustand للمستخدم والرموز وحالة استعادة الجلسة والدخول والخروج؛ يخزن لقطة المستخدم ورمز التحديث وحالة الدخول في `sessionStorage` فقط. |
| `src/store/cartStore.js` | Zustand للسلة، تطبيع بيانات المنتجات، إضافة/حذف/تعديل أسابيع الإيجار وكميات الشراء؛ يحفظ السلة في `localStorage` مع ترحيل النسخة القديمة إلى سلة فارغة. |

### الصفحة الرئيسية والمكونات التابعة

| الملف | الوظيفة |
|---|---|
| `src/features/home/HomePage.jsx` | تركيب أقسام الرئيسية، وإضافة اللعبة المختارة للسلة ثم فتحها، أو الانتقال إلى الكتالوج. |
| `src/features/home/data/featuredGames.js` | بيانات الألعاب المحلية الخمس المعروضة كعناصر مميزة وصورها وأسعارها وخصائص اللعب. |
| `src/features/home/hooks/useHeroAnimation.js` | بناء حركات مشهد البطل المتكررة مع مراعاة إعداد تقليل الحركة وإتاحة القلب اليدوي. |
| `src/features/home/hooks/useFeaturedGamesAnimation.js` | إعداد تحريك مجموعة الألعاب المميزة. |
| `src/features/home/components/Hero.jsx` | رسالة الصفحة الرئيسية وأزرار الكتالوج وآلية العمل والمزايا، مع عرض مشهد HeroScene. |
| `src/features/home/components/HeroScene.jsx` | المشهد البصري/صندوق المنتجات ثلاثي الأبعاد أو الحركي المستخدم في البطل. |
| `src/features/home/components/HeroBox.jsx` | تمثيل صندوق البطل وأغطية/صور الألعاب المتحركة. |
| `src/features/home/components/FeaturedGamesFan.jsx` | عرض الألعاب المميزة بأسلوب مجموعة/مروحة مع التنقل والتفاعل. |
| `src/features/home/components/FeaturedGameCard.jsx` | بطاقة لعبة مميزة فردية. |
| `src/features/home/components/PawnTrack.jsx` | عرض خطوات تجربة دورك/كيفية عمل الخدمة. |
| `src/features/home/components/PawnTrackCards.jsx` | بطاقات خطوات المسار التفاعلية والقطع/النرد المصاحب. |
| `src/features/home/components/PawnTrackBanner.jsx` | نسخة شريطية مختصرة من مسار خطوات دورك. |
| `src/features/home/components/FAQSection.jsx` | قسم الأسئلة الشائعة. |
| `src/features/home/components/B2BSection.jsx` | عرض خدمات الشركات والفعاليات وفتح نموذج الطلب أو رابط واتساب. |
| `src/features/home/components/B2BModal.jsx` | نافذة طلب B2B التي تستضيف النموذج عند فتحها. |
| `src/features/home/components/B2BEventForm.jsx` | نموذج تجهيز الفعاليات. |
| `src/features/home/components/B2BSubscriptionForm.jsx` | نموذج الاشتراكات المستمرة للمؤسسات مثل المقاهي والمدارس. |

### المقدمة ثلاثية الأبعاد

| الملف | الوظيفة |
|---|---|
| `src/features/intro/config/introConfig.js` | ألوان وأبعاد الصندوق والخامات والكاميرا ونقاط التوقف ومدة المقدمة وتوزيع نقاط النرد. |
| `src/features/intro/components/Intro.jsx` | شاشة المقدمة، إنشاء Canvas، زر التخطي، شعار/شريط تقدم، وحفظ أنها عُرضت في الجلسة. |
| `src/features/intro/components/IntroScene.jsx` | تركيب المشهد وجدول GSAP لفتح الصندوق وإظهار المجسمات وتدويرها ثم إنهاء المقدمة. |
| `src/features/intro/components/DorakBox.jsx` | صندوق Three.js وخاماته وواجهاته ومفصل غطائه. |
| `src/features/intro/components/PlaceholderBox.jsx` | صندوق بديل يعرض أثناء تحميل الخامات/المجسم الفعلي. |
| `src/features/intro/components/Face.jsx` | إنشاء وجه هندسي للصندوق مع خامة/لون واتجاه مناسب. |
| `src/features/intro/components/GameObjects.jsx` | المجسمات الزخرفية: النرد وقطعة الشطرنج وورقة اللعب والعملة. |
| `src/features/intro/components/ResponsiveCamera.jsx` | ضبط الكاميرا مع أحجام الشاشة المختلفة. |

### الكتالوج وتفاصيل المنتجات

| الملف | الوظيفة |
|---|---|
| `src/features/catalog/pages/CatalogPage.jsx` | حالة فلاتر الكتالوج وترتيبه والبحث المتزامن مع URL، وتجميع النتائج إلى باقات وألعاب استراتيجية. |
| `src/features/catalog/pages/ProductDetailPage.jsx` | تحميل المنتج، شريط العرض والتبديل بين محتويات الباقة، معلومات الشراء، المحتويات، دليل الفيديو والمنتجات المشابهة. |
| `src/features/catalog/pages/GameGuidePage.jsx` | معلومات اللعبة وطريقة اللعب والأسئلة الشائعة وتضمين فيديو YouTube ومشاركة رابط الدليل. |
| `src/features/catalog/components/CatalogHero.jsx` | مقدمة الكتالوج ومربع البحث. |
| `src/features/catalog/components/CatalogFilters.jsx` | لوحة فلاتر سطح المكتب للتصنيف ونوع المنتج والخصائص. |
| `src/features/catalog/components/FilterSheetOverlay.jsx` | لوحة الفلاتر المنبثقة للشاشات الصغيرة مع تطبيق/إغلاق التغييرات. |
| `src/features/catalog/components/CatalogToolbar.jsx` | شريط عدد النتائج وخيار الترتيب. |
| `src/features/catalog/components/CatalogEmptyState.jsx` | رسالة حالة عدم وجود منتجات مع إمكانية تصفير الفلاتر. |
| `src/features/catalog/components/ProductCard.jsx` | بطاقة المنتج في قائمة الكتالوج. |
| `src/features/catalog/components/ProductSection.jsx` | مجموعة منتجات بعنوان ولون مميز وإظهار تدريجي للعناصر. |
| `src/features/catalog/components/detail/GameShowcase.jsx` | مساحة استعراض صور اللعبة/ألعاب الباقة والتنقل بينها. |
| `src/features/catalog/components/detail/ProductPurchasePanel.jsx` | لوحة أسعار وخيارات إضافة المنتج للإيجار أو الشراء. |
| `src/features/catalog/components/detail/RentalStepsCard.jsx` | خطوات تجربة الإيجار. |
| `src/features/catalog/components/detail/ProductAbout.jsx` | وصف اللعبة/العنصر المختار. |
| `src/features/catalog/components/detail/BoxContents.jsx` | محتويات العلبة/الألعاب ضمن المنتج. |
| `src/features/catalog/components/detail/RulesVideoCard.jsx` | بطاقة الوصول إلى دليل قواعد اللعبة/فيديوها. |
| `src/features/catalog/components/detail/SectionHeading.jsx` | عنوان مشترك لأقسام تفاصيل المنتج. |

### السلة وإتمام الشراء

| الملف | الوظيفة |
|---|---|
| `src/features/cart/pages/CartPage.jsx` | عرض عناصر السلة والإجماليات، التحكم بالأسابيع/الكمية والحذف والإفراغ والانتقال إلى الدخول أو الدفع. |
| `src/features/checkout/pages/CheckoutPage.jsx` | نموذج العنوان والملاحظات وطريقة الدفع النقدي وعرض السعر وإرسال الطلب والتحقق من حد العناصر. |
| `src/features/checkout/pages/OrderConfirmationPage.jsx` | عرض نتيجة الطلب والتوصيل والدفع والمنتجات ورابط تأكيد الموعد عبر واتساب. |
| `src/features/checkout/components/CheckoutStepper.jsx` | مؤشر مرحلتي إتمام الطلب والتأكيد. |
| `src/features/checkout/components/OrderSummaryCard.jsx` | بطاقة مشتركة لملخص العناصر والمجاميع ورسوم التوصيل. |
| `src/features/checkout/components/WhatHappensNext.jsx` | شرح ما يحدث بعد إرسال الطلب. |

### الحساب والطلبات

| الملف | الوظيفة |
|---|---|
| `src/features/account/pages/AccountPage.jsx` | لوحة المستخدم، بيانات الحساب وروابط الوصول إلى الطلبات. |
| `src/features/account/pages/OrdersPage.jsx` | قائمة حتى 50 طلبًا، عدادات وتصنيفات النشطة/المكتملة، حالات التحميل والخطأ والفراغ، تفاصيل الطلب ورابط واتساب. |
| `src/features/account/pages/OrderDetailsPage.jsx` | تفاصيل طلب واحد: المنتجات وأدلتها، مسار الحالة، معلومات التوصيل وملخص الأسعار. |
| `src/features/account/components/OrderDetailsComponents.jsx` | عناصر بناء صفحة التفاصيل: شارات الحالة، تنسيق التاريخ/السعر، بطاقات المنتجات، الخط الزمني، الملخص وحالات التحميل والخطأ. |

### المصادقة والفعاليات والصفحات الثانوية

| الملف | الوظيفة |
|---|---|
| `src/features/auth/pages/AuthPage.jsx` | تبويب موحد للتسجيل والدخول. |
| `src/features/auth/components/LoginForm.jsx` | نموذج دخول بالبريد أو الهاتف وكلمة المرور، إظهار/إخفاء كلمة المرور وإعادة التوجيه بعد النجاح. |
| `src/features/auth/components/RegisterForm.jsx` | نموذج إنشاء الحساب والتحقق من المدخلات واختيار المحافظة وعرض أخطاء API. |
| `src/features/cafes/pages/CafesPage.jsx` | صفحة المقاهي التي تعيد استخدام عرض B2B وشريط خطوات دورك. |
| `src/features/events/pages/EventsPage.jsx` | تركيب مقدمة صفحة الفعاليات والنموذج؛ غير مربوط بمسار حاليًا. |
| `src/features/events/components/EventsHero.jsx` | مقدمة صفحة الفعاليات. |
| `src/features/events/components/EventsFormSection.jsx` | اختيار بين طلب فعالية واشتراك مؤسسي، وتجهيز البيانات وإرسالها وعرض النجاح/الخطأ. |
| `src/features/misc/pages/NotFoundPage.jsx` | صفحة المسار غير الموجود وروابط الرجوع إلى الموقع. |

## 6. الأصول والتصميم

### الأصول ضمن `src/assets`

| المسار | المحتوى/الاستخدام |
|---|---|
| `src/assets/brand/Vector.svg` | رسم متجهي للهوية. |
| `src/assets/brand/logo-icon.svg` | أيقونة الشعار، وتستخدم كأيقونة صفحة الويب في HTML. |
| `src/assets/brand/wordmark.svg` | كتابة/علامة دورك. |
| `src/assets/card-image/catan.png` | صورة لعبة كاتان. |
| `src/assets/card-image/desipstion.png` | صورة لعبة Deception؛ اسم الملف كما هو في المستودع. |
| `src/assets/card-image/equinox.png` | صورة لعبة Equinox. |
| `src/assets/card-image/mafia.png` | صورة لعبة Mafia. |
| `src/assets/card-image/metrobolice.png` | صورة لعبة Metropolys؛ اسم الملف كما هو في المستودع. |
| `src/assets/hero.png` | صورة/رسم عام لمنطقة البطل. |
| `src/assets/icons/Dorak-Spielbox mit bunten Spielelementen.png` | رسم صندوق دورك مع عناصر ألعاب. |
| `src/assets/icons/above.png`, `left.png`, `right.png` | رسومات/مناظير إضافية لصندوق أو أيقونات الواجهة. |
| `src/assets/icons/cover1.jpg`, `cover2.png`, `cover3.jpg` | صور أغلفة الألعاب المستخدمة ضمن مشهد البطل. |
| `src/assets/icons/search.svg`, `shopping-cart.svg` | أيقونتا البحث وعربة التسوق. |
| `src/assets/react.svg`, `src/assets/vite.svg` | شعارات قالب React/Vite؛ وجودها لا يعني أنها جزء من تجربة دورك. |
| `src/assets/fonts/dg-ghayaty.ttf`, `dg-ghayaty-bold.ttf`, `dg-ghayaty-thin.ttf` | الخط العربي DG Ghayaty بأوزان عادي وعريض وخفيف. |
| `src/assets/fonts/Baloo_Bhaijaan_2/BalooBhaijaan2-VariableFont_wght.ttf` | نسخة متغيرة من خط Baloo Bhaijaan 2. |
| `src/assets/fonts/Baloo_Bhaijaan_2/static/BalooBhaijaan2-{Regular,Medium,SemiBold,Bold,ExtraBold}.ttf` | الأوزان الثابتة للخط؛ مع `src/assets/fonts/Baloo_Bhaijaan_2/OFL.txt` و`README.txt`. |
| `src/assets/fonts/Cairo/Cairo-VariableFont_slnt,wght.ttf` | النسخة المتغيرة من خط Cairo. |
| `src/assets/fonts/Cairo/static/Cairo-{ExtraLight,Light,Regular,Medium,SemiBold,Bold,ExtraBold,Black}.ttf` | الأوزان الثابتة للخط؛ مع `src/assets/fonts/Cairo/OFL.txt` و`README.txt`. |
| `src/assets/fonts/free_font.txt`, `src/assets/fonts/link.url` | ملفات نصية/رابط مرفقة مع الأصول الخطية. |

يسجل `src/index.css` حاليًا DG Ghayaty للعربية وBaloo Bhaijaan 2 للإنجليزية، ويضبط RTL والألوان الأساسية: كحلي وبرتقالي وبنفسجي وأصفر وخلفيات كريمية.
تعتمد المقدمة أيضًا على ثلاث خامات خارجية معرفة في `src/features/intro/config/introConfig.js` ومحمّلة من Cloudinary، إضافة إلى صور الصندوق المحلية الموجودة في `public/assets/intro/`.

### الأصول العامة ضمن `public`

| المسار | الوظيفة |
|---|---|
| `public/favicon.svg` | أيقونة مفضلة عامة. |
| `public/icons.svg` | ملف SVG للأيقونات. |
| `public/assets/catalog/hero-triangle.svg` | شكل زخرفي لرأس/عنوان الكتالوج. |
| `public/assets/catalog/catalog-pattern.svg` | زخرفة خلفية الكتالوج. |
| `public/assets/catalog/catalog-hero-art.png` | رسم واجهة Hero للكتالوج. |
| `public/assets/intro/box-front.png`, `box-lid.png`, `box-side.png`, `box-pattern.png` | أجزاء/نقوش صندوق المقدمة. |

## 7. إعدادات وقيود حالية

- الواجهة عربية وRTL افتراضيًا، لكن بعض قيم الأسماء والمفاتيح ورسائل API والحقول التقنية تظل وفق صيغة الخادم أو اللغة الإنجليزية.
- عنوان API الأساسي مكتوب مباشرة في `src/api/axiosInstance.js`، والخادم هو `dorakapi-production.up.railway.app`. لا يوجد ملف إعداد بيئة مستخدم في الشيفرة الحالية.
- `vite.config.js` يعرّف وسيطًا محليًا لـ `/api` و`/uploads`، بينما Axios يستعمل عنوانًا مطلقًا؛ يجب أخذ ذلك بالاعتبار عند تعديل إعدادات البيئات.
- `src/store/authStore.js` يخزن **refresh token** وبيانات المستخدم في `sessionStorage`، بينما access token يبقى في الحالة الحالية فقط؛ السلة منفصلة وتستمر في `localStorage`.
- يوجد حد أقصى قدره 6 عناصر في الطلب في واجهة الدفع، وتحسب قيمة الطلب النهائية/رسوم التوصيل عبر API عندما يتوفر عرض سعر.
- بيانات `src/features/home/data/featuredGames.js` محلية للعرض في الرئيسية؛ عمليات الإضافة منها تمر عبر تطبيع السلة، ولا تثبت بذاتها أن المنتج صالح في الخادم.
- لا توجد اختبارات مهيأة في أوامر npm. `npm run lint` هو فحص الجودة المتاح، و`npm run build` يتحقق من بناء الواجهة.
- مستند `README.md` الحالي قالب افتراضي؛ يفضل اعتباره غير محدث مقارنة بهذا الملف إلى أن يستبدل بتعليمات خاصة بالمشروع.

## 8. خريطة سريعة عند إجراء تعديل

| المطلوب تغييره | ابدأ من |
|---|---|
| مسار أو صلاحيات صفحة | `src/router/AppRouter.jsx` و`ProtectedRoute.jsx` أو `GuestRoute.jsx`. |
| طلب HTTP أو معالجة استجابة | الملف المناسب في `src/api/` ثم Hook المقابل ضمن `src/hooks/`. |
| تنسيق منتج/طلب قادم من الخادم | `catalogMapper.js` أو `orderMapper.js`. |
| حفظ السلة أو الحساب | `src/store/cartStore.js` أو `src/store/authStore.js`. |
| واجهة صفحة بعينها | `src/features/<feature>/pages/` ومكوناتها في `components/`. |
| لون/خط/اتجاه عام | `src/index.css`. |
| صورة أو خط مضمّن | `src/assets/`، أو `public/assets/` إذا كان سيشار إليه بمسار عام ثابت. |
