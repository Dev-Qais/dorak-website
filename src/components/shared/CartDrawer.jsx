import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  FaTimes,
  FaTruck,
  FaTrash,
  FaPlus,
  FaMinus,
  FaMagic,
} from "react-icons/fa";

import useCartStore from "../../store/cartStore";

const formatPrice = (price) =>
  new Intl.NumberFormat("ar-SY").format(price || 0);

function CartDrawer({ isOpen, onClose }) {
  const navigate = useNavigate();

  const items = useCartStore((state) => state.items);
  const removeFromCart = useCartStore((state) => state.removeFromCart);
  const updateWeeks = useCartStore((state) => state.updateWeeks);
  const updateQuantity = useCartStore((state) => state.updateQuantity);

  const cartCount = items.length;

  const total = items.reduce((sum, item) => {
    const itemTotal =
      item.mode === "buy"
        ? item.price * item.quantity
        : item.price * item.weeks;

    return sum + itemTotal;
  }, 0);

  useEffect(() => {
    if (!isOpen) return;

    const handleEscape = (event) => {
      if (event.key === "Escape") onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    document.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen, onClose]);

  const handleCheckout = () => {
    onClose();
    navigate("/checkout");
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay */}
          <motion.button
            type="button"
            aria-label="إغلاق السلة"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="fixed inset-0 z-[90] cursor-default bg-navy/45 backdrop-blur-[2px]"
          />

          {/* Drawer */}
          <motion.aside
            dir="rtl"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{
              type: "spring",
              stiffness: 280,
              damping: 30,
            }}
            className="fixed right-0 top-0 z-[100] flex h-[100dvh] w-full max-w-[650px] flex-col border-l-2 border-navy bg-[#fffbf8] shadow-2xl"
            aria-label="سلة التسوق"
          >
            {/* Header */}
            <div className="flex min-h-[122px] shrink-0 items-center justify-between border-b-[3px] border-navy px-6 sm:px-9">
              <div className="flex items-center gap-4">
                <span className="text-2xl font-black text-navy sm:text-[30px]">
                  سلة سهرتك
                </span>

                <span className="flex size-10 items-center justify-center rounded-full border-[3px] border-navy bg-orange text-lg font-black text-navy">
                  {cartCount}
                </span>

                <span className="text-xl font-black text-orange">◀</span>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="إغلاق السلة"
                className="flex size-[58px] shrink-0 items-center justify-center rounded-[19px] border-[3px] border-navy text-navy transition-colors hover:bg-cream hover:text-orange"
              >
                <FaTimes size={25} />
              </button>
            </div>

            {/* Delivery Notice */}
            <div className="shrink-0 px-6 pt-7 sm:px-9">
              <div className="flex min-h-[68px] items-center justify-center gap-4 rounded-2xl border border-[#f0dfd6] bg-[#fff0e9] px-4 text-center shadow-sm">
                <FaTruck className="shrink-0 text-xl text-orange" />

                <p className="text-sm font-extrabold leading-7 text-navy sm:text-base">
                  توصيل للمحافظات | دفع عند الاستلام | دليل QR
                </p>
              </div>
            </div>

            {/* Cart Content */}
            <div className="min-h-0 flex-1 overflow-y-auto px-6 py-7 sm:px-9">
              {items.length === 0 ? (
                <div className="flex min-h-full flex-col items-center justify-center pb-12 text-center">
                  <div className="mb-7 flex size-24 items-center justify-center rounded-[25px] bg-[#fff0e9] text-orange">
                    <FaMagic size={43} />
                  </div>

                  <h2 className="mb-3 text-2xl font-black text-navy">
                    سلتك لسه فاضية!
                  </h2>

                  <p className="max-w-[360px] text-lg font-bold leading-8 text-[#55515a]">
                    اختار ألعابك المفضلة وجهز سهرتك معنا.
                  </p>

                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      navigate("/catalog");
                    }}
                    className="mt-8 text-xl font-black text-orange underline decoration-2 underline-offset-4 transition-colors hover:text-navy"
                  >
                    متابعة التصفح
                  </button>
                </div>
              ) : (
                <div className="space-y-5">
                  {items.map((item) => (
                    <article
                      key={item.cartKey}
                      className="flex gap-4 rounded-2xl border border-[#eee2da] bg-white p-4 shadow-sm"
                    >
                      <div className="size-24 shrink-0 overflow-hidden rounded-xl bg-cream">
                        {item.image ? (
                          <img
                            src={item.image}
                            alt={item.name}
                            className="size-full object-cover"
                          />
                        ) : (
                          <div className="flex size-full items-center justify-center text-orange">
                            <FaMagic size={30} />
                          </div>
                        )}
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <h3 className="font-black text-navy">
                              {item.name}
                            </h3>

                            {item.category && (
                              <p className="mt-1 text-xs font-medium text-gray-500">
                                {item.category}
                              </p>
                            )}
                          </div>

                          <button
                            type="button"
                            onClick={() => removeFromCart(item.cartKey)}
                            aria-label={`حذف ${item.name}`}
                            className="flex size-9 shrink-0 items-center justify-center rounded-lg text-red-500 transition-colors hover:bg-red-50"
                          >
                            <FaTrash size={15} />
                          </button>
                        </div>

                        <p className="mt-3 font-black text-orange">
                          {formatPrice(item.price)} ل.س
                          <span className="mr-1 text-xs font-medium text-gray-500">
                            {item.mode === "rent" ? "/ أسبوع" : ""}
                          </span>
                        </p>

                        <div className="mt-3 flex items-center justify-between gap-2">
                          <span className="text-xs font-bold text-navy">
                            {item.mode === "rent" ? "أسابيع الإيجار" : "الكمية"}
                          </span>

                          <div className="flex items-center gap-3">
                            <button
                              type="button"
                              onClick={() =>
                                item.mode === "rent"
                                  ? updateWeeks(
                                      item.cartKey,
                                      Math.max(1, item.weeks - 1),
                                    )
                                  : updateQuantity(
                                      item.cartKey,
                                      Math.max(1, item.quantity - 1),
                                    )
                              }
                              className="flex size-7 items-center justify-center rounded-lg border border-navy/20 text-navy hover:bg-cream"
                            >
                              <FaMinus size={10} />
                            </button>

                            <span className="min-w-5 text-center text-sm font-black text-navy">
                              {item.mode === "rent"
                                ? item.weeks
                                : item.quantity}
                            </span>

                            <button
                              type="button"
                              onClick={() =>
                                item.mode === "rent"
                                  ? updateWeeks(item.cartKey, item.weeks + 1)
                                  : updateQuantity(
                                      item.cartKey,
                                      item.quantity + 1,
                                    )
                              }
                              className="flex size-7 items-center justify-center rounded-lg border border-navy/20 text-navy hover:bg-cream"
                            >
                              <FaPlus size={10} />
                            </button>
                          </div>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="shrink-0 border-t-2 border-[#eee2da] bg-white px-6 py-5 sm:px-9">
                <div className="mb-5 flex items-center justify-between">
                  <span className="font-bold text-navy">المجموع</span>

                  <span className="text-xl font-black text-orange">
                    {formatPrice(total)} ل.س
                  </span>
                </div>

                <button
                  type="button"
                  onClick={handleCheckout}
                  className="flex min-h-14 w-full items-center justify-center rounded-xl bg-orange px-5 text-lg font-black text-white transition-colors hover:bg-navy"
                >
                  إتمام الطلب
                </button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

export default CartDrawer;
