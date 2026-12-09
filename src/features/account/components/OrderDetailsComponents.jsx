import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Check,
  CheckCircle2,
  Clock3,
  ExternalLink,
  Gamepad2,
  Package,
  PackageCheck,
  ShieldCheck,
  ShoppingBag,
  Truck,
  Wallet,
  XCircle,
} from "lucide-react";

export const STATUS = {
  Pending_Contact: {
    label: "بانتظار التواصل",
    description: "وصلنا طلبك، وفريق دورك رح يتواصل معك قريباً لتأكيد التفاصيل.",
    icon: Clock3,
    color: "text-yellow-700",
    bg: "bg-yellow/15",
    dot: "bg-yellow",
  },
  Confirmed: {
    label: "تم تأكيد الطلب",
    description: "طلبك تأكد بنجاح، وعم نجهّز كل التفاصيل لتكون تجربتك مميزة.",
    icon: CheckCircle2,
    color: "text-green-700",
    bg: "bg-green-50",
    dot: "bg-green-600",
  },
  Out_for_Delivery: {
    label: "بالطريق إليك",
    description: "طلبك خرج للتوصيل. استعد لتجربة لعب ممتعة!",
    icon: Truck,
    color: "text-orange",
    bg: "bg-orange/10",
    dot: "bg-orange",
  },
  Rental_Active: {
    label: "تجربتك بدأت",
    description: "ألعابك معك الآن. نتمنى لك وقتاً مليئاً بالمتعة.",
    icon: Gamepad2,
    color: "text-purple",
    bg: "bg-purple-light",
    dot: "bg-purple",
  },
  Returned_Completed: {
    label: "اكتملت تجربة الإيجار",
    description: "تم إرجاع الألعاب بنجاح. شكراً لاختيارك دورك!",
    icon: CheckCircle2,
    color: "text-green-700",
    bg: "bg-green-50",
    dot: "bg-green-600",
  },
  Purchased_Completed: {
    label: "اكتملت عملية الشراء",
    description: "أصبحت الألعاب ملكك. نتمنى لك أجمل اللحظات!",
    icon: CheckCircle2,
    color: "text-green-700",
    bg: "bg-green-50",
    dot: "bg-green-600",
  },
  Cancelled: {
    label: "تم إلغاء الطلب",
    description: "هذا الطلب ملغى.",
    icon: XCircle,
    color: "text-red-600",
    bg: "bg-red-50",
    dot: "bg-red-500",
  },
};

export const formatPrice = (value) =>
  new Intl.NumberFormat("ar-SY", {
    maximumFractionDigits: 0,
  }).format(Number(value) || 0);

