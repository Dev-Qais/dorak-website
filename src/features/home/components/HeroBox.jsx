

import { motion } from "framer-motion";
import { INITIAL_MOTION_VARS } from "../hooks/useHeroAnimation";

import leftFaceImg from "../../../assets/icons/left.png";
import rightFaceImg from "../../../assets/icons/right.png";
import lidOuterImg from "../../../assets/icons/above.png";
import cover1Img from "../../../assets/icons/cover1.png";
import cover2Img from "../../../assets/icons/cover2.png";
import cover3Img from "../../../assets/icons/cover3.png";

/**
 * كلاسات موحّدة لصور أوجه الصندوق (right.png / left.png / above.png).
 * الصور الآن مربّعة ومستقيمة، والإمالة تأتي من تحويل الـ3D على المكعّب نفسه
 * (rotateY/rotateX + perspective)، لذلك لا نضيف أي skew على الصورة.
 * - size-full + object-cover: تملأ الوجه 144×144 بالضبط دون خروج عن حدوده.
 * - transform-gpu + backface-visibility: حواف ناعمة وعدم تكسّر أثناء الدوران.
 */
const FACE_IMAGE_CLASS =
  `size-full select-none object-cover object-center transform-gpu
   [backface-visibility:hidden] [-webkit-backface-visibility:hidden]`;

