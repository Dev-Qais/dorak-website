
import { useState } from "react";
import {
  Link,
  useLocation,
  useParams,
  useSearchParams,
} from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Play,
  Users,
  Clock,
  Smiley,
  Strategy,
  ShareNetwork,
  Fire,
  ShieldCheck,
  WhatsappLogo,
  Plus,
  Minus,
  YoutubeLogo,
  VideoCameraSlash,
} from "@phosphor-icons/react";

import { useCatalogProduct } from "../../../hooks/catalog/useCatalogProduct";
import { getVideoLinks } from "../../../utils/youtube";

const GUIDE_STEPS = [
  {
    title: "وزّع الأدوار بسرية:",
    description:
      "يوزّع الراوي بطاقة دور واحدة لكل لاعب (مافيا، محقق، طبيب، مواطن) دون أن يكشفها أحد.",
  },
  {
    title: "مرحلة الليل (إغلاق العيون):",
    description:
      "يغلق الجميع عيونهم، ثم تستيقظ المافيا لاختيار ضحية، يليها الطبيب للحماية والمحقق للتحري.",
  },
  {
    title: "مرحلة النهار (النقاش والتصويت):",
    description:
      "يستيقظ الجميع لمعرفة ما حدث، ويتناقشون للتصويت وإخراج الشخص المشتبه به.",
  },
];

const FAQS = [
  {
    question: "هل يمكن للطبيب حماية نفسه؟",
    answer:
      "نعم، يحق للطبيب حماية نفسه ليلة واحدة فقط، لكن لا يمكنه حماية نفس الشخص ليلتين متتاليتين.",
  },
  {
    question: "ماذا يفعل اللاعب بعد خروجه من الجولة؟",
    answer:
      "يمكن للاعب متابعة الجولة كمشاهد دون التدخل في مجرياتها أو التأثير على قرارات اللاعبين.",
  },
  {
    question: "كم عدد أفراد المافيا حسب عدد اللاعبين؟",
    answer:
      "يعتمد عدد أفراد المافيا على عدد اللاعبين المشاركين، ويُفضّل الاتفاق على توزيع الأدوار قبل بداية الجولة.",
  },
];

function formatNumber(value) {
  return new Intl.NumberFormat("ar-SY").format(value || 0);
}

function getPlayersLabel(min, max) {
  if (!min && !max) return "عدد اللاعبين غير محدد";
  if (min === max) return `${min} لاعبين`;
  return `${min}-${max} لاعبين`;
}

function SectionTitle({ children }) {
  return (
    <h2 className="flex items-center gap-2 text-base font-extrabold text-[#121F3B] sm:text-lg">
      <span className="h-0 w-0 border-y-[6px] border-r-[9px] border-y-transparent border-r-[#121F3B]" />
      {children}
    </h2>
  );
}

