import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { useIsFetching } from "@tanstack/react-query";

import PageLoader from "./PageLoader";

const MIN_VISIBLE_MS = 800; // أقل مدة ظهور عند فتح الموقع أو تغيير الصفحة
const MAX_VISIBLE_MS = 8000; // حد أقصى حتى لا تعلق الشاشة إذا تأخّر الـ API
const FADE_MS = 300; // يطابق duration-300 في PageLoader

/**
 * تُظهر شاشة النرد عند فتح الموقع وعند كل تغيّر في pathname،
 * وتبقى حتى تمرّ 800ms على الأقل وتنتهي طلبات البيانات الجارية
 * (React Query)، ثم تختفي تدريجياً.
 */
function RouteLoader() {
  const { pathname } = useLocation();
  const isFetching = useIsFetching();

  // يزيد مع كل صفحة جديدة لإعادة تشغيل المؤقّتات
  const [cycle, setCycle] = useState(0);
  const [minElapsed, setMinElapsed] = useState(false);
  const [maxElapsed, setMaxElapsed] = useState(false);
  const [mounted, setMounted] = useState(true);
  const [lastPathname, setLastPathname] = useState(pathname);

  // صفحة جديدة: نعيد إظهار الشاشة فوراً (أثناء الـ render لتجنّب وميض المحتوى)
  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    setCycle((current) => current + 1);
    setMinElapsed(false);
    setMaxElapsed(false);
    setMounted(true);
  }

  useEffect(() => {
    const minTimer = setTimeout(() => setMinElapsed(true), MIN_VISIBLE_MS);
    const maxTimer = setTimeout(() => setMaxElapsed(true), MAX_VISIBLE_MS);

    return () => {
      clearTimeout(minTimer);
      clearTimeout(maxTimer);
    };
  }, [cycle]);

  const visible = !(minElapsed && (isFetching === 0 || maxElapsed));

  // بعد انتهاء الـ Fade-out نزيل الشاشة من الصفحة
  useEffect(() => {
    if (visible) return undefined;

    const timer = setTimeout(() => setMounted(false), FADE_MS);
    return () => clearTimeout(timer);
  }, [visible]);

  // نمنع تمرير الصفحة خلف الشاشة أثناء ظهورها
  useEffect(() => {
    if (!visible) return undefined;

    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previous;
    };
  }, [visible]);

  if (!mounted) return null;

  return <PageLoader visible={visible} />;
}

export default RouteLoader;
