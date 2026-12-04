import { Link, useLocation, useParams } from "react-router-dom";
import { ArrowLeft, BookOpen, Play, Question } from "@phosphor-icons/react";
import { useCatalogProduct } from "../../../hooks/catalog/useCatalogProduct";

const GUIDE_STEPS = [
  "جهّزوا مساحة اللعب واقرؤوا مكوّنات اللعبة قبل البدء.",
  "وزّعوا القطع على اللاعبين واتفقوا على ترتيب الأدوار.",
  "اتبعوا التعليمات الخاصة بكل دور، واستخدموا البطاقات أو القطع حسب القاعدة.",
  "تنتهي الجولة عند تحقق شرط الفوز الموضّح في قواعد اللعبة.",
];

const FAQS = [
  {
    question: "كم يستغرق شرح اللعبة؟",
    answer: "يمكنكم مشاهدة الدليل بالسرعة التي تناسبكم والعودة لأي خطوة أثناء اللعب.",
  },
  {
    question: "هل أحتاج إلى خبرة سابقة؟",
    answer: "لا، ابدأوا من الخطوات الأساسية واتبعوا ترتيب الأدوار الموضّح.",
  },
  {
    question: "أين أجد مكوّنات اللعبة؟",
    answer: "تظهر المكوّنات داخل صندوق اللعبة، ويمكن مراجعة وصفها في صفحة المنتج.",
  },
];

function getYoutubeEmbedUrl(url) {
  if (!url) return null;

  try {
    const parsed = new URL(url);
    let videoId = null;

    if (parsed.hostname.includes("youtu.be")) {
      videoId = parsed.pathname.slice(1);
    } else if (parsed.hostname.includes("youtube.com")) {
      videoId =
        parsed.searchParams.get("v") ||
        parsed.pathname.split("/embed/")[1]?.split("/")[0] ||
        parsed.pathname.split("/shorts/")[1]?.split("/")[0];
    }

    return videoId
      ? `https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}`
      : null;
  } catch {
    return null;
  }
}

function GameGuidePage() {
  const { slug } = useParams();
  const location = useLocation();
  const { data: product, isLoading, isError } = useCatalogProduct(slug);
  const games = product?.games || [];
  const requestedIndex = Number(location.state?.gameIndex) || 0;
  const gameIndex =
    games.length > 0
      ? Math.min(Math.max(requestedIndex, 0), games.length - 1)
      : 0;
  const selectedGame =
    product?.type === "bundle" ? games[gameIndex] : product;
  const gameName = selectedGame?.name || product?.name || "اللعبة";
  const videoUrl = selectedGame?.rulesVideoUrl || product?.rulesVideoUrl;
  const embedUrl = getYoutubeEmbedUrl(videoUrl);
  const productPath = product
    ? `/catalog/${encodeURIComponent(product.slug || product.id)}`
    : `/catalog/${encodeURIComponent(slug || "")}`;

  return (
    <main
      dir="rtl"
      className="mx-auto min-h-[65vh] w-full max-w-[1000px] px-4 py-8 sm:px-6 sm:py-12 lg:px-8"
    >
      <Link
        to={productPath}
        className="inline-flex items-center gap-2 text-sm font-bold text-[#121F3B] transition-colors hover:text-[#F47929]"
      >
        <ArrowLeft size={17} weight="bold" />
        العودة إلى صفحة المنتج
      </Link>

      {isLoading ? (
        <div className="mt-6 space-y-5">
          <div className="h-12 animate-pulse rounded-xl bg-[#FFF2EB]" />
          <div className="aspect-video animate-pulse rounded-[20px] bg-[#FFF2EB]" />
        </div>
      ) : isError || !product ? (
        <section className="mt-6 rounded-[20px] border-[1.5px] border-[#121F3B] bg-white p-8 text-center shadow-[3px_3px_0_#121F3B]">
          <h1 className="text-xl font-extrabold text-[#121F3B]">
            تعذّر تحميل دليل اللعبة
          </h1>
          <p className="mt-2 text-sm text-[#64748B]">
            ارجع إلى الكتالوج واختر المنتج مجدداً.
          </p>
        </section>
      ) : (
        <>
          <header className="mt-5">
            <p className="text-sm font-bold text-[#6D4092]">دليل اللعب</p>
            <h1 className="mt-1 text-2xl font-extrabold text-[#121F3B] sm:text-3xl">
              كيف تلعب: {gameName}
            </h1>
            {product.type === "bundle" && games.length > 1 && (
              <p className="mt-2 text-sm text-[#64748B]">
                اللعبة {gameIndex + 1} من {games.length} في الباقة
              </p>
            )}
          </header>

          <section className="mt-6 overflow-hidden rounded-[20px] border-[1.5px] border-[#121F3B] bg-white shadow-[3px_3px_0_#121F3B]">
            <div className="flex items-center gap-2 border-b border-[#EFE6E0] bg-[#FFF8F4] px-4 py-3">
              <Play size={18} weight="bold" className="text-[#F47929]" />
              <h2 className="font-extrabold text-[#121F3B]">
                الفيديو التوضيحي
              </h2>
            </div>
            {embedUrl ? (
              <div className="aspect-video bg-[#121F3B]">
                <iframe
                  src={embedUrl}
                  title={`دليل لعب ${gameName}`}
                  className="size-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>
            ) : (
              <div className="flex aspect-video flex-col items-center justify-center gap-3 bg-[#FFF8F4] px-6 text-center">
                <BookOpen size={36} weight="bold" className="text-[#6D4092]" />
                <p className="text-sm font-semibold text-[#64748B]">
                  لا يتوفر فيديو لهذه اللعبة حالياً. يمكنك اتباع خطوات اللعب أدناه.
                </p>
              </div>
            )}
          </section>

          <section className="mt-6 rounded-[20px] border-[1.5px] border-[#121F3B] bg-white p-5 shadow-[3px_3px_0_#121F3B] sm:p-6">
            <h2 className="flex items-center gap-2 text-lg font-extrabold text-[#121F3B]">
              <BookOpen size={19} weight="bold" className="text-[#F47929]" />
              خطوات اللعب
            </h2>
            <ol className="mt-4 space-y-4">
              {GUIDE_STEPS.map((step, index) => (
                <li key={step} className="flex items-start gap-3">
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-full border-[1.5px] border-[#121F3B] bg-[#FBBF24] font-english text-sm font-extrabold text-[#121F3B]">
                    {index + 1}
                  </span>
                  <p className="pt-1 text-sm leading-relaxed text-[#47546A]">
                    {step}
                  </p>
                </li>
              ))}
            </ol>
          </section>

          <section className="mt-6 rounded-[20px] border-[1.5px] border-[#121F3B] bg-white p-5 shadow-[3px_3px_0_#121F3B] sm:p-6">
            <h2 className="flex items-center gap-2 text-lg font-extrabold text-[#121F3B]">
              <Question size={20} weight="bold" className="text-[#6D4092]" />
              أسئلة شائعة
            </h2>
            <div className="mt-3 divide-y divide-[#EFE6E0]">
              {FAQS.map((faq) => (
                <details key={faq.question} className="py-3">
                  <summary className="cursor-pointer font-bold text-[#121F3B]">
                    {faq.question}
                  </summary>
                  <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </section>
        </>
      )}
    </main>
  );
}

export default GameGuidePage;
