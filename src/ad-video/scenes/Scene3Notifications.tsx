import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Bell, CheckCircle2, Moon, Wifi } from "lucide-react";
import { BackgroundPattern } from "../components/BackgroundPattern";
import { FONTS, LIGHT_THEME } from "../tokens";

/**
 * المشهد 3 — الإشعارات اللحظية (0:11 – 0:18 | 210 إطار)
 * Mockup موبايل يعرض إشعاراً لحظياً بدون تأخير مع نبضة حول الجرس بـ #14b8a6 / #f59e0b.
 */
export const Scene3Notifications: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const phoneSpring = spring({
    frame: Math.max(0, frame - 4),
    fps,
    config: { damping: 14, stiffness: 110 },
  });

  // نزول الإشعار اللحظي
  const notifSpring = spring({
    frame: Math.max(0, frame - 36),
    fps,
    config: { damping: 12, stiffness: 150 },
  });

  // نبضات متكررة حول أيقونة الجرس
  const ring1 = (Math.max(0, frame - 24) % 45) / 45;
  const ring2 = (Math.max(0, frame - 39) % 45) / 45;

  // تأرجح بسيط للجرس عند وصول الإشعار
  const bellSwing =
    frame >= 32 && frame <= 95
      ? Math.sin((frame - 32) * 0.75) *
        interpolate(frame, [32, 95], [16, 0], { extrapolateRight: "clamp" })
      : 0;

  const textOpacity = interpolate(frame, [52, 74], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const textY = interpolate(frame, [52, 78], [28, 0], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const exitOpacity = interpolate(frame, [190, 210], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: LIGHT_THEME.bg,
        direction: "rtl",
        fontFamily: FONTS.body,
        alignItems: "center",
        justifyContent: "center",
        padding: "80px 56px",
        opacity: exitOpacity,
      }}
    >
      <BackgroundPattern color={LIGHT_THEME.primary} opacity={0.045} />

      {/* شارة الاتصال المباشر */}
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 12,
          background: "rgba(20, 184, 166, 0.12)",
          border: `1px solid rgba(20, 184, 166, 0.35)`,
          color: LIGHT_THEME.primaryDark,
          padding: "12px 28px",
          borderRadius: 999,
          fontSize: 28,
          fontWeight: 700,
          marginBottom: 42,
        }}
      >
        <Wifi size={28} color={LIGHT_THEME.primary} />
        <span>إشعارات Web Push فورية</span>
      </div>

      {/* أيقونة الجرس مع النبضة */}
      <div
        style={{
          position: "relative",
          width: 148,
          height: 148,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          marginBottom: 38,
        }}
      >
        {/* حلقة نبض 1 (#14b8a6) */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            borderRadius: "999px",
            border: `4px solid ${LIGHT_THEME.primaryLight}`,
            transform: `scale(${0.85 + ring1 * 0.95})`,
            opacity: (1 - ring1) * 0.75,
          }}
        />
        {/* حلقة نبض 2 (#f59e0b) */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            borderRadius: "999px",
            border: `4px solid ${LIGHT_THEME.accent}`,
            transform: `scale(${0.85 + ring2 * 0.95})`,
            opacity: (1 - ring2) * 0.7,
          }}
        />
        <div
          style={{
            width: 112,
            height: 112,
            borderRadius: "999px",
            background: LIGHT_THEME.bannerGradient,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 18px 40px rgba(15, 118, 110, 0.3)",
            transform: `rotate(${bellSwing}deg)`,
          }}
        >
          <Bell size={54} color="#ffffff" />
        </div>
        {/* نقطة تنبيه ذهبية */}
        <div
          style={{
            position: "absolute",
            top: 18,
            right: 18,
            width: 24,
            height: 24,
            borderRadius: "999px",
            backgroundColor: LIGHT_THEME.accent,
            border: "4px solid #f8fafc",
            transform: `scale(${notifSpring})`,
          }}
        />
      </div>

      {/* Mockup موبايل */}
      <div
        style={{
          width: 720,
          height: 820,
          backgroundColor: "#0f172a",
          borderRadius: 56,
          padding: 18,
          boxShadow: "0 36px 80px rgba(15, 23, 42, 0.28)",
          transform: `translateY(${(1 - phoneSpring) * 140}px) scale(${0.9 + phoneSpring * 0.1})`,
          marginBottom: 56,
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            backgroundColor: LIGHT_THEME.bg,
            borderRadius: 42,
            overflow: "hidden",
            position: "relative",
            padding: "28px 28px 24px",
            display: "flex",
            flexDirection: "column",
          }}
        >
          {/* شريط الحالة / النوتش */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 26,
              padding: "0 12px",
            }}
          >
            <span
              style={{
                fontSize: 22,
                fontWeight: 700,
                color: LIGHT_THEME.textMain,
                direction: "ltr",
              }}
            >
              04:55 PM
            </span>
            <div
              style={{
                width: 140,
                height: 30,
                borderRadius: 999,
                backgroundColor: "#0f172a",
              }}
            />
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <Wifi size={22} color={LIGHT_THEME.primary} />
            </div>
          </div>

          {/* ترويسة الموقع داخل الموبايل */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              background: LIGHT_THEME.cardBg,
              border: `1px solid ${LIGHT_THEME.border}`,
              borderRadius: LIGHT_THEME.radius,
              padding: "16px 24px",
              marginBottom: 26,
            }}
          >
            <span
              style={{
                fontFamily: FONTS.logo,
                fontSize: 40,
                fontWeight: 900,
                color: LIGHT_THEME.primary,
              }}
            >
              ذكّر
            </span>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                color: LIGHT_THEME.primary,
                fontSize: 20,
                fontWeight: 700,
                background: "rgba(20, 184, 166, 0.1)",
                padding: "6px 16px",
                borderRadius: 999,
              }}
            >
              <span
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: "999px",
                  background: LIGHT_THEME.primaryLight,
                }}
              />
              <span>متصل</span>
            </div>
          </div>

          {/* بطاقة الإشعار اللحظي */}
          <div
            style={{
              background: LIGHT_THEME.cardBg,
              border: `2px solid ${LIGHT_THEME.primaryLight}`,
              borderRadius: LIGHT_THEME.radius,
              padding: "28px 26px",
              boxShadow: "0 20px 44px rgba(15, 118, 110, 0.18)",
              transform: `translateY(${(1 - notifSpring) * -120}px) scale(${0.92 + notifSpring * 0.08})`,
              opacity: interpolate(notifSpring, [0, 0.4], [0, 1], {
                extrapolateRight: "clamp",
              }),
              marginBottom: 24,
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: 14,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 12,
                    background: "rgba(15, 118, 110, 0.12)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Moon size={28} color={LIGHT_THEME.primary} />
                </div>
                <span
                  style={{
                    fontFamily: FONTS.logo,
                    fontSize: 30,
                    fontWeight: 800,
                    color: LIGHT_THEME.primary,
                  }}
                >
                  ذكّر
                </span>
              </div>
              <span
                style={{
                  background: "rgba(245, 158, 11, 0.16)",
                  color: "#b45309",
                  padding: "6px 14px",
                  borderRadius: 999,
                  fontSize: 20,
                  fontWeight: 700,
                }}
              >
                الآن
              </span>
            </div>

            <div
              style={{
                fontFamily: FONTS.heading,
                fontSize: 36,
                fontWeight: 800,
                color: LIGHT_THEME.textMain,
                lineHeight: 1.4,
                marginBottom: 12,
              }}
            >
              أذكار المساء — وصلت في وقتها.
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                color: LIGHT_THEME.primary,
                fontSize: 24,
                fontWeight: 600,
              }}
            >
              <CheckCircle2 size={24} />
              <span>ابدأ القراءة الآن بكل هدوء</span>
            </div>
          </div>

          {/* محتوى هادئ في خلفية الموبايل (Banner الصلاة القادمة) */}
          <div
            style={{
              background: LIGHT_THEME.bannerGradient,
              borderRadius: LIGHT_THEME.radius,
              padding: "26px 28px",
              color: "#ffffff",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              opacity: 0.9,
            }}
          >
            <div>
              <div style={{ fontSize: 22, opacity: 0.85, marginBottom: 4 }}>
                الصلاة القادمة
              </div>
              <div
                style={{
                  fontFamily: FONTS.heading,
                  fontSize: 38,
                  fontWeight: 800,
                }}
              >
                المغرب
              </div>
            </div>
            <div style={{ textAlign: "left" }}>
              <div
                style={{
                  fontSize: 40,
                  fontWeight: 800,
                  direction: "ltr",
                }}
              >
                05:06
              </div>
              <div style={{ fontSize: 20, opacity: 0.85 }}>متبقي: 00:11:24</div>
            </div>
          </div>
        </div>
      </div>

      {/* النص السفلي للمشهد 3 */}
      <h2
        style={{
          fontFamily: FONTS.heading,
          fontSize: 54,
          fontWeight: 800,
          color: LIGHT_THEME.textMain,
          textAlign: "center",
          lineHeight: 1.42,
          maxWidth: 900,
          opacity: textOpacity,
          transform: `translateY(${textY}px)`,
        }}
      >
        إشعارات لحظية{" "}
        <span style={{ color: LIGHT_THEME.primary }}>
          طول ما أنت متصل بالإنترنت.
        </span>
      </h2>
    </AbsoluteFill>
  );
};
