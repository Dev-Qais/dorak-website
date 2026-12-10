import { Link, useNavigate, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpLeft,
  CalendarDays,
  CheckCircle2,
  Gamepad2,
  MapPin,
  Package,
  Phone,
  ReceiptText,
  ShieldCheck,
  Sparkles,
  Truck,
  UserRound,
} from "lucide-react";

import { useMyOrder } from "../../../hooks/orders/useMyOrder";
import { useCatalogProduct } from "../../../hooks/catalog/useCatalogProduct";

import {
  STATUS,
  formatDate,
  formatTime,
  SectionTitle,
  ProductCard,
  StatusTimeline,
  DetailTile,
  SummaryCard,
  LoadingState,
  ErrorState,
} from "../components/OrderDetailsComponents";

function OrderDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const { data: order, isLoading, isError, error, refetch } = useMyOrder(id);

  const status = STATUS[order?.status] || STATUS.Pending_Contact;
  const StatusIcon = status.icon;

  const isPurchase = Boolean(
    order?.items?.length && order.items.every((item) => item.type === "buy"),
  );

  if (isLoading) return <LoadingState />;

  if (isError || !order) {
    return (
      <ErrorState
        notFound={error?.response?.status === 404}
        onRetry={refetch}
      />
    );
  }

  return (
    <main className="min-h-screen bg-page pb-16">
      {/* Cinematic hero */}
      <section className="relative isolate overflow-hidden bg-navy text-white">
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -right-32 -top-40 size-[420px] rounded-full bg-orange/25 blur-[110px]" />
          <div className="absolute -bottom-48 left-0 size-[420px] rounded-full bg-purple/30 blur-[120px]" />
          <div className="absolute inset-0 opacity-[0.07] [background-image:linear-gradient(rgba(255,255,255,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.5)_1px,transparent_1px)] [background-size:46px_46px]" />
        </div>

        <div className="mx-auto max-w-7xl px-4 pb-14 pt-7 sm:px-6 sm:pb-20 lg:px-8">
          <button
            onClick={() => navigate("/account/orders")}
            className="mb-10 inline-flex items-center gap-2 text-sm font-bold text-white/65 transition hover:text-white"
          >
            <ArrowRight size={17} />
            طلباتي
          </button>

          <div className="grid items-end gap-10 lg:grid-cols-[1fr_auto]">
            <div>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-bold text-orange backdrop-blur">
                <Sparkles size={15} />
                تجربة دورك مستمرة
              </div>

              <h1 className="max-w-3xl text-3xl font-bold leading-[1.4] sm:text-4xl lg:text-5xl">
                تفاصيل طلبك،
                <span className="block text-orange">وكل لحظة من تجربتك.</span>
              </h1>

              <p className="mt-4 max-w-xl text-sm leading-7 text-white/60 sm:text-base">
                كل ما تحتاج معرفته عن طلبك موجود هنا. تابع التفاصيل، واستكشف
                ألعابك، واستعد للمتعة.
              </p>
            </div>

            <div className="rounded-[26px] border border-white/10 bg-white/[0.07] p-5 backdrop-blur-xl lg:min-w-[290px]">
              <div className="flex items-center justify-between gap-3">
                <span className="text-xs text-white/50">رقم الطلب</span>
                <ReceiptText size={17} className="text-orange" />
              </div>

              <p
                dir="ltr"
                className="mt-3 break-all text-xl font-bold tracking-wide text-white"
              >
                {order.reference || order.id}
              </p>

              <div className="mt-5 flex items-center gap-2 border-t border-white/10 pt-4 text-xs text-white/55">
                <CalendarDays size={15} className="text-orange" />
                {formatDate(order.createdAt)}
                {formatTime(order.createdAt) && (
                  <span className="mr-auto">{formatTime(order.createdAt)}</span>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto -mt-7 max-w-7xl bg-cream  px-4 sm:px-6 lg:px-8">
        {/* Current status */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative overflow-hidden rounded-[28px]  border border-border-warm bg-cream p-5 shadow-xl shadow-navy/5 sm:p-7"
        >
          <div className="absolute bottom-0 right-0 h-1 w-full bg-gradient-to-l from-orange via-yellow to-purple" />

          <div className="flex flex-col   justify-between gap-5 sm:flex-row sm:items-center">
            <div className="flex items-center  gap-4">
              <div
                className={`flex size-14 shrink-0 items-center justify-center rounded-2xl ${status.bg} ${status.color}`}
              >
                <StatusIcon size={27} />
              </div>

              <div >
                <p className="mb-1 text-xs text-gray-600">الحالة الحالية</p>
                <h2 className="text-xl font-bold text-navy sm:text-2xl">
                  {status.label}
                </h2>
                <p className="mt-1 max-w-xl text-sm leading-6 text-gray-600">
                  {status.description}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 self-start rounded-full bg-page px-4 py-2 text-xs font-bold text-gray-600 sm:self-center">
              <span className={`size-2 rounded-full ${status.dot}`} />
              {order.items?.length || 0} منتجات
            </div>
          </div>
        </motion.section>

        <div className="mt-9 grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_350px]">
          {/* Main content */}
          <div className="min-w-0 space-y-10">
            <section>
              <SectionTitle
                label="YOUR COLLECTION"
                title="ألعابك المختارة"
                description="كل لعبة ضمن طلبك، وتفاصيل دليلها عند توفره"
                icon={Gamepad2}
              />

              <div className="space-y-4">
                {order.items?.length ? (
                  order.items.map((item, index) => (
                    <ProductCard
                      key={item.id || item.productId || index}
                      item={item}
                      index={index}
                      useCatalogProduct={useCatalogProduct}
                    />
                  ))
                ) : (
                  <div className="rounded-[26px] border border-border-warm bg-surface p-8 text-center text-sm text-gray-600">
                    لا توجد منتجات مسجلة ضمن هذا الطلب.
                  </div>
                )}
              </div>
            </section>

            <section>
              <SectionTitle
                label="ORDER PROGRESS"
                title="رحلة طلبك"
                description="تابع مراحل طلبك من الاستلام وحتى اكتمال التجربة"
                icon={Truck}
              />

              <StatusTimeline status={order.status} isPurchase={isPurchase} />
            </section>

            <section>
              <SectionTitle
                label="DELIVERY INFORMATION"
                title="تفاصيل الاستلام"
                description="المعلومات المسجلة عند إنشاء الطلب"
                icon={MapPin}
              />

              <div className="grid gap-3 rounded-[26px] border border-border-warm bg-surface p-4 sm:grid-cols-2 sm:p-5">
                <DetailTile
                  icon={UserRound}
                  label="اسم المستلم"
                  value={order.customerName}
                />

                <DetailTile
                  icon={Phone}
                  label="رقم الهاتف"
                  value={order.customerPhone}
                  dir="ltr"
                />

                <DetailTile
                  icon={MapPin}
                  label="المحافظة"
                  value={order.governorateLabel}
                />

                <DetailTile
                  icon={Package}
                  label="تفاصيل العنوان"
                  value={order.addressDetails}
                />
              </div>
            </section>
          </div>

          {/* Sidebar */}
          <aside className="space-y-5 lg:sticky lg:top-6">
            <SummaryCard order={order} />

            <section className="relative isolate overflow-hidden rounded-[26px] bg-navy p-6 text-white">
              <div className="pointer-events-none absolute -left-12 -top-12 -z-10 size-36 rounded-full bg-orange/30 blur-[55px]" />

              <div className="mb-4 flex size-11 items-center justify-center rounded-2xl bg-white/10 text-orange">
                <ShieldCheck size={22} />
              </div>

              <h3 className="text-lg font-bold">تجربتك بتهمنا</h3>
              <p className="mt-2 text-sm leading-7 text-white/60">
                في دورك، هدفنا إنك تعيش تجربة لعب مختلفة. كل تفاصيل طلبك محفوظة
                لتقدر ترجع إلها بأي وقت.
              </p>

              <div className="mt-5 flex items-center gap-2 text-xs font-bold text-yellow">
                <CheckCircle2 size={16} />
                حسابك، طلباتك، وتجربتك
              </div>
            </section>

            <Link
              to="/account/orders"
              className="group flex w-full items-center justify-between rounded-2xl border border-border-warm bg-surface px-5 py-4 text-sm font-bold text-navy transition hover:border-orange hover:text-orange"
            >
              <span className="flex items-center gap-2">
                <ArrowRight size={17} />
                جميع طلباتي
              </span>
              <ArrowUpLeft
                size={17}
                className="transition group-hover:-translate-x-1 group-hover:-translate-y-1"
              />
            </Link>
          </aside>
        </div>
      </div>
    </main>
  );
}

export default OrderDetailsPage;
