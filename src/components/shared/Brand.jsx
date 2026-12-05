import DorakWordmark from "./brand/DorakWordmark";
import DorakIcon from "./brand/DorakIcon";

// الكحلي الأصلي للوغو، والكريمي هو خلفية الموقع --color-page في index.css،
// وكحلي الفوتر #121F3B هو لون خلفية الفوتر نفسه (لحجر النرد الغامق).
const BRAND_NAVY = "#142B4E";
const BRAND_CREAM = "#FFF8F4";
const FOOTER_NAVY = "#121F3B";

/**
 * لوغو دورك. light = true للخلفيات الداكنة (الفوتر):
 * الكلمة وإطار حرف D باللون الكريمي، وحجر النرد غامق بلون الفوتر
 * ونقاطه كريمية فاتحة، والمثلث البرتقالي كما هو.
 * بدونها يبقى اللوغو كحلياً كما في الهيدر.
 */
function Brand({ size = 30, className = "", light = false }) {
  const scale = size / 30;

  const markColor = light ? BRAND_CREAM : BRAND_NAVY;

  return (
    <div className={`flex items-center gap-2 ${className}`} dir="ltr">
      <DorakWordmark
        width={47.103 * scale}
        height={22 * scale}
        color={markColor}
      />

      <DorakIcon
        width={34.728 * scale}
        height={size}
        frameColor={markColor}
        dotColor={light ? BRAND_CREAM : BRAND_NAVY}
        faceColor={light ? FOOTER_NAVY : "none"}
      />
    </div>
  );
}

export default Brand;
