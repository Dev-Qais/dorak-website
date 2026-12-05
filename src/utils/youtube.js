/**
 * أدوات موحّدة لتحليل روابط يوتيوب القادمة من الباك إند.
 *
 * الصيغ المدعومة:
 *  - https://www.youtube.com/watch?v=VIDEO_ID
 *  - https://youtu.be/VIDEO_ID
 *  - https://www.youtube.com/embed/VIDEO_ID
 *  - https://www.youtube.com/shorts/VIDEO_ID
 *  - https://www.youtube.com/live/VIDEO_ID
 *  - معرّف فيديو مجرّد (11 حرفاً)
 */

const YOUTUBE_ID_PATTERN = /^[A-Za-z0-9_-]{11}$/;

const PATH_PREFIXES = ["embed", "shorts", "live", "v"];

/** يستخرج معرّف الفيديو من أي صيغة رابط يوتيوب، أو null إن لم يكن رابط يوتيوب. */
export function extractYouTubeId(url) {
  if (!url || typeof url !== "string") return null;

  const raw = url.trim();
  if (!raw) return null;

  // معرّف مجرّد بدون رابط
  if (YOUTUBE_ID_PATTERN.test(raw)) return raw;

  let parsed;

  try {
    parsed = new URL(raw.startsWith("//") ? `https:${raw}` : raw);
  } catch {
    try {
      // روابط مكتوبة بدون بروتوكول: youtu.be/xxxx
      parsed = new URL(`https://${raw}`);
    } catch {
      return null;
    }
  }

  const host = parsed.hostname.replace(/^www\./i, "").toLowerCase();
  const isShortHost = host === "youtu.be";
  const isYouTubeHost =
    isShortHost ||
    host === "youtube.com" ||
    host === "m.youtube.com" ||
    host === "music.youtube.com" ||
    host === "youtube-nocookie.com";

  if (!isYouTubeHost) return null;

  const segments = parsed.pathname.split("/").filter(Boolean);

  let candidate = null;

  if (isShortHost) {
    candidate = segments[0] || null;
  } else if (parsed.searchParams.get("v")) {
    candidate = parsed.searchParams.get("v");
  } else if (segments.length > 1 && PATH_PREFIXES.includes(segments[0])) {
    candidate = segments[1];
  } else if (segments.length === 1) {
    candidate = segments[0];
  }

  if (!candidate) return null;

  // تنظيف أي لواحق مثل VIDEO_ID?t=10 أو VIDEO_ID&feature=share
  const cleaned = candidate.split(/[?&#]/)[0];

  return YOUTUBE_ID_PATTERN.test(cleaned) ? cleaned : null;
}

/** رابط التضمين داخل الموقع. نتجنّب youtube-nocookie.com لأنه يرفع نسبة حظر البوت على localhost. */
export function buildYouTubeEmbedUrl(videoId) {
  if (!videoId) return null;

  const origin =
    typeof window !== "undefined" && window.location?.origin
      ? window.location.origin
      : "";

  const params = [
    "rel=0",
    "modestbranding=1",
    "playsinline=1",
    origin ? `origin=${encodeURIComponent(origin)}` : null,
  ].filter(Boolean);

  return `https://www.youtube.com/embed/${videoId}?${params.join("&")}`;
}

/** رابط المشاهدة المباشر على يوتيوب. */
export function buildYouTubeWatchUrl(videoId) {
  return videoId ? `https://www.youtube.com/watch?v=${videoId}` : null;
}

/**
 * يحوّل رابط الفيديو القادم من الباك إند إلى ما تحتاجه الواجهة:
 *  - videoId: معرّف الفيديو إن كان رابط يوتيوب.
 *  - embedUrl: رابط التضمين داخل الصفحة (null إن لم يكن يوتيوب).
 *  - watchUrl: رابط الفتح الخارجي (رابط يوتيوب، أو الرابط الأصلي كما هو).
 *  - isYouTube: هل تمكّنا من استخراج معرّف يوتيوب.
 */
export function getVideoLinks(url) {
  const videoId = extractYouTubeId(url);
  const original = typeof url === "string" ? url.trim() : "";

  return {
    videoId,
    embedUrl: buildYouTubeEmbedUrl(videoId),
    watchUrl: buildYouTubeWatchUrl(videoId) || original || null,
    isYouTube: Boolean(videoId),
  };
}
