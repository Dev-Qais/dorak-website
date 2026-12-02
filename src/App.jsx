import { Button, Input, SectionHeading } from "./components/ui";

function App() {
  return (
    <main className="min-h-screen bg-cream p-4 md:p-8">
      <div className="mx-auto max-w-5xl space-y-12 rounded-2xl bg-white p-5 shadow-lg md:p-10">
        {/* Header */}
        <section className="space-y-3">
          <h1 className="text-3xl font-bold text-navy">أهلاً بك في دورك</h1>

          <p className="text-gray-600">
            اختبار شامل لمكونات UI والخطوط ونظام الألوان.
          </p>
        </section>

        {/* Typography */}
        <section className="space-y-4">
          <SectionHeading
            title="اختبار الخطوط"
            description="DG Ghayaty للعربية و Baloo Bhaijaan 2 للإنجليزية."
          />

          <div className="space-y-3 rounded-xl bg-cream p-5">
            <h3 className="text-2xl font-bold text-navy">
              أهلاً بك في عالم دورك
            </h3>

            <p className="font-english text-xl text-orange" dir="ltr">
              Welcome to DORAK
            </p>

            <p className="font-english text-gray-600" dir="ltr">
              The best experience starts here.
            </p>
          </div>
        </section>

        {/* Section Heading */}
        <section className="space-y-6">
          <SectionHeading
            title="Section Heading"
            description="اختبار محاذاة عنوان القسم والوصف."
          />

          <div className="grid gap-4 md:grid-cols-3">
            <div className="rounded-xl border border-border-warm p-4">
              <SectionHeading
                title="محاذاة اليمين"
                description="هذا وصف تجريبي للقسم."
                align="right"
              />
            </div>

            <div className="rounded-xl border border-border-warm p-4">
              <SectionHeading
                title="محاذاة الوسط"
                description="هذا وصف تجريبي للقسم."
                align="center"
              />
            </div>

            <div className="rounded-xl border border-border-warm p-4">
              <SectionHeading
                title="محاذاة اليسار"
                description="هذا وصف تجريبي للقسم."
                align="left"
              />
            </div>
          </div>
        </section>

        {/* Buttons - Variants */}
        <section className="space-y-5">
          <SectionHeading
            title="Button Variants"
            description="اختبار الأنواع المختلفة للأزرار."
          />

          <div className="flex flex-wrap items-center gap-4">
            <Button variant="primary">Primary</Button>

            <Button variant="secondary">Secondary</Button>

            <Button variant="outline">Outline</Button>
          </div>
        </section>

        {/* Buttons - Sizes */}
        <section className="space-y-5">
          <SectionHeading
            title="Button Sizes"
            description="اختبار أحجام الأزرار الثلاثة."
          />

          <div className="flex flex-wrap items-center gap-4">
            <Button size="sm">Small Button</Button>

            <Button size="md">Medium Button</Button>

            <Button size="lg">Large Button</Button>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <Button size="sm" variant="secondary">
              Small
            </Button>

            <Button size="md" variant="secondary">
              Medium
            </Button>

            <Button size="lg" variant="secondary">
              Large
            </Button>
          </div>
        </section>

        {/* Buttons - Disabled */}
        <section className="space-y-5">
          <SectionHeading
            title="Button States"
            description="اختبار الحالة الطبيعية والحالة المعطّلة."
          />

          <div className="flex flex-wrap items-center gap-4">
            <Button>Active Button</Button>

            <Button disabled>Disabled Primary</Button>

            <Button variant="secondary" disabled>
              Disabled Secondary
            </Button>

            <Button variant="outline" disabled>
              Disabled Outline
            </Button>
          </div>
        </section>

        {/* Inputs */}
        <section className="space-y-5">
          <SectionHeading
            title="Input Fields"
            description="اختبار حقول الإدخال والحالات المختلفة."
          />

          <div className="grid gap-6 md:grid-cols-2">
            <Input
              id="fullName"
              label="الاسم الكامل"
              type="text"
              placeholder="Enter your full name"
            />

            <Input
              id="email"
              label="البريد الإلكتروني"
              type="email"
              placeholder="Enter your email"
            />

            <Input
              id="password"
              label="كلمة المرور"
              type="password"
              placeholder="Enter your password"
            />

            <Input
              id="phone"
              label="رقم الهاتف"
              type="tel"
              placeholder="Enter your phone number"
            />

            <Input
              id="error"
              label="حقل يحتوي على خطأ"
              type="text"
              placeholder="Enter your name"
              error="هذا الحقل مطلوب"
            />

            <Input
              id="disabled"
              label="حقل معطّل"
              type="text"
              placeholder="This field is disabled"
              disabled
            />
          </div>
        </section>

        {/* Colors */}
        <section className="space-y-5">
          <SectionHeading
            title="Brand Colors"
            description="ألوان الهوية البصرية لدورك."
          />

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-xl bg-navy p-5 text-center text-white">
              Navy
            </div>

            <div className="rounded-xl bg-orange p-5 text-center text-white">
              Orange
            </div>

            <div className="rounded-xl bg-purple p-5 text-center text-white">
              Purple
            </div>

            <div className="rounded-xl bg-cream p-5 text-center text-navy">
              Cream
            </div>
          </div>
        </section>

        {/* Interactive Test */}
        <section className="space-y-5">
          <SectionHeading
            title="Final Test"
            description="تجربة المكونات مع بعضها."
          />

          <div className="space-y-4 rounded-xl border border-border-warm p-5">
            <Input
              id="testName"
              label="جرّب إدخال اسمك"
              placeholder="Your name..."
            />

            <div className="flex flex-wrap gap-3">
              <Button>حفظ البيانات</Button>

              <Button variant="outline">إلغاء</Button>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

export default App;