export function HeroBox({ boxMotion, lidMotion, coversMotion }) {
  return (
    <>
      {/* ================= مجسم الصندوق ثلاثي الأبعاد ================= */}
      <motion.div
        style={{
          ...INITIAL_MOTION_VARS,
          transformOrigin: "0 0",
          transformStyle: "preserve-3d",
        }}
        transformTemplate={({ rotateX = "0deg", rotateY = "0deg" }) =>
          `var(--motion-layout-transform, translate(0px)) translate(calc(var(--motion-origin-x, 0) * 1%), calc(var(--motion-origin-y, 0) * 1%)) var(--motion-design-transform-inverse, matrix(1, 0, 0, 1, 0, 0)) scale(1, var(--motion-scale-y, 1)) var(--motion-design-transform, matrix(1, 0, 0, 1, 0, 0)) translate(calc(var(--motion-origin-x, 0) * -1%), calc(var(--motion-origin-y, 0) * -1%)) translate(50%, 50%) rotateX(${rotateX}) rotateY(${rotateY}) translate(-50%, -50%)`
        }
        {...boxMotion}
        className="absolute left-[228px] top-[274px] size-[144px]"
      >
        {/* الوجه الأمامي */}
        <div style={{ transformStyle: "preserve-3d" }} className="absolute inset-0">
          <div
            style={{
              backfaceVisibility: "hidden",
              WebkitBackfaceVisibility: "hidden",
              transform: "translateZ(72px)",
            }}
            className="absolute inset-0 border-2 border-[#121f3b]"
          >
            <img
              alt="DORAK Box Front"
              draggable={false}
              className={FACE_IMAGE_CLASS}
              src={rightFaceImg}
            />
          </div>
        </div>

        {/* الوجه الخلفي */}
        <div
          style={{ transformStyle: "preserve-3d", transform: "rotateY(180deg)" }}
          className="absolute inset-0"
        >
          <div
            style={{
              backfaceVisibility: "hidden",
              WebkitBackfaceVisibility: "hidden",
              transform: "translateZ(72px)",
            }}
            className="absolute inset-0 border-2 border-[#121f3b]"
          >
            <img
              alt=""
              draggable={false}
              className={FACE_IMAGE_CLASS}
              src={rightFaceImg}
            />
          </div>
        </div>

        {/* الوجه الأيسر */}
        <div
          style={{ transformStyle: "preserve-3d", transform: "rotateY(-90deg)" }}
          className="absolute inset-0"
        >
          <div
            style={{
              backfaceVisibility: "hidden",
              WebkitBackfaceVisibility: "hidden",
              transform: "translateZ(72px)",
            }}
            className="absolute inset-0 border-2 border-[#121f3b]"
          >
            <img
              alt="DORAK Box Side"
              draggable={false}
              className={FACE_IMAGE_CLASS}
              src={leftFaceImg}
            />
            <div className="absolute inset-[-2px] bg-[#121f3b] opacity-[0.12]" />
          </div>
        </div>

        {/* الوجه الأيمن */}
        <div
          style={{ transformStyle: "preserve-3d", transform: "rotateY(90deg)" }}
          className="absolute inset-0"
        >
          <div
            style={{
              backfaceVisibility: "hidden",
              WebkitBackfaceVisibility: "hidden",
              transform: "translateZ(72px)",
            }}
            className="absolute inset-0 border-2 border-[#121f3b]"
          >
            <img
              alt=""
              draggable={false}
              className={FACE_IMAGE_CLASS}
              src={rightFaceImg}
            />
          </div>
        </div>

        {/* قاعدة الصندوق السفلية */}
        <div
          style={{ transformStyle: "preserve-3d", transform: "rotateX(-90deg)" }}
          className="absolute inset-0"
        >
          <div
            style={{ transform: "translateZ(72px)" }}
            className="absolute inset-0 bg-[#121f3b] shadow-[0_18px_24px_rgba(18,31,59,0.35)]"
          />
        </div>

        {/* مفصل الغطاء العلوي */}
        <motion.div
          style={{
            transformOrigin: "0 0",
            transformStyle: "preserve-3d",
          }}
          transformTemplate={({ z = "0px", rotateX = "0deg" }) =>
            `translate(50%, 0%) translateZ(${z}) rotateX(${rotateX}) translate(-50%, 0%)`
          }
          {...lidMotion}
          className="absolute left-0 top-0 size-[144px]"
        >
          <div
            style={{
              backfaceVisibility: "hidden",
              WebkitBackfaceVisibility: "hidden",
              transform: "translateZ(0.4px)",
            }}
            className="absolute inset-0 border-2 border-[#121f3b]"
          >
            <img
              alt="DORAK Box Lid"
              draggable={false}
              className={FACE_IMAGE_CLASS}
              src={lidOuterImg}
            />
          </div>

          <div
            style={{
              backfaceVisibility: "hidden",
              WebkitBackfaceVisibility: "hidden",
              transform: "translateZ(-0.4px) rotateX(180deg)",
            }}
            className="absolute inset-0 border-[6px] border-[#f47929] bg-[#121f3b]"
          />
        </motion.div>

        {/* تجويف الصندوق الداخلي */}
        <div
          style={{
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
            transform: "translateZ(70px) rotateY(180deg)",
          }}
          className="absolute left-[2px] top-[2px] size-[140px] bg-gradient-to-b from-[#1a2c52] to-[#091122]"
        >
          <div className="h-[8px] w-[140px] bg-[#f47929]" />
        </div>

        <div
          style={{
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
            transform: "translateZ(-70px)",
          }}
          className="absolute left-[2px] top-[2px] size-[140px] bg-gradient-to-b from-[#1a2c52] to-[#091122]"
        >
          <div className="h-[8px] w-[140px] bg-[#f47929]" />
        </div>

        <div
          style={{ transformStyle: "preserve-3d", transform: "rotateY(90deg)" }}
          className="absolute inset-0"
        >
          <div
            style={{
              backfaceVisibility: "hidden",
              WebkitBackfaceVisibility: "hidden",
              transform: "translateZ(-70px)",
            }}
            className="absolute left-[2px] top-[2px] size-[140px] bg-gradient-to-b from-[#1a2c52] to-[#091122]"
          >
            <div className="h-[8px] w-[140px] bg-[#f47929]" />
          </div>
        </div>

        <div
          style={{ transformStyle: "preserve-3d", transform: "rotateY(-90deg)" }}
          className="absolute inset-0"
        >
          <div
            style={{
              backfaceVisibility: "hidden",
              WebkitBackfaceVisibility: "hidden",
              transform: "translateZ(-70px)",
            }}
            className="absolute left-[2px] top-[2px] size-[140px] bg-gradient-to-b from-[#1a2c52] to-[#091122]"
          >
            <div className="h-[8px] w-[140px] bg-[#f47929]" />
          </div>
        </div>

        <div
          style={{ transformStyle: "preserve-3d", transform: "rotateX(90deg)" }}
          className="absolute inset-0"
        >
          <div
            style={{
              backfaceVisibility: "hidden",
              WebkitBackfaceVisibility: "hidden",
              transform: "translateZ(-70px)",
            }}
            className="absolute left-[2px] top-[2px] size-[140px] bg-gradient-to-b from-[#1a2c52] to-[#091122]"
          />
        </div>
      </motion.div>

      {/* ================= مروحة أغلفة الألعاب ================= */}
      <div
        style={{ transformStyle: "preserve-3d", transform: "translateZ(40px)" }}
        className="absolute left-[207px] top-[8px] h-[278px] w-[186px]"
      >
        {/* الغلاف 1: Equinox */}
        <motion.div
          style={{
            ...INITIAL_MOTION_VARS,
            transformOrigin: "0 0",
            boxShadow: "3px 3px 0px #121f3b",
          }}
          transformTemplate={({ z = "0px", rotateY = "0deg", rotateZ = "0deg" }) =>
            `var(--motion-layout-transform, translate(0px)) translate(calc(var(--motion-origin-x, 0) * 1%), calc(var(--motion-origin-y, 0) * 1%)) var(--motion-design-transform-inverse, matrix(1, 0, 0, 1, 0, 0)) translate(calc(var(--motion-translate-x, 0) * 1px), calc(var(--motion-translate-y, 0) * 1px)) scale(var(--motion-scale-x, 1), var(--motion-scale-y, 1)) var(--motion-design-transform, matrix(1, 0, 0, 1, 0, 0)) translate(calc(var(--motion-origin-x, 0) * -1%), calc(var(--motion-origin-y, 0) * -1%)) translate(50%, 50%) translateZ(${z}) rotateY(${rotateY}) rotateZ(${rotateZ}) translate(-50%, -50%)`
          }
          {...coversMotion.cover1}
          className="absolute left-[-155px] top-[6px] h-[248px] w-[186px] overflow-hidden rounded-[14px] border-2 border-[#121f3b]"
        >
          <img alt="Equinox" className="size-full object-cover" src={cover1Img} />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              backgroundImage:
                "linear-gradient(127deg, rgba(255,255,255,0.14) 0%, rgba(255,255,255,0) 45%, rgba(255,255,255,0) 100%)",
            }}
          />
        </motion.div>

        {/* الغلاف 3: Metropolys */}
        <motion.div
          style={{
            ...INITIAL_MOTION_VARS,
            transformOrigin: "0 0",
            boxShadow: "3px 3px 0px #121f3b",
          }}
          transformTemplate={({ z = "0px", rotateY = "0deg", rotateZ = "0deg" }) =>
            `var(--motion-layout-transform, translate(0px)) translate(calc(var(--motion-origin-x, 0) * 1%), calc(var(--motion-origin-y, 0) * 1%)) var(--motion-design-transform-inverse, matrix(1, 0, 0, 1, 0, 0)) translate(calc(var(--motion-translate-x, 0) * 1px), calc(var(--motion-translate-y, 0) * 1px)) scale(var(--motion-scale-x, 1), var(--motion-scale-y, 1)) var(--motion-design-transform, matrix(1, 0, 0, 1, 0, 0)) translate(calc(var(--motion-origin-x, 0) * -1%), calc(var(--motion-origin-y, 0) * -1%)) translate(50%, 50%) translateZ(${z}) rotateY(${rotateY}) rotateZ(${rotateZ}) translate(-50%, -50%)`
          }
          {...coversMotion.cover3}
          className="absolute left-[155px] top-[-18px] h-[248px] w-[186px] overflow-hidden rounded-[14px] border-2 border-[#121f3b]"
        >
          <img alt="Metropolys" className="size-full object-cover" src={cover3Img} />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              backgroundImage:
                "linear-gradient(127deg, rgba(255,255,255,0.14) 0%, rgba(255,255,255,0) 45%, rgba(255,255,255,0) 100%)",
            }}
          />
        </motion.div>

        {/* الغلاف 2: Jenga */}
        <motion.div
          style={{
            ...INITIAL_MOTION_VARS,
            transformOrigin: "0 0",
            boxShadow: "3px 3px 0px #121f3b",
          }}
          transformTemplate={({ z = "0px", rotateZ = "0deg" }) =>
            `var(--motion-layout-transform, translate(0px)) translate(calc(var(--motion-origin-x, 0) * 1%), calc(var(--motion-origin-y, 0) * 1%)) var(--motion-design-transform-inverse, matrix(1, 0, 0, 1, 0, 0)) translate(calc(var(--motion-translate-x, 0) * 1px), calc(var(--motion-translate-y, 0) * 1px)) scale(var(--motion-scale-x, 1), var(--motion-scale-y, 1)) var(--motion-design-transform, matrix(1, 0, 0, 1, 0, 0)) translate(calc(var(--motion-origin-x, 0) * -1%), calc(var(--motion-origin-y, 0) * -1%)) translate(50%, 50%) translateZ(${z}) rotateZ(${rotateZ}) translate(-50%, -50%)`
          }
          {...coversMotion.cover2}
          className="absolute left-0 top-[-48px] h-[248px] w-[186px] overflow-hidden rounded-[14px] border-2 border-[#121f3b]"
        >
          <img
            alt="Jenga"
            className="absolute left-[0.09%] top-[0.19%] h-[134.28%] w-full max-w-none"
            src={cover2Img}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              backgroundImage:
                "linear-gradient(127deg, rgba(255,255,255,0.14) 0%, rgba(255,255,255,0) 45%, rgba(255,255,255,0) 100%)",
            }}
          />
        </motion.div>
      </div>
    </>
  );
}
