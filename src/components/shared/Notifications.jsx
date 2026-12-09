import { useEffect, useRef, useState } from "react";
import { FaBell, FaCheckDouble } from "react-icons/fa";

import useAuthStore from "../../store/authStore";

import useNotifications from "../../hooks/notifications/useNotifications";
import useUnreadCount from "../../hooks/notifications/useUnreadCount";
import useMarkAsRead from "../../hooks/notifications/useMarkAsRead";
import useMarkAllAsRead from "../../hooks/notifications/useMarkAllAsRead";
import { useNavigate } from "react-router-dom";

function Notifications() {
  const [isOpen, setIsOpen] = useState(false);

  const notificationsRef = useRef(null);

  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  const { data: unreadData } = useUnreadCount(isAuthenticated);
  const navigate = useNavigate();

  const {
    data: notificationsData,
    isLoading,
    isError,
    refetch,
  } = useNotifications({ page: 1, limit: 5 }, isAuthenticated && isOpen);

  const markAsReadMutation = useMarkAsRead();
  const markAllAsReadMutation = useMarkAllAsRead();

  const unreadCount = unreadData?.count ?? 0;
  const notifications = notificationsData?.items ?? [];

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        notificationsRef.current &&
        !notificationsRef.current.contains(event.target)
      ) {
        setIsOpen(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const handleMarkAsRead = async (id) => {
    try {
      await markAsReadMutation.mutateAsync(id);
    } catch (error) {
      console.error("Failed to mark notification as read:", error);
    }
  };

  const handleMarkAllAsRead = async () => {
    try {
      await markAllAsReadMutation.mutateAsync();
    } catch (error) {
      console.error("Failed to mark all notifications as read:", error);
    }
  };

  const formatNotificationDate = (date) => {
    return new Intl.DateTimeFormat("ar-SY", {
      dateStyle: "short",
      timeStyle: "short",
    }).format(new Date(date));
  };

  if (!isAuthenticated) return null;

  const handleNotificationClick = async (notification) => {
    try {
      if (notification.readAt === null) {
        await markAsReadMutation.mutateAsync(notification.id);
      }

      setIsOpen(false);

      if (notification.data?.orderId) {
        navigate(`/account/orders/${notification.data.orderId}`);
      }
    } catch (error) {
      console.error("Failed to open notification:", error);
    }
  };

  return (
    <div ref={notificationsRef} className="relative">
      {/* Notification Button */}
      <button
        type="button"
        onClick={() => setIsOpen((current) => !current)}
        aria-label={`الإشعارات، ${unreadCount} غير مقروء`}
        aria-expanded={isOpen}
        className="relative flex size-10 shrink-0 items-center justify-center rounded-xl border border-navy/80 bg-white text-navy transition-all duration-200 hover:border-orange hover:bg-cream hover:text-orange"
      >
        <FaBell size={17} />

        {unreadCount > 0 && (
          <span className="absolute -left-1.5 -top-1.5 flex h-[19px] min-w-[19px] items-center justify-center rounded-full border-2 border-white bg-orange px-1 font-english text-[10px] font-bold text-white">
            {unreadCount > 99 ? "99+" : unreadCount}
          </span>
        )}
      </button>

      {/* Notifications Dropdown */}
      {isOpen && (
        <div
          dir="rtl"
          className="absolute left-0 top-full z-[80] mt-3 w-[min(360px,calc(100vw-32px))] overflow-hidden rounded-2xl border border-[#eee2dc] bg-white shadow-2xl shadow-navy/15"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-[#eee2dc] px-4 py-4">
            <div>
              <h3 className="font-extrabold text-navy">الإشعارات</h3>

              <p className="mt-1 text-xs text-navy/60">
                لديك {unreadCount} إشعارات غير مقروءة
              </p>
            </div>

            <button
              type="button"
              onClick={handleMarkAllAsRead}
              disabled={unreadCount === 0 || markAllAsReadMutation.isPending}
              className="flex items-center gap-1.5 text-xs font-bold text-orange transition-colors hover:text-navy disabled:cursor-not-allowed disabled:opacity-40"
            >
              <FaCheckDouble size={12} />
              قراءة الكل
            </button>
          </div>

          {/* Notifications List */}
          <div className="max-h-[390px] overflow-y-auto">
            {isLoading ? (
              <div className="px-4 py-10 text-center text-sm text-gray-500">
                جارٍ تحميل الإشعارات...
              </div>
            ) : isError ? (
              <div className="px-4 py-10 text-center">
                <p className="text-sm text-red-500">تعذر تحميل الإشعارات.</p>

                <button
                  type="button"
                  onClick={() => refetch()}
                  className="mt-3 text-xs font-bold text-orange hover:text-navy"
                >
                  إعادة المحاولة
                </button>
              </div>
            ) : notifications.length === 0 ? (
              <div className="flex flex-col items-center px-4 py-10 text-center">
                <FaBell className="mb-3 text-3xl text-gray-300" />

                <p className="font-bold text-navy">لا توجد إشعارات حالياً</p>

                <p className="mt-1 text-xs text-gray-500">
                  ستظهر إشعاراتك هنا عند وصولها.
                </p>
              </div>
            ) : (
              notifications.map((notification) => {
                const isUnread = notification.readAt === null;

                return (
                  <button
                    key={notification.id}
                    type="button"
                    onClick={() => handleNotificationClick(notification)}
                    className={`flex w-full gap-3 border-b border-[#eee2dc] px-4 py-4 text-right transition-colors last:border-b-0 hover:bg-[#fff0e9] ${
                      isUnread ? "bg-[#fff8f4]" : "bg-white"
                    }`}
                  >
                    <span
                      className={`mt-1 size-2 shrink-0 rounded-full ${
                        isUnread ? "bg-orange" : "bg-transparent"
                      }`}
                    />

                    <div className="min-w-0 flex-1">
                      <h4 className="text-sm font-extrabold text-navy">
                        {notification.title}
                      </h4>

                      <p className="mt-1 text-xs leading-6 text-navy/70">
                        {notification.body}
                      </p>

                      <p className="mt-2 text-[10px] text-gray-500">
                        {formatNotificationDate(notification.createdAt)}
                      </p>
                    </div>

                    {isUnread && (
                      <button
                        type="button"
                        onClick={() => handleMarkAsRead(notification.id)}
                        disabled={markAsReadMutation.isPending}
                        className="shrink-0 self-center text-[11px] font-bold text-orange transition-colors hover:text-navy disabled:opacity-40"
                      >
                        قراءة
                      </button>
                    )}
                  </button>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default Notifications;