export const formatDate = (value) => {
  if (!value) return "غير محدد";

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "غير محدد";

  return new Intl.DateTimeFormat("ar-SY", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(date);
};

export const formatTime = (value) => {
  if (!value) return "";

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";

  return new Intl.DateTimeFormat("ar-SY", {
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
};

export function SectionTitle({ label, title, description, icon: Icon }) {
  return (
    <div className="mb-5  flex items-center justify-between gap-4">
      <div className="flex items-center gap-3">
        <div className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-orange/10 text-orange">
          <Icon size={21} />
        </div>

        <div>
          <p className="mb-1 text-[10px] font-bold tracking-[0.16em] text-orange">
            {label}
          </p>
          <h2 className="text-xl font-bold text-navy sm:text-2xl">{title}</h2>
          {description && (
            <p className="mt-1 text-xs leading-5 text-gray-600 sm:text-sm">
              {description}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export function GuideButton({ slug, gameIndex }) {
  if (!slug) return null;

  return (
    <Link
      to={`/catalog/${encodeURIComponent(slug)}/guide${
        gameIndex !== undefined ? `?game=${gameIndex}` : ""
      }`}
      state={gameIndex !== undefined ? { gameIndex } : undefined}
      className="inline-flex items-center gap-2 rounded-xl bg-purple-light px-3.5 py-2.5 text-xs font-bold text-purple transition duration-300 hover:bg-purple hover:text-white"
    >
      <Gamepad2 size={16} />
      دليل اللعبة
      <ExternalLink size={13} />
    </Link>
  );
}

export function PackageGames({ games, productSlug }) {
  if (!games?.length) return null;

  return (
    <div className="mt-6">
      <div className="mb-4">
        <h3 className="text-base font-bold text-navy">محتويات الباقة</h3>
        <p className="mt-1 text-sm text-gray-600">
          الألعاب الموجودة ضمن هذه الباقة
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {games.map((game, index) => (
          <motion.div
            key={game.id || game.slot || index}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.05 }}
            className="flex items-center gap-3 rounded-2xl border border-border-warm bg-white p-3"
          >
            <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-purple-light">
              {game.image ? (
                <img
                  src={game.image}
                  alt={game.name}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center text-purple">
                  <Gamepad2 size={28} />
                </div>
              )}
            </div>

            <div className="min-w-0 flex-1">
              <h4 className="font-bold text-navy">{game.name}</h4>

              {game.description && (
                <p className="mt-1 line-clamp-2 text-xs leading-5 text-gray-600">
                  {game.description}
                </p>
              )}

              <div className="mt-3">
                <GuideButton slug={productSlug} gameIndex={index} />
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export function ProductCard({ item, index, useCatalogProduct }) {
  const { data: product, isLoading, isError } = useCatalogProduct(item.slug);

  const isBundle = product?.type === "bundle" || item.productType === "package";

  const title = product?.name || item.name || `منتج ${index + 1}`;
  const image = product?.cover || item.image;

  return (
    <motion.article
      initial={{ opacity: 0, y: 22 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
      className="group overflow-hidden rounded-[26px] border border-border-warm bg-surface transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-navy/5"
    >
      <div className="p-4 sm:p-5">
        <div className="flex flex-col gap-4 sm:flex-row">
          <div className="relative size-28 shrink-0 overflow-hidden rounded-2xl bg-page sm:size-32">
            {image ? (
              <img
                src={image}
                alt={title}
                loading="lazy"
                className="size-full object-cover transition duration-700 group-hover:scale-105"
              />
            ) : (
              <div className="flex size-full items-center justify-center text-orange">
                <Gamepad2 size={38} />
              </div>
            )}

            <div className="absolute inset-0 bg-gradient-to-t from-navy/20 to-transparent" />

            {isBundle && (
              <span className="absolute bottom-2 right-2 rounded-lg bg-purple px-2.5 py-1 text-[10px] font-bold text-white shadow-lg">
                باقة ألعاب
              </span>
            )}
          </div>

          <div className="flex min-w-0 flex-1 flex-col justify-center">
            <div className="mb-2 flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-page px-3 py-1 text-[10px] font-bold text-gray-600">
                {isBundle ? "مجموعة ألعاب" : "لعبة استراتيجية"}
              </span>

              <span
                className={`rounded-full px-3 py-1 text-[10px] font-bold ${
                  item.type === "buy"
                    ? "bg-orange/10 text-orange"
                    : "bg-purple-light text-purple"
                }`}
              >
                {item.type === "buy" ? "شراء" : "إيجار"}
              </span>
            </div>

            <h3 className="text-lg font-bold text-navy sm:text-xl">{title}</h3>

            <p className="mt-1 line-clamp-2 text-sm leading-6 text-gray-600">
              {product?.description || "تجربة لعب مميزة بانتظارك مع دورك."}
            </p>

            <div className="mt-3 flex flex-wrap items-center gap-2">
              {!isBundle && <GuideButton slug={product?.slug || item.slug} />}

              {isLoading && (
                <span className="text-xs text-gray-600">
                  جارٍ تحميل تفاصيل اللعبة...
                </span>
              )}

              {isError && (
                <span className="text-xs text-gray-600">
                  تعذر تحميل تفاصيل المنتج
                </span>
              )}
            </div>
          </div>

          <div className="flex shrink-0 items-center justify-between gap-3 rounded-2xl bg-page p-3 sm:min-w-[125px] sm:flex-col sm:items-center sm:justify-center">
            <span className="text-xs text-gray-600">سعر الوحدة</span>
            <div className="flex items-baseline gap-1">
              <span className="text-xl font-bold text-navy">
                {formatPrice(item.price)}
              </span>
              <span className="text-[10px] text-gray-600">ل.س</span>
            </div>
          </div>
        </div>

        {isBundle && (
          <div>
            {product?.games?.length ? (
              <PackageGames
                games={product.games}
                productSlug={product?.slug || item.slug}
              />
            ) : isLoading ? (
              <div className="mt-5 rounded-2xl bg-page p-4 text-sm text-gray-600">
                جارٍ تحميل محتويات الباقة...
              </div>
            ) : (
              <div className="mt-5 rounded-2xl bg-page p-4 text-sm text-gray-600">
                تفاصيل ألعاب هذه الباقة غير متاحة حالياً
              </div>
            )}
          </div>
        )}
      </div>
    </motion.article>
  );
}

export function StatusTimeline({ status, isPurchase }) {
  const steps = [
    {
      title: "استلام الطلب",
      description: "تم استلام طلبك",
      icon: ShoppingBag,
      statuses: [
        "Pending_Contact",
        "Confirmed",
        "Out_for_Delivery",
        "Rental_Active",
        "Returned_Completed",
        "Purchased_Completed",
      ],
    },
    {
      title: "تأكيد الطلب",
      description: "تم تأكيد تفاصيل طلبك",
      icon: ShieldCheck,
      statuses: [
        "Confirmed",
        "Out_for_Delivery",
        "Rental_Active",
        "Returned_Completed",
        "Purchased_Completed",
      ],
    },
    {
      title: "التجهيز والتوصيل",
      description: "طلبك جاهز أو في طريقه إليك",
      icon: Truck,
      statuses: [
        "Out_for_Delivery",
        "Rental_Active",
        "Returned_Completed",
        "Purchased_Completed",
      ],
    },
    {
      title: isPurchase ? "اكتمال الشراء" : "بدء تجربة الإيجار",
      description: isPurchase ? "أصبحت الألعاب ملكك" : "بدأت تجربة اللعب",
      icon: PackageCheck,
      statuses: isPurchase
        ? ["Purchased_Completed"]
        : ["Rental_Active", "Returned_Completed"],
    },
  ];

  const activeIndex = steps.findIndex((step) => step.statuses.includes(status));

  if (status === "Cancelled") {
    return (
      <div className="rounded-[26px] border border-red-100 bg-red-50 p-5">
        <div className="flex items-center gap-3">
          <div className="flex size-12 items-center justify-center rounded-2xl bg-red-100 text-red-600">
            <XCircle size={25} />
          </div>
          <div>
            <p className="font-bold text-red-700">تم إلغاء الطلب</p>
            <p className="mt-1 text-xs text-red-600">
              توقفت مراحل تنفيذ هذا الطلب
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-[26px] border border-border-warm bg-surface p-5 sm:p-7">
      <div className="mb-8 flex items-center justify-between gap-3">
        <div>
          <h3 className="font-bold text-navy">رحلة طلبك</h3>
          <p className="mt-1 text-xs text-gray-600">
            كل خطوة تقربك من تجربة دورك
          </p>
        </div>
        <span className="rounded-full bg-orange/10 px-3 py-1.5 text-[10px] font-bold text-orange">
          {activeIndex >= 3 ? "اكتملت الرحلة" : "قيد المتابعة"}
        </span>
      </div>

      <div className="relative space-y-6">
        {steps.map((step, index) => {
          const Icon = step.icon;
          const completed = activeIndex > index;
          const active = activeIndex === index;

          return (
            <div key={step.title} className="relative flex gap-4">
              {index < steps.length - 1 && (
                <div
                  className={`absolute right-[19px] top-11 h-[calc(100%+12px)] w-0.5 ${
                    completed ? "bg-orange" : "bg-gray-200"
                  }`}
                />
              )}

              <div
                className={`relative z-10 flex size-10 shrink-0 items-center justify-center rounded-xl transition ${
                  completed || active
                    ? "bg-orange text-white shadow-lg shadow-orange/20"
                    : "bg-page text-gray-600"
                }`}
              >
                {completed ? <Check size={19} /> : <Icon size={19} />}
              </div>

              <div className="flex-1 pt-1">
                <div className="flex flex-wrap items-center gap-2">
                  <p
                    className={`text-sm font-bold ${
                      completed || active ? "text-navy" : "text-gray-600"
                    }`}
                  >
                    {step.title}
                  </p>

                  {active && (
                    <span className="rounded-full bg-orange/10 px-2 py-0.5 text-[10px] font-bold text-orange">
                      أنت هنا
                    </span>
                  )}
                </div>
                <p className="mt-1 text-xs text-gray-600">{step.description}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function DetailTile({ icon: Icon, label, value, dir = "rtl" }) {
  return (
    <div className="flex min-w-0 items-start gap-3 rounded-2xl bg-page p-4">
      <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-surface text-orange shadow-sm">
        <Icon size={18} />
      </div>
      <div className="min-w-0 flex-1">
        <p className="mb-1 text-xs text-gray-600">{label}</p>
        <p
          dir={dir}
          className="break-words text-sm font-bold leading-6 text-navy"
        >
          {value || "غير متوفر"}
        </p>
      </div>
    </div>
  );
}

export function SummaryCard({ order }) {
  return (
    <section className="overflow-hidden rounded-[28px] border border-border-warm bg-surface shadow-sm">
      <div className="relative isolate overflow-hidden bg-navy p-6 text-white">
        <div className="pointer-events-none absolute -left-16 -top-20 -z-10 size-48 rounded-full bg-orange/30 blur-[65px]" />

        <div className="flex items-center gap-3">
          <div className="flex size-11 items-center justify-center rounded-2xl bg-white/10 text-orange">
            <Wallet size={21} />
          </div>
          <div>
            <h3 className="font-bold">ملخص طلبك</h3>
            <p className="mt-1 text-xs text-white/50">التفاصيل المالية</p>
          </div>
        </div>

        <p className="mt-8 text-xs text-white/50">الإجمالي النهائي</p>
        <div className="mt-2 flex items-baseline gap-2">
          <span className="text-4xl font-bold tracking-tight">
            {formatPrice(order.total)}
          </span>
          <span className="text-sm text-white/60">ل.س</span>
        </div>

        <div className="mt-5 flex items-center gap-2 text-xs text-white/60">
          <ShieldCheck size={15} className="text-orange" />
          تفاصيل طلبك محفوظة في حسابك
        </div>
      </div>

      <div className="space-y-4 p-5">
        <div className="flex items-center justify-between gap-3 text-sm">
          <span className="text-gray-600">مجموع المنتجات</span>
          <span className="font-bold text-navy">
            {formatPrice(order.subtotal)} ل.س
          </span>
        </div>

        <div className="flex items-center justify-between gap-3 text-sm">
          <span className="text-gray-600">رسوم التوصيل</span>
          <span className="font-bold text-navy">
            {formatPrice(order.deliveryFee)} ل.س
          </span>
        </div>

        <div className="border-t border-dashed border-border-warm pt-4">
          <div className="flex items-center justify-between gap-3">
            <span className="font-bold text-navy">المبلغ الإجمالي</span>
            <span className="text-xl font-bold text-orange">
              {formatPrice(order.total)} ل.س
            </span>
          </div>
        </div>

        {order.paymentMethod && (
          <div className="rounded-2xl bg-page p-4">
            <p className="text-xs text-gray-600">طريقة الدفع</p>
            <p className="mt-1 text-sm font-bold text-navy">
              {order.paymentMethod}
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

export function LoadingState() {
  return (
    <div className="mx-auto max-w-7xl animate-pulse space-y-6 px-4 py-10 sm:px-6 lg:px-8">
      <div className="h-6 w-40 rounded-lg bg-gray-200" />
      <div className="h-64 rounded-[30px] bg-gray-200" />
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="h-96 rounded-[28px] bg-gray-200 lg:col-span-2" />
        <div className="h-96 rounded-[28px] bg-gray-200" />
      </div>
    </div>
  );
}

export function ErrorState({ notFound, onRetry }) {
  return (
    <div className="flex min-h-[65vh] items-center justify-center px-4 py-12">
      <div className="w-full max-w-md rounded-[30px] border border-border-warm bg-surface p-8 text-center shadow-xl shadow-navy/5">
        <div className="mx-auto mb-5 flex size-16 items-center justify-center rounded-2xl bg-orange/10 text-orange">
          {notFound ? <Package size={30} /> : <XCircle size={30} />}
        </div>

        <h2 className="text-2xl font-bold text-navy">
          {notFound ? "الطلب غير موجود" : "لم نتمكن من تحميل الطلب"}
        </h2>

        <p className="mt-3 text-sm leading-7 text-gray-600">
          {notFound
            ? "تأكد من صحة الرابط، أو ارجع إلى قائمة طلباتك."
            : "حدثت مشكلة أثناء تحميل التفاصيل. حاول مجدداً."}
        </p>

        <div className="mt-7 flex flex-wrap justify-center gap-3">
          {!notFound && (
            <button
              onClick={onRetry}
              className="rounded-xl bg-orange px-5 py-3 text-sm font-bold text-white transition hover:bg-orange-active"
            >
              حاول مجدداً
            </button>
          )}

          <Link
            to="/account/orders"
            className="rounded-xl border border-border-warm px-5 py-3 text-sm font-bold text-navy transition hover:bg-page"
          >
            العودة إلى طلباتي
          </Link>
        </div>
      </div>
    </div>
  );
}
