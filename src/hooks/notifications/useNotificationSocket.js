
import { useEffect, useRef } from "react";
import { io } from "socket.io-client";
import { useQueryClient } from "@tanstack/react-query";

import useAuthStore from "../../store/authStore";

const SOCKET_URL =
  "https://dorakapi-production.up.railway.app/notifications";

function useNotificationSocket() {
  const queryClient = useQueryClient();

  const audioContextRef = useRef(null);
  const receivedNotificationsRef = useRef(new Set());

  const isAuthenticated = useAuthStore(
    (state) => state.isAuthenticated,
  );

  const accessToken = useAuthStore(
    (state) => state.accessToken,
  );

  // تهيئة الصوت بعد أول تفاعل من المستخدم مع الصفحة
  useEffect(() => {
    const unlockAudio = async () => {
      try {
        if (!audioContextRef.current) {
          const AudioContextClass =
            window.AudioContext || window.webkitAudioContext;

          if (!AudioContextClass) return;

          audioContextRef.current = new AudioContextClass();
        }

        if (audioContextRef.current.state === "suspended") {
          await audioContextRef.current.resume();
        }
      } catch (error) {
        console.warn("Could not initialize notification audio:", error);
      }
    };

    window.addEventListener("pointerdown", unlockAudio);
    window.addEventListener("keydown", unlockAudio);

    return () => {
      window.removeEventListener("pointerdown", unlockAudio);
      window.removeEventListener("keydown", unlockAudio);
    };
  }, []);

  // تشغيل نغمة الإشعار
  
const playNotificationSound = () => {
  const audioContext = audioContextRef.current;

  if (!audioContext || audioContext.state !== "running") return;

  const now = audioContext.currentTime;

  // نقرة تشبه ملامسة قطعة خشبية للطاولة
  const playClick = (time, frequency, volume) => {
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();

    oscillator.type = "triangle";
    oscillator.frequency.setValueAtTime(frequency, time);
    oscillator.frequency.exponentialRampToValueAtTime(
      frequency * 0.45,
      time + 0.09,
    );

    gain.gain.setValueAtTime(volume, time);
    gain.gain.exponentialRampToValueAtTime(
      0.001,
      time + 0.09,
    );

    oscillator.connect(gain);
    gain.connect(audioContext.destination);

    oscillator.start(time);
    oscillator.stop(time + 0.1);
  };

  // رنّة ناعمة تكمل صوت القطعة
  const playChime = (time) => {
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();

    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(880, time);

    gain.gain.setValueAtTime(0, time);
    gain.gain.linearRampToValueAtTime(0.09, time + 0.015);
    gain.gain.exponentialRampToValueAtTime(
      0.001,
      time + 0.35,
    );

    oscillator.connect(gain);
    gain.connect(audioContext.destination);

    oscillator.start(time);
    oscillator.stop(time + 0.36);
  };

  playClick(now, 620, 0.16);
  playClick(now + 0.075, 460, 0.11);
  playChime(now + 0.11);
};


  useEffect(() => {
    if (!isAuthenticated || !accessToken) return;

    const socket = io(SOCKET_URL, {
      auth: {
        token: accessToken,
      },
      transports: ["websocket"],
    });

    socket.on("connect", () => {
      console.log(
        "Notifications socket connected:",
        socket.id,
      );
    });

    socket.on("notification", (notification) => {
      if (!notification?.id) return;

      // منع معالجة الإشعار نفسه أكثر من مرة
      if (receivedNotificationsRef.current.has(notification.id)) {
        return;
      }

      receivedNotificationsRef.current.add(notification.id);

      // تشغيل صوت الإشعار
      playNotificationSound();

      // تحديث عداد الإشعارات غير المقروءة
      queryClient.setQueryData(
        ["notifications", "unread-count"],
        (oldData) => ({
          count: (oldData?.count ?? 0) + 1,
        }),
      );

      // تحديث قوائم الإشعارات المحفوظة في الكاش
      queryClient.setQueriesData(
        {
          queryKey: ["notifications"],
          predicate: (query) =>
            typeof query.queryKey[1] === "object" &&
            query.queryKey[1] !== null,
        },
        (oldData) => {
          if (!oldData?.items) return oldData;

          const alreadyExists = oldData.items.some(
            (item) => item.id === notification.id,
          );

          if (alreadyExists) return oldData;

          return {
            ...oldData,
            items: [
              notification,
              ...oldData.items,
            ].slice(0, oldData.limit ?? 5),
            total: (oldData.total ?? 0) + 1,
          };
        },
      );
    });

    socket.on("connect_error", (error) => {
      console.error(
        "Notifications socket error:",
        error.message,
      );
    });

    return () => {
      socket.disconnect();
    };
  }, [isAuthenticated, accessToken, queryClient]);
}

export default useNotificationSocket;