function GameGuidePage() {
  const { slug } = useParams();
  const location = useLocation();
  const [searchParams] = useSearchParams();

  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

  const {
    data: product,
    isLoading,
    isError,
  } = useCatalogProduct(slug);

  const games = product?.games || [];

  // اللعبة المختارة تأتي إمّا من حالة التنقّل (البطاقة داخل صفحة الباقة) أو من ?game= في الرابط (مثل QR).
  const stateIndex = Number.parseInt(location.state?.gameIndex, 10);
  const queryIndex = Number.parseInt(searchParams.get("game"), 10);

  const requestedIndex = Number.isInteger(stateIndex)
    ? stateIndex
    : Number.isInteger(queryIndex)
      ? queryIndex
      : 0;

  const gameIndex =
    games.length > 0
      ? Math.min(Math.max(requestedIndex, 0), games.length - 1)
      : 0;

  const isBundle = product?.type === "bundle" && games.length > 0;
  const selectedGame = isBundle ? games[gameIndex] : product;

  const gameName = selectedGame?.name || product?.name || "اللعبة";

  // في الباقات نأخذ فيديو اللعبة المختارة تحديداً، ولا نرجع لفيديو الباقة إلا للمنتج المفرد.
  const videoUrl = isBundle
    ? selectedGame?.rulesVideoUrl || null
    : product?.rulesVideoUrl || null;

  const { embedUrl, watchUrl, isYouTube } = getVideoLinks(videoUrl);
  const hasVideo = Boolean(watchUrl);

  const gameImage =
    selectedGame?.image ||
    selectedGame?.cover ||
    product?.cover ||
    null;

  const productPath = product
    ? `/catalog/${encodeURIComponent(product.slug || product.id)}`
    : `/catalog/${encodeURIComponent(slug || "")}`;

  const playersMin = product?.playersMin || 1;
  const playersMax = product?.playersMax || playersMin;
  const playTime = selectedGame?.playTime || product?.playTime || 0;
  const ageMin = selectedGame?.ageMin || product?.ageMin || 0;

  const handleShare = async () => {
    const shareData = {
      title: `دليل لعب ${gameName}`,
      text: `تعرف على طريقة لعب ${gameName} مع دورك`,
      url: window.location.href,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        await navigator.clipboard.writeText(window.location.href);
      }
    } catch (error) {
      if (error.name !== "AbortError") {
        console.error("تعذّرت مشاركة الرابط:", error);
      }
    }
  };

  return (
    <main
      dir="rtl"
      className="mx-auto min-h-[65vh] w-full max-w-[1080px] px-4 pb-10 pt-5 sm:px-6 sm:pb-12 lg:px-5 lg:pt-6"
    >
      {isLoading ? (
        <div className="space-y-6">
          <div className="h-10 animate-pulse rounded-xl bg-[#FFF2EB]" />
          <div className="h-12 animate-pulse rounded-xl bg-[#FFF2EB]" />
          <div className="aspect-[2.48] animate-pulse rounded-2xl bg-[#FFF2EB]" />
          <div className="h-60 animate-pulse rounded-2xl bg-[#FFF2EB]" />
        </div>
      ) : isError || !product ? (
        <section className="rounded-2xl border-2 border-[#121F3B] bg-white p-8 text-center shadow-[3px_3px_0_#121F3B]">
          <h1 className="text-xl font-extrabold text-[#121F3B]">
            تعذّر تحميل دليل اللعبة
          </h1>

          <p className="mt-2 text-sm text-[#64748B]">
            ارجع إلى الكتالوج واختر المنتج مجدداً.
          </p>

          <Link
            to="/catalog"
            className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#F47929] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#e5681c]"
          >
            العودة إلى الكتالوج
            <ArrowLeft size={16} weight="bold" />
          </Link>
        </section>
      ) : (
        <>
          {/* Sub Header */}
          <div className="flex flex-row-reverse flex-wrap items-center justify-between gap-4">
            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center gap-2 rounded-lg border border-[#121F3B] bg-white px-4 py-2.5 text-xs font-bold text-[#121F3B] transition-colors hover:border-[#F47929] hover:text-[#F47929] sm:text-sm"
            >
              <ShareNetwork size={16} weight="bold" />
              مشاركة الدليل
            </button>

            <div className="flex flex-row-reverse flex-wrap items-center gap-2">
              <span className="rounded-full border border-[#F47929]/30 bg-[#FFC233] px-3 py-1.5 text-[10px] font-extrabold text-[#121F3B] sm:text-xs">
                دليل QR السريع
              </span>

              <Link
                to={productPath}
                className="inline-flex items-center gap-2 rounded-lg border border-[#121F3B] bg-white px-3 py-2.5 text-xs font-bold text-[#121F3B] transition-colors hover:border-[#F47929] hover:text-[#F47929] sm:px-4 sm:text-sm"
              >
                <ArrowRight size={15} weight="bold" />
                العودة للعبة
              </Link>
            </div>
          </div>

          {/* Title and Specs */}
          <header className="mt-5 sm:mt-6">
            <h1 className="text-xl font-extrabold leading-tight text-[#121F3B] sm:text-2xl lg:text-[28px]">
              كيف تلعب: {gameName}
            </h1>

            {product.type === "bundle" && games.length > 1 && (
              <p className="mt-2 text-xs text-[#64748B]">
                اللعبة {gameIndex + 1} من {games.length} في الباقة
              </p>
            )}

            <div className="mt-4 flex flex-wrap items-center gap-2">
              <div className="inline-flex items-center gap-2 rounded-lg border border-[#F0DCD0] bg-[#FFF8F4] px-3 py-2 text-[11px] font-bold text-[#121F3B]">
                <Strategy size={15} className="text-[#F47929]" />
                الصعوبة: خفيفة
              </div>

              <div className="inline-flex items-center gap-2 rounded-lg border border-[#F0DCD0] bg-[#FFF8F4] px-3 py-2 text-[11px] font-bold text-[#121F3B]">
                <Smiley size={15} className="text-[#F47929]" />
                +{formatNumber(ageMin)} سنوات
              </div>

              <div className="inline-flex items-center gap-2 rounded-lg border border-[#F0DCD0] bg-[#FFF8F4] px-3 py-2 text-[11px] font-bold text-[#121F3B]">
                <Clock size={15} className="text-[#F47929]" />
                {formatNumber(playTime)} دقيقة
              </div>

              <div className="inline-flex items-center gap-2 rounded-lg border border-[#F0DCD0] bg-[#FFF8F4] px-3 py-2 text-[11px] font-bold text-[#121F3B]">
                <Users size={15} className="text-[#F47929]" />
                {getPlayersLabel(playersMin, playersMax)}
              </div>
            </div>
          </header>

          {/* Video Card */}
          <section className="mt-5 overflow-hidden rounded-2xl border-2 border-[#121F3B] bg-[#354057] shadow-[3px_3px_0_#121F3B] sm:mt-6">
            <div className="relative flex min-h-[230px] items-center justify-center overflow-hidden bg-[#354057] sm:min-h-[320px] lg:h-[368px]">
              {/* Background Pattern */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-[0.08]"
                style={{
                  backgroundImage:
                    "radial-gradient(circle at 20% 20%, #ffffff 1px, transparent 1.5px), radial-gradient(circle at 70% 65%, #ffffff 1px, transparent 1.5px)",
                  backgroundSize: "34px 34px",
                }}
              />

              {isVideoPlaying && embedUrl ? (
                <iframe
                  src={`${embedUrl}&autoplay=1`}
                  title={`شرح قواعد ${gameName}`}
                  className="absolute inset-0 size-full"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  loading="lazy"
                />
              ) : !hasVideo ? (
                <div className="relative z-10 flex max-w-[420px] flex-col items-center gap-3 px-6 py-10 text-center">
                  <span className="flex size-14 items-center justify-center rounded-full border-2 border-white/25 bg-white/10 text-white">
                    <VideoCameraSlash size={26} weight="bold" />
                  </span>

                  <h2 className="text-sm font-extrabold text-white sm:text-base">
                    لا يوجد فيديو شرح لهذه اللعبة بعد
                  </h2>

                  <p className="text-[11px] leading-6 text-white/70 sm:text-xs">
                    تابع الخطوات المكتوبة بالأسفل لتحضير {gameName} والبدء
                    بالجولة، وسنضيف الفيديو قريباً.
                  </p>
                </div>
              ) : (
                <>
                  {gameImage ? (
                    <img
                      src={gameImage}
                      alt={gameName}
                      className="relative z-10 h-[230px] w-auto max-w-[75%] rounded-lg object-contain sm:h-[300px] lg:h-[350px]"
                    />
                  ) : (
                    <div className="relative z-10 flex h-[230px] w-40 items-center justify-center rounded-xl border border-white/10 bg-[#121F3B] text-center text-lg font-extrabold text-white sm:h-[300px]">
                      {gameName}
                    </div>
                  )}

                  {embedUrl ? (
                    <button
                      type="button"
                      onClick={() => setIsVideoPlaying(true)}
                      aria-label={`تشغيل فيديو شرح قواعد ${gameName}`}
                      className="absolute left-1/2 top-1/2 z-20 flex size-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-[#F47929] text-white shadow-lg transition-transform hover:scale-110 sm:size-[68px]"
                    >
                      <Play size={29} weight="fill" />
                    </button>
                  ) : (
                    <a
                      href={watchUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`مشاهدة فيديو شرح قواعد ${gameName}`}
                      className="absolute left-1/2 top-1/2 z-20 flex size-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-[#F47929] text-white shadow-lg transition-transform hover:scale-110 sm:size-[68px]"
                    >
                      <Play size={29} weight="fill" />
                    </a>
                  )}
                </>
              )}
            </div>

            <div className="flex min-h-[48px] flex-wrap items-center justify-between gap-3 bg-[#182746] px-4 py-3 text-white">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-white/15 px-2.5 py-1 font-english text-[10px] font-bold">
                  01:15
                </span>

                {hasVideo && (
                  <a
                    href={watchUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    /* اللون موضوع على الأبناء لأن القاعدة العامة a { color: inherit } في index.css تتجاوز لون الرابط نفسه */
                    className="group inline-flex items-center gap-1.5 rounded-lg border-[1.5px] border-white bg-white px-3 py-1.5 shadow-sm transition-colors hover:bg-[#FFF2EB]"
                  >
                    <YoutubeLogo
                      size={16}
                      weight="bold"
                      className="text-[#C81E1E] transition-colors group-hover:text-[#FF0000]"
                    />

                    <span className="text-[11px] font-extrabold text-[#C81E1E] transition-colors group-hover:text-[#FF0000] sm:text-xs">
                      مشاهدة على يوتيوب
                    </span>
                  </a>
                )}
              </div>

              <p className="text-right text-[11px] font-bold sm:text-xs">
                شرح قواعد {gameName} — شاهد قبل البدء
              </p>
            </div>
          </section>

          {hasVideo && isYouTube && (
            <p className="mt-2 flex items-start gap-1.5 text-[10px] leading-5 text-[#64748B] sm:text-[11px]">
              <YoutubeLogo
                size={14}
                weight="bold"
                className="mt-0.5 shrink-0 text-[#C81E1E]"
              />
              في حال لم يعمل الفيديو داخل الصفحة بسبب قيود المتصفح، يمكنك
              مشاهدته مباشرة عبر زر «مشاهدة على يوتيوب».
            </p>
          )}

          {/* Setup Steps */}
          <section className="mt-6 sm:mt-7">
            <SectionTitle>تحضير اللعبة في 3 خطوات</SectionTitle>

            <ol className="mt-4 space-y-3">
              {GUIDE_STEPS.map((step, index) => (
                <li
                  key={step.title}
                  className="flex min-h-[76px] items-center gap-3 rounded-xl border border-[#F0DCD0] bg-[#FFF8F4] px-4 py-3 sm:px-5"
                >
                  <div className="flex size-7 shrink-0 items-center justify-center rounded-full border border-[#F47929] bg-white font-english text-xs font-bold text-[#F47929]">
                    {index + 1}
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="text-xs font-extrabold text-[#121F3B] sm:text-sm">
                      {step.title}
                    </h3>

                    <p className="mt-1 text-[11px] leading-5 text-[#475569] sm:text-xs sm:leading-6">
                      {step.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          {/* How To Win */}
          <section className="mt-6 sm:mt-7">
            <SectionTitle>كيف تفوز في الجولة؟</SectionTitle>

            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <article className="rounded-xl border border-[#F0D0BE] bg-white p-4">
                <h3 className="flex items-center gap-2 text-xs font-extrabold text-[#121F3B] sm:text-sm">
                  <Fire size={17} weight="fill" className="text-[#F47929]" />
                  فوز المافيا
                </h3>

                <p className="mt-2 text-[11px] leading-6 text-[#475569] sm:text-xs">
                  تفوز المافيا فور تساوي عدد أعضائها المتبقين مع عدد المواطنين
                  في الطاولة.
                </p>
              </article>

              <article className="rounded-xl border border-[#F0D0BE] bg-white p-4">
                <h3 className="flex items-center gap-2 text-xs font-extrabold text-[#121F3B] sm:text-sm">
                  <ShieldCheck
                    size={17}
                    weight="bold"
                    className="text-[#6D4092]"
                  />
                  فوز المواطنين
                </h3>

                <p className="mt-2 text-[11px] leading-6 text-[#475569] sm:text-xs">
                  ينجح المواطنون إذا تمكّنوا من كشف وإخراج جميع أفراد المافيا
                  عبر التصويت النهاري.
                </p>
              </article>
            </div>
          </section>

          {/* FAQ */}
          <section className="mt-6 sm:mt-7">
            <SectionTitle>أسئلة سريعة أثناء اللعب</SectionTitle>

            <div className="mt-4 space-y-3">
              {FAQS.map((faq, index) => {
                const isOpen = openFaq === index;

                return (
                  <article
                    key={faq.question}
                    className={`overflow-hidden rounded-xl border-2 border-[#121F3B] transition-shadow ${
                      isOpen
                        ? "bg-[#FFF8F4] shadow-[3px_3px_0_#F47929]"
                        : "bg-white shadow-[3px_3px_0_#121F3B]"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setOpenFaq(isOpen ? -1 : index)
                      }
                      aria-expanded={isOpen}
                      className="flex min-h-[66px] w-full items-center justify-between gap-4 px-4 py-3 text-right sm:px-5"
                    >
                      <span className="min-w-0 flex-1 text-xs font-extrabold leading-6 text-[#121F3B] sm:text-sm">
                        {faq.question}
                      </span>

                      <span
                        className={`flex size-[30px] shrink-0 items-center justify-center rounded-full border-[1.5px] border-[#121F3B] ${
                          isOpen
                            ? "bg-[#F47929] text-[#121F3B]"
                            : "bg-[#FFF2EB] text-[#121F3B]"
                        }`}
                      >
                        {isOpen ? (
                          <Minus size={16} weight="bold" />
                        ) : (
                          <Plus size={16} weight="bold" />
                        )}
                      </span>
                    </button>

                    {isOpen && (
                      <div className="px-4 pb-4 sm:px-5">
                        <p className="text-[11px] leading-6 text-[#475569] sm:text-xs">
                          {faq.answer}
                        </p>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          </section>

          {/* Booking CTA */}
          <section className="mt-7 flex flex-col gap-4 rounded-xl border-2 border-[#121F3B] bg-[#FFF2EB] p-4 shadow-[3px_3px_0_#121F3B] sm:flex-row sm:items-center sm:justify-between sm:px-5 sm:py-4">
            <div className="min-w-0">
              <h2 className="text-xs font-extrabold text-[#121F3B] sm:text-sm">
                أعجبتك اللعبة وتريد تجربتها في سهرتك؟
              </h2>

              <p className="mt-1 text-[10px] leading-5 text-[#64748B] sm:text-xs">
                اكتشف اللعبة وتفاصيل خيارات الإيجار والشراء المتاحة.
              </p>
            </div>

            <Link
              to={productPath}
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-[#F47929] px-4 py-3 text-xs font-extrabold text-white transition-colors hover:bg-[#e5681c]"
            >
              احجز الباقة الآن
              <ArrowLeft size={16} weight="bold" />
            </Link>
          </section>

          {/* Support */}
          <a
            href="https://wa.me/"
            target="_blank"
            rel="noreferrer"
            className="mt-5 flex items-center justify-center gap-2 text-center text-[10px] font-medium text-[#64748B] transition-colors hover:text-[#F47929] sm:text-xs"
          >
            <WhatsappLogo size={16} weight="fill" className="text-[#25D366]" />
            قطعة ناقصة أو استفسار عن قاعدة؟ تواصل معنا عبر واتساب
          </a>
        </>
      )}
    </main>
  );
}

export default GameGuidePage;
