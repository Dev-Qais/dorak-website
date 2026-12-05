/**
 * أدوات تحويل نصوص الدليل القادمة من الباك إند إلى بنية جاهزة للعرض.
 *
 * المصدر: GET /box/{slug}
 *  - guideText: نص حر يكتبه الأدمن (أسطر، أو ترقيم داخلي، أو فقرة واحدة).
 *  - componentsChecklist: مصفوفة قطع، وقد تأتي كنص واحد في بعض السجلات القديمة.
 */

/** يحذف علامات الترقيم/التنقيط من بداية السطر: «1.» «2)» «-» «•» */
const stripMarker = (line) =>
  line.replace(/^\s*(?:[-•*–—]|\d+\s*[.)\-–])\s*/, "").trim();

/**
 * يحوّل guideText إلى خطوات مرقّمة:
 *  1) أسطر منفصلة (الحالة الأكثر شيوعاً من لوحة التحكم).
 *  2) سطر واحد يحتوي ترقيماً داخلياً مثل «1. ... 2. ...».
 *  3) فقرة طويلة واحدة: نقسمها على علامات الوقف لتصبح خطوات مقروءة.
 * وإن كان النص قصيراً بلا فواصل، نُعيده كخطوة واحدة.
 */
export function parseGuideSteps(text) {
  if (!text || typeof text !== "string") return [];

  const raw = text.replace(/\r\n?/g, "\n").trim();
  if (!raw) return [];

  let parts = raw
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);

  if (parts.length === 1 && /\d+\s*[.)\-–]/.test(raw)) {
    const byNumber = raw
      .split(/(?=(?:^|\s)\d+\s*[.)\-–]\s)/)
      .map((part) => part.trim())
      .filter(Boolean);

    if (byNumber.length > 1) parts = byNumber;
  }

  if (parts.length === 1 && raw.length > 180) {
    const bySentence = raw
      .split(/(?<=[.!؟])\s+/)
      .map((part) => part.trim())
      .filter(Boolean);

    if (bySentence.length > 1) parts = bySentence;
  }

  return parts.map(stripMarker).filter(Boolean);
}

/** يُطبّع جرد القطع: مصفوفة كما هي، أو نص مفصول بأسطر/فواصل عربية. */
export function toChecklist(value) {
  if (Array.isArray(value)) {
    return value
      .map((item) => (typeof item === "string" ? item.trim() : item))
      .filter(Boolean);
  }

  if (typeof value === "string" && value.trim()) {
    return value
      .split(/\r?\n|،|,/)
      .map((item) => item.trim())
      .filter(Boolean);
  }

  return [];
}
