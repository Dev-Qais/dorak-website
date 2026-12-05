import { motion } from "framer-motion";
import {
  INITIAL_MOTION_VARS,
  useHeroAnimation,
} from "../hooks/useHeroAnimation";
import { HeroBox } from "./HeroBox";
// خلفية البطاقة تستخدم نقشة الزخارف (left.png) وليس وجه العلامة (right.png):
// صورة right.png الجديدة مربّعة وبإطار داخلي، فتكرارها كبلاط كان يرسم شبكة مرئية.
import patternTileImg from "../../../assets/icons/left.png";

function HeroScene({ animation, priceLabel = "65,000", onReserveClick }) {
  // إنشاء الحركة داخلياً إذا لم تصل من المكوّن الأب
  const internalAnimation = useHeroAnimation();
  const resolvedAnimation = animation ?? internalAnimation;

  const {
    shouldAnimate,
    toggleManualFlip,
    flipperMotion,
    frontPanelMotion,
    boxMotion,
    lidMotion,
    coversMotion,
    propBounceMotion,
    badgePopMotion,
  } = resolvedAnimation;

  return (
    <div
      style={{
        perspective: "1400px",
        transform:
          "translate(-50%, -50%) scale(min(0.94, calc(100cqi / 630px)))",
        transformOrigin: "center center",
      }}
      className="absolute left-1/2 top-1/2 h-[468px] w-[600px] max-md:top-[calc(50%)] md:max-lg:top-[calc(50%+24px)]"
    >
      {/* حاوية الالتفاف ثلاثي الأبعاد */}
      <motion.div
        onClick={toggleManualFlip}
        style={{
          transformOrigin: "0 0",
          transformStyle: "preserve-3d",
          cursor: shouldAnimate ? "default" : "pointer",
        }}
        transformTemplate={({ rotateY = "0deg" }) =>
          `translate(50%, 50%) rotateY(${rotateY}) translate(-50%, -50%)`
        }
        {...flipperMotion}
        className="relative size-full"
      >
        {/* الواجهة الخلفية */}
        <div
          style={{
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
            transform: "translateZ(2px) rotateY(180deg)",
            boxShadow: "6px 6px 0px #f47929",
          }}
          className="absolute left-0 top-0 w-[600px] h-[468px] rounded-[24px] bg-[#121f3b] border-[2.5px] border-[#121f3b]"
        >
          <p
            dir="rtl"
            className="absolute right-[42.5px] top-[31.5px] w-[520px] text-[31px] font-bold leading-[40.3px] text-[#ffc233] text-right"
          >
            ماذا يصلك داخل بوكس دورك؟
          </p>

          {/* الميزة الأولى */}
          <div className="absolute left-[37.5px] top-[93.5px] w-[520px] h-[68px]">
            <div className="absolute left-[486px] top-[10px] size-[34px] rounded-[8px] bg-[#ffc233] flex items-center justify-center font-bold text-[15px] text-[#121f3b]">
              01
            </div>

            <p
              dir="rtl"
              className="absolute right-[48px] top-[6px] w-[472px] h-[24px] text-[18px] font-bold leading-[1.3] text-white text-right"
            >
              3 ألعاب أصلية مفحوصة
            </p>

            <p
              dir="rtl"
              className="absolute right-[48px] top-[35px] w-[472px] h-[18px] text-[12.5px] leading-[1.35] text-[#cbd5e1] text-right"
            >
              إكوينوكس · مافيا · كودنيمز
            </p>

            <div className="absolute left-0 top-[67px] w-[520px] h-px bg-[#fff2eb]" />
          </div>

          {/* الميزة الثانية */}
          <div className="absolute left-[37.5px] top-[173.5px] w-[520px] h-[68px]">
            <div className="absolute left-[486px] top-[10px] size-[34px] rounded-[8px] bg-[#ffc233] flex items-center justify-center font-bold text-[15px] text-[#121f3b]">
              02
            </div>

            <p
              dir="rtl"
              className="absolute right-[48px] top-[6px] w-[472px] h-[24px] text-[18px] font-bold leading-[1.3] text-white text-right"
            >
              بطاقة فيديو QR لشرح القواعد بدقيقة
            </p>

            <p
              dir="rtl"
              className="absolute right-[48px] top-[35px] w-[472px] h-[18px] text-[12.5px] leading-[1.35] text-[#cbd5e1] text-right"
            >
              ابدأ اللعب فوراً بدون قراءة كتيّبات طويلة
            </p>

            <div className="absolute left-0 top-[67px] w-[520px] h-px bg-[#fff2eb]" />
          </div>

          {/* الميزة الثالثة */}
          <div className="absolute left-[37.5px] top-[253.5px] w-[520px] h-[68px]">
            <div className="absolute left-[486px] top-[10px] size-[34px] rounded-[8px] bg-[#ffc233] flex items-center justify-center font-bold text-[15px] text-[#121f3b]">
              03
            </div>

            <p
              dir="rtl"
              className="absolute right-[48px] top-[6px] w-[472px] h-[24px] text-[18px] font-bold leading-[1.3] text-white text-right"
            >
              توصيل ودفع عند الاستلام
            </p>

            <p
              dir="rtl"
              className="absolute right-[48px] top-[35px] w-[472px] h-[18px] text-[12.5px] leading-[1.35] text-[#cbd5e1] text-right"
            >
              تصل لباب بيتك وتستمتع بها لأسبوع كامل
            </p>
          </div>

          {/* زر الحجز */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onReserveClick?.();
            }}
            style={{ boxShadow: "3px 3px 0px #ffc233" }}
            className="absolute left-[37.5px] top-[363.5px] w-[520px] h-[64px] rounded-[12px] bg-[#f47929] border-[1.5px] border-[#121f3b] flex items-center justify-center cursor-pointer transition-transform hover:-translate-y-0.5 active:translate-y-0"
          >
            <span
              dir="rtl"
              className="text-[25px] font-bold leading-[32.5px] text-white text-center"
            >
              احجز باقتك الآن ←
            </span>
          </button>
        </div>

        {/* الواجهة الأمامية */}
        <motion.div
          style={{
            ...INITIAL_MOTION_VARS,
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
            transform: "translateZ(2px)",
            transformStyle: "preserve-3d",
            boxShadow: "6px 6px 0px #121f3b",
          }}
          {...frontPanelMotion}
          className="absolute left-0 top-0 w-[600px] h-[468px] rounded-[24px] bg-[#fff2eb] border-[2.5px] border-[#121f3b]"
        >
          {/* الخلفية */}
          <div className="absolute left-[-2.5px] top-[-2.5px] w-[600px] h-[468px] rounded-[24px] overflow-hidden">
            <div
              className="absolute inset-0 opacity-[0.08] bg-top-left"
              style={{
                backgroundImage: `url("${patternTileImg}")`,
                backgroundSize: "140.48px 140.16px",
              }}
            />

            <div
              className="absolute left-[20px] top-[20px] w-[560px] h-[420px]"
              style={{
                background:
                  "radial-gradient(ellipse at center, rgba(255,194,51,0.14) 0%, rgba(255,194,51,0) 70%)",
              }}
            />

            <div className="absolute left-0 top-[353px] w-[600px] h-[115px] bg-gradient-to-b from-[#f1d3be] to-[#f8e2d2] border border-black">
              <div className="absolute left-[-1px] top-[-1px] w-[600px] h-[2px] bg-[#121f3b]" />
            </div>
          </div>

          {/* ظلال العناصر */}
          <div className="absolute left-[161.5px] top-[424px] w-[44px] h-[10px] rounded-full bg-[#121f3b]/20" />
          <div className="absolute left-[398.5px] top-[434px] w-[44px] h-[10px] rounded-full bg-[#121f3b]/20" />
          <div className="absolute left-[117.5px] top-[422.5px] w-[84px] h-[12px] rounded-full bg-[#121f3b]/15" />
          <div className="absolute left-[431.5px] top-[437.5px] w-[32px] h-[8px] rounded-full bg-[#121f3b]/15" />

          {/* الصندوق والأغلفة */}
          <div
            style={{ transformStyle: "preserve-3d" }}
            className="absolute left-[-2.5px] top-[-2.5px] w-[600px] h-[468px]"
          >
            <HeroBox
              boxMotion={boxMotion}
              lidMotion={lidMotion}
              coversMotion={coversMotion}
            />

            {/* قطعة الشطرنج */}
            <motion.div
              style={{ ...INITIAL_MOTION_VARS, transformOrigin: "0 0" }}
              transformTemplate={({ z = "0px" }) =>
                `var(--motion-layout-transform, translate(0px)) var(--motion-design-transform-inverse, matrix(1, 0, 0, 1, 0, 0)) translate(0px, calc(var(--motion-translate-y, 0) * 1px)) var(--motion-design-transform, matrix(1, 0, 0, 1, 0, 0)) translate(50%, 50%) translateZ(${z}) translate(-50%, -50%)`
              }
              {...propBounceMotion("50px")}
              className="absolute left-[402px] top-[385.08px] w-[42px] h-[58px]"
            >
              <svg viewBox="0 0 42 58" className="block size-full" fill="none">
                <path
                  d="M11 52H31L29 45H13L11 52ZM13 45C13 38 19 33 19 26C14 26 11 28 8 25C6 23 8 18 12 14C13 10 12 6 12 6C16 7 18 10 18 10C24 10 31 15 31 25C31 32 27 38 28 45H13Z"
                  fill="#121f3b"
                />
                <circle cx="15" cy="16" r="1.8" fill="#fff2eb" />
              </svg>
            </motion.div>

            {/* النرد */}
            <motion.div
              style={{
                ...INITIAL_MOTION_VARS,
                transformOrigin: "0 0",
                transformStyle: "preserve-3d",
              }}
              transformTemplate={({
                z = "0px",
                rotateX = "0deg",
                rotateY = "0deg",
              }) =>
                `var(--motion-layout-transform, translate(0px)) var(--motion-design-transform-inverse, matrix(1, 0, 0, 1, 0, 0)) translate(0px, calc(var(--motion-translate-y, 0) * 1px)) var(--motion-design-transform, matrix(1, 0, 0, 1, 0, 0)) translate(50%, 50%) translateZ(${z}) rotateX(${rotateX}) rotateY(${rotateY}) translate(-50%, -50%)`
              }
              initial={
                shouldAnimate
                  ? {
                      "--motion-translate-y": 0,
                      rotateX: -30,
                      rotateY: 35,
                      z: "55px",
                    }
                  : false
              }
              animate={
                shouldAnimate
                  ? { "--motion-translate-y": [0, 0, -10, 0, 0] }
                  : {
                      "--motion-translate-y": 0,
                      rotateX: -30,
                      rotateY: 35,
                      z: "55px",
                    }
              }
              transition={propBounceMotion("55px").transition}
              className="absolute left-[170px] top-[402px] size-[30px]"
            >
              {/* الوجه الأمامي */}
              <div
                style={{ transformStyle: "preserve-3d" }}
                className="absolute inset-0"
              >
                <div
                  style={{
                    backfaceVisibility: "hidden",
                    WebkitBackfaceVisibility: "hidden",
                    transform: "translateZ(15px)",
                  }}
                  className="absolute inset-0 bg-[#fff2eb] border-2 border-[#121f3b] rounded-[4px] grid grid-cols-3 grid-rows-3 place-items-center p-1"
                >
                  <span className="size-1.5 rounded-full bg-[#121f3b]" />
                  <span />
                  <span className="size-1.5 rounded-full bg-[#121f3b]" />
                  <span />
                  <span className="size-1.5 rounded-full bg-[#f47929]" />
                  <span />
                  <span className="size-1.5 rounded-full bg-[#121f3b]" />
                  <span />
                  <span className="size-1.5 rounded-full bg-[#121f3b]" />
                </div>
              </div>

              {/* الوجه الخلفي */}
              <div
                style={{
                  transformStyle: "preserve-3d",
                  transform: "rotateY(180deg)",
                }}
                className="absolute inset-0"
              >
                <div
                  style={{
                    backfaceVisibility: "hidden",
                    WebkitBackfaceVisibility: "hidden",
                    transform: "translateZ(15px)",
                  }}
                  className="absolute inset-0 bg-[#fff2eb] border-2 border-[#121f3b] rounded-[4px]"
                />
              </div>

              {/* الوجه الأيسر */}
              <div
                style={{
                  transformStyle: "preserve-3d",
                  transform: "rotateY(-90deg)",
                }}
                className="absolute inset-0"
              >
                <div
                  style={{
                    backfaceVisibility: "hidden",
                    WebkitBackfaceVisibility: "hidden",
                    transform: "translateZ(15px)",
                  }}
                  className="absolute inset-0 bg-[#fff2eb] border-2 border-[#121f3b] rounded-[4px]"
                />
              </div>

              {/* الوجه الأيمن */}
              <div
                style={{
                  transformStyle: "preserve-3d",
                  transform: "rotateY(90deg)",
                }}
                className="absolute inset-0"
              >
                <div
                  style={{
                    backfaceVisibility: "hidden",
                    WebkitBackfaceVisibility: "hidden",
                    transform: "translateZ(15px)",
                  }}
                  className="absolute inset-0 bg-[#fff2eb] border-2 border-[#121f3b] rounded-[4px] flex flex-col justify-between p-1.5"
                >
                  <span className="size-1.5 rounded-full bg-[#121f3b] self-start" />
                  <span className="size-1.5 rounded-full bg-[#121f3b] self-center" />
                  <span className="size-1.5 rounded-full bg-[#121f3b] self-end" />
                </div>
              </div>

              {/* الوجه العلوي */}
              <div
                style={{
                  transformStyle: "preserve-3d",
                  transform: "rotateX(90deg)",
                }}
                className="absolute inset-0"
              >
                <div
                  style={{
                    backfaceVisibility: "hidden",
                    WebkitBackfaceVisibility: "hidden",
                    transform: "translateZ(15px)",
                  }}
                  className="absolute inset-0 bg-[#fff2eb] border-2 border-[#121f3b] rounded-[4px] flex justify-between p-1.5"
                >
                  <span className="size-1.5 rounded-full bg-[#121f3b] self-start" />
                  <span className="size-1.5 rounded-full bg-[#121f3b] self-end" />
                </div>
              </div>

              {/* الوجه السفلي */}
              <div
                style={{
                  transformStyle: "preserve-3d",
                  transform: "rotateX(-90deg)",
                }}
                className="absolute inset-0"
              >
                <div
                  style={{
                    backfaceVisibility: "hidden",
                    WebkitBackfaceVisibility: "hidden",
                    transform: "translateZ(15px)",
                  }}
                  className="absolute inset-0 bg-[#fff2eb] border-2 border-[#121f3b] rounded-[4px]"
                />
              </div>
            </motion.div>
          </div>

          {/* أوراق اللعب */}
          <div className="absolute left-[117.5px] top-[381.5px] w-[64px] h-[46px]">
            <div className="absolute left-[6px] top-[4px] w-[30px] h-[38px] rounded-[4px] bg-[#fff2eb] border-[1.5px] border-[#121f3b] -rotate-16 flex items-center justify-center text-[#f47929] text-xs font-bold">
              ♥
            </div>

            <div className="absolute left-[21px] top-[8px] w-[30px] h-[38px] rounded-[4px] bg-white border-[1.5px] border-[#121f3b] rotate-8 flex items-center justify-center text-[#121f3b] text-xs font-bold">
              ♠
            </div>
          </div>

          {/* قطعة الأحجية */}
          <div className="absolute left-[426px] top-[417px] size-[28px] rotate-18">
            <svg viewBox="0 0 28 28" className="block size-full">
              <path
                d="M4 6H11C11 4 13 3 14.5 3C16 3 18 4 18 6H24V12C26 12 27 14 27 15.5C27 17 26 19 24 19V25H4V6Z"
                fill="#f47929"
                stroke="#121f3b"
                strokeWidth="2"
              />
            </svg>
          </div>

          {/* زخارف الطاولة */}
          <span className="absolute left-[43.5px] top-[375.5px] text-[10px] text-[#121f3b]/60">
            ✦
          </span>

          <div className="absolute left-[65.5px] top-[415.5px] w-[9px] h-[10px]">
            <div className="absolute left-[-2px] top-0 w-[1.6px] h-[10px] rounded-[1px] bg-[#6d4092]/55 rotate-24" />
            <div className="absolute left-[2px] top-0 w-[1.6px] h-[10px] rounded-[1px] bg-[#6d4092]/55 rotate-24" />
          </div>

          <div className="absolute left-[88.5px] top-[380.5px] size-[6px] rounded-[1px] bg-[#f47929]/55 -rotate-45" />

          <span className="absolute left-[521.5px] top-[381.5px] text-[10px] text-[#121f3b]/60">
            ✦
          </span>

          <div className="absolute left-[491.5px] top-[371.5px] w-[9px] h-[10px]">
            <div className="absolute left-[-2px] top-0 w-[1.6px] h-[10px] rounded-[1px] bg-[#6d4092]/55 rotate-24" />
            <div className="absolute left-[2px] top-0 w-[1.6px] h-[10px] rounded-[1px] bg-[#6d4092]/55 rotate-24" />
          </div>

          <span className="absolute left-[541.5px] top-[419.5px] size-[5.5px] rounded-full bg-[#121f3b]/50" />

          {/* ملصق السعر */}
          <motion.div
            style={{
              ...INITIAL_MOTION_VARS,
              transformOrigin: "0 0",
              boxShadow: "3px 3px 0px #121f3b",
            }}
            transformTemplate={({ z = "0px", rotateZ = "0deg" }) =>
              `var(--motion-layout-transform, translate(0px)) translate(calc(var(--motion-origin-x, 0) * 1%), calc(var(--motion-origin-y, 0) * 1%)) var(--motion-design-transform-inverse, matrix(1, 0, 0, 1, 0, 0)) scale(var(--motion-scale-x, 1), var(--motion-scale-y, 1)) var(--motion-design-transform, matrix(1, 0, 0, 1, 0, 0)) translate(calc(var(--motion-origin-x, 0) * -1%), calc(var(--motion-origin-y, 0) * -1%)) translate(50%, 50%) translateZ(${z}) rotateZ(${rotateZ}) translate(-50%, -50%)`
            }
            {...badgePopMotion(true)}
            className="absolute left-[-38.5px] top-[-38.5px] size-[94px] rounded-[47px] bg-[#ffc233] border-2 border-[#121f3b] text-[#121f3b] text-center"
          >
            <p className="absolute left-[45px] top-[18px] -translate-x-1/2 w-[76px] text-[23px] font-bold leading-[29px]">
              {priceLabel}
            </p>

            <p
              dir="rtl"
              className="absolute left-[45px] top-[50px] -translate-x-1/2 w-[76px] text-[11px] font-bold leading-[17px]"
            >
              ل.س / أسبوع
            </p>
          </motion.div>

          {/* شارة دورك */}
          <motion.div
            style={{ ...INITIAL_MOTION_VARS, transformOrigin: "0 0" }}
            transformTemplate={() =>
              `var(--motion-layout-transform, translate(0px)) translate(calc(var(--motion-origin-x, 0) * 1%), calc(var(--motion-origin-y, 0) * 1%)) var(--motion-design-transform-inverse, matrix(0.984808, 0.173648, -0.173648, 0.984808, 0, 0)) scale(var(--motion-scale-x, 1), var(--motion-scale-y, 1)) var(--motion-design-transform, matrix(0.984808, -0.173648, 0.173648, 0.984808, 0, 0)) translate(calc(var(--motion-origin-x, 0) * -1%), calc(var(--motion-origin-y, 0) * -1%))`
            }
            {...badgePopMotion(false)}
            className="absolute left-[548.5px] top-[-41.44px] w-[71.5px] h-[37.4px] flex items-center justify-center"
          >
            <p
              dir="rtl"
              style={{ textShadow: "2px 2px 0px #121f3b" }}
              className="text-[22px] font-bold leading-[1.2] text-[#f47929] text-center whitespace-nowrap"
            >
              دورك!
            </p>
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
}

export default HeroScene;
