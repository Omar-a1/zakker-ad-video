import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { BookOpen, Home, Moon, Sun, Type } from "lucide-react";
import { BackgroundPattern } from "../components/BackgroundPattern";
import { FONTS, LIGHT_THEME } from "../tokens";

/**
 * المشهد 4 — أقسام وراحة القراءة (0:18 – 0:25 | 210 إطار)
 * بطاقات بـ radius: 14px مع كارت عريض "جميع الأذكار" وتحكم حي في حجم خط Amiri.
 */
export const Scene4Reading: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerOpacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateRight: "clamp",
  });

  const c1 = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 14, stiffness: 130 },
  });
  const c2 = spring({
    frame: Math.max(0, frame - 18),
    fps,
    config: { damping: 14, stiffness: 130 },
  });
  const c3 = spring({
    frame: Math.max(0, frame - 28),
    fps,
    config: { damping: 14, stiffness: 130 },
  });
  const cWide = spring({
    frame: Math.max(0, frame - 38),
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  const readerSpring = spring({
    frame: Math.max(0, frame - 56),
    fps,
    config: { damping: 14, stiffness: 110 },
  });

  // تحريك حجم الخط بسلاسة لإظهار ميزة التكبير/التصغير المريحة للعين
  const scaleStep = interpolate(frame, [82, 108, 134, 160], [0, 1, 2, 1.5], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const fontSizePx = 38 + scaleStep * 10; // من 38px إلى 58px ثم يستقر على 53px
  const percentLabel = Math.round(100 + scaleStep * 18);

  const plusHighlight =
    (frame >= 82 && frame <= 102) || (frame >= 108 && frame <= 128);
  const minusHighlight = frame >= 138 && frame <= 156;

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
        padding: "110px 64px",
        justifyContent: "center",
        opacity: exitOpacity,
      }}
    >
      <BackgroundPattern color={LIGHT_THEME.primary} opacity={0.045} />

      {/* عنوان المشهد */}
      <div
        style={{
          textAlign: "center",
          marginBottom: 46,
          opacity: headerOpacity,
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 10,
            background: "rgba(15, 118, 110, 0.08)",
            border: "1px solid rgba(15, 118, 110, 0.2)",
            color: LIGHT_THEME.primary,
            padding: "10px 26px",
            borderRadius: 999,
            fontSize: 26,
            fontWeight: 700,
            marginBottom: 20,
          }}
        >
          <BookOpen size={26} />
          <span>أقسام مرتّبة وخط واضح</span>
        </div>
        <h2
          style={{
            fontFamily: FONTS.heading,
            fontSize: 58,
            fontWeight: 900,
            color: LIGHT_THEME.textMain,
          }}
        >
          كل أذكارك في{" "}
          <span style={{ color: LIGHT_THEME.primary }}>مكان واحد مريح</span>
        </h2>
      </div>

      {/* شبكة البطاقات (border-radius: 14px) */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 24,
          marginBottom: 24,
        }}
      >
        {/* أذكار الصباح والمساء */}
        <div
          style={{
            gridColumn: "1 / -1",
            background: LIGHT_THEME.cardBg,
            border: `1px solid ${LIGHT_THEME.border}`,
            borderRadius: LIGHT_THEME.radius,
            padding: "30px 34px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            boxShadow: "0 10px 26px rgba(15, 23, 42, 0.05)",
            transform: `translateY(${(1 - c1) * 40}px) scale(${0.94 + c1 * 0.06})`,
            opacity: c1,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
            <div
              style={{
                width: 72,
                height: 72,
                borderRadius: LIGHT_THEME.radius,
                background: "rgba(245, 158, 11, 0.14)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Sun size={38} color={LIGHT_THEME.accent} />
            </div>
            <div>
              <div
                style={{
                  fontFamily: FONTS.amiri,
                  fontSize: 42,
                  fontWeight: 700,
                  color: LIGHT_THEME.textMain,
                  lineHeight: 1.3,
                }}
              >
                أذكار الصباح والمساء
              </div>
              <div
                style={{
                  fontSize: 24,
                  color: LIGHT_THEME.textMuted,
                  fontWeight: 500,
                }}
              >
                بعدادات تفاعلية وحفظ تلقائي لتقدمك
              </div>
            </div>
          </div>
          <div
            style={{
              background: LIGHT_THEME.primary,
              color: "#ffffff",
              padding: "12px 26px",
              borderRadius: LIGHT_THEME.radius,
              fontSize: 24,
              fontWeight: 700,
            }}
          >
            ابدأ الآن
          </div>
        </div>

        {/* أذكار النوم */}
        <div
          style={{
            background: LIGHT_THEME.cardBg,
            border: `1px solid ${LIGHT_THEME.border}`,
            borderRadius: LIGHT_THEME.radius,
            padding: "30px 26px",
            textAlign: "center",
            boxShadow: "0 10px 26px rgba(15, 23, 42, 0.05)",
            transform: `translateY(${(1 - c2) * 40}px) scale(${0.94 + c2 * 0.06})`,
            opacity: c2,
          }}
        >
          <div
            style={{
              width: 68,
              height: 68,
              borderRadius: LIGHT_THEME.radius,
              background: "rgba(15, 118, 110, 0.1)",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              marginBottom: 14,
            }}
          >
            <Moon size={36} color={LIGHT_THEME.primary} />
          </div>
          <div
            style={{
              fontFamily: FONTS.amiri,
              fontSize: 40,
              fontWeight: 700,
              color: LIGHT_THEME.textMain,
            }}
          >
            أذكار النوم
          </div>
        </div>

        {/* أذكار المنزل */}
        <div
          style={{
            background: LIGHT_THEME.cardBg,
            border: `1px solid ${LIGHT_THEME.border}`,
            borderRadius: LIGHT_THEME.radius,
            padding: "30px 26px",
            textAlign: "center",
            boxShadow: "0 10px 26px rgba(15, 23, 42, 0.05)",
            transform: `translateY(${(1 - c3) * 40}px) scale(${0.94 + c3 * 0.06})`,
            opacity: c3,
          }}
        >
          <div
            style={{
              width: 68,
              height: 68,
              borderRadius: LIGHT_THEME.radius,
              background: "rgba(15, 118, 110, 0.1)",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              marginBottom: 14,
            }}
          >
            <Home size={36} color={LIGHT_THEME.primary} />
          </div>
          <div
            style={{
              fontFamily: FONTS.amiri,
              fontSize: 40,
              fontWeight: 700,
              color: LIGHT_THEME.textMain,
            }}
          >
            أذكار المنزل
          </div>
        </div>

        {/* جميع الأذكار — كارت عريض يشبه card-full-width */}
        <div
          style={{
            gridColumn: "1 / -1",
            background: LIGHT_THEME.fullWidthCardGradient,
            border: `1px solid rgba(15, 118, 110, 0.25)`,
            borderRadius: LIGHT_THEME.radius,
            padding: "32px 34px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            boxShadow: "0 12px 30px rgba(15, 118, 110, 0.08)",
            transform: `translateY(${(1 - cWide) * 40}px) scale(${0.94 + cWide * 0.06})`,
            opacity: cWide,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
            <div
              style={{
                width: 72,
                height: 72,
                borderRadius: LIGHT_THEME.radius,
                background: "rgba(15, 118, 110, 0.14)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <BookOpen size={38} color={LIGHT_THEME.primary} />
            </div>
            <div>
              <div
                style={{
                  fontFamily: FONTS.amiri,
                  fontSize: 42,
                  fontWeight: 700,
                  color: LIGHT_THEME.primaryDark,
                }}
              >
                جميع الأذكار
              </div>
              <div
                style={{
                  fontSize: 23,
                  color: LIGHT_THEME.textMuted,
                  fontWeight: 500,
                }}
              >
                الاستيقاظ، الخلاء، الوضوء والمزيد في صفحة واحدة
              </div>
            </div>
          </div>
          <div
            style={{
              background: LIGHT_THEME.primaryDark,
              color: "#ffffff",
              padding: "12px 24px",
              borderRadius: LIGHT_THEME.radius,
              fontSize: 22,
              fontWeight: 700,
            }}
          >
            عرض الكل
          </div>
        </div>
      </div>

      {/* بطاقة التحكم في حجم الخط وراحة القراءة */}
      <div
        style={{
          marginTop: 22,
          background: LIGHT_THEME.cardBg,
          border: `1.5px solid ${LIGHT_THEME.primaryLight}`,
          borderRadius: LIGHT_THEME.radius,
          padding: "30px 36px 36px",
          boxShadow: "0 18px 44px rgba(15, 118, 110, 0.12)",
          transform: `translateY(${(1 - readerSpring) * 60}px)`,
          opacity: readerSpring,
        }}
      >
        {/* شريط التحكم في حجم الخط */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            paddingBottom: 22,
            marginBottom: 24,
            borderBottom: `1px solid ${LIGHT_THEME.border}`,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <Type size={28} color={LIGHT_THEME.primary} />
            <span
              style={{
                fontSize: 26,
                fontWeight: 700,
                color: LIGHT_THEME.textMain,
              }}
            >
              التحكم في حجم الخط
            </span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              direction: "ltr",
            }}
          >
            <div
              style={{
                width: 58,
                height: 46,
                borderRadius: 10,
                border: `1px solid ${minusHighlight ? LIGHT_THEME.primary : LIGHT_THEME.border}`,
                background: minusHighlight
                  ? "rgba(15, 118, 110, 0.14)"
                  : LIGHT_THEME.bg,
                color: LIGHT_THEME.textMain,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 24,
                fontWeight: 800,
                transform: minusHighlight ? "scale(0.94)" : "scale(1)",
              }}
            >
              A-
            </div>
            <span
              style={{
                fontSize: 24,
                fontWeight: 800,
                color: LIGHT_THEME.primary,
                minWidth: 74,
                textAlign: "center",
              }}
            >
              {percentLabel}%
            </span>
            <div
              style={{
                width: 58,
                height: 46,
                borderRadius: 10,
                border: `1px solid ${plusHighlight ? LIGHT_THEME.primary : LIGHT_THEME.border}`,
                background: plusHighlight
                  ? LIGHT_THEME.primary
                  : LIGHT_THEME.bg,
                color: plusHighlight ? "#ffffff" : LIGHT_THEME.textMain,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 24,
                fontWeight: 800,
                transform: plusHighlight ? "scale(1.08)" : "scale(1)",
              }}
            >
              A+
            </div>
          </div>
        </div>

        {/* نص الذكر بخط Amiri مضبوط بالشكل */}
        <div
          style={{
            fontFamily: FONTS.amiri,
            fontSize: fontSizePx,
            lineHeight: 1.9,
            color: "#0f172a",
            textAlign: "center",
            minHeight: 165,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontWeight: 400,
          }}
        >
          «أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ
          إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ»
        </div>
      </div>
    </AbsoluteFill>
  );
};
