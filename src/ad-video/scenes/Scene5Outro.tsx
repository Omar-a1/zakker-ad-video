import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { ArrowLeft, Globe } from "lucide-react";
import { BackgroundPattern } from "../components/BackgroundPattern";
import { ZakkerLogo } from "../components/ZakkerLogo";
import { FONTS, LIGHT_THEME, SITE_URL } from "../tokens";

/**
 * المشهد 5 — الختام (0:25 – 0:30 | 150 إطار)
 * Banner بالتدرج الأساسي (#0f766e → #0d5a54) + اسم ذكّر + CTA واضح ورابط الموقع.
 */
export const Scene5Outro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enterScale = interpolate(frame, [0, 24], [1.08, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateRight: "clamp",
  });

  const logoSpring = spring({
    frame: Math.max(0, frame - 6),
    fps,
    config: { damping: 12, stiffness: 120 },
  });

  const taglineOpacity = interpolate(frame, [28, 48], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const taglineY = interpolate(frame, [28, 52], [30, 0], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const ctaSpring = spring({
    frame: Math.max(0, frame - 52),
    fps,
    config: { damping: 14, stiffness: 135 },
  });

  // نبض خفيف لزر الدعوة لاتخاذ إجراء (CTA)
  const ctaPulse =
    frame > 76 ? 1 + Math.sin((frame - 76) * 0.14) * 0.025 : 1;

  return (
    <AbsoluteFill
      style={{
        background: LIGHT_THEME.bannerGradient,
        direction: "rtl",
        fontFamily: FONTS.body,
        alignItems: "center",
        justifyContent: "center",
        transform: `scale(${enterScale})`,
        overflow: "hidden",
      }}
    >
      {/* زخرفة إسلامية شفافة */}
      <BackgroundPattern color="#ffffff" opacity={0.075} />

      {/* هالة مضيئة ناعمة */}
      <div
        style={{
          position: "absolute",
          width: 860,
          height: 860,
          borderRadius: "999px",
          background:
            "radial-gradient(circle, rgba(251, 191, 36, 0.22) 0%, rgba(20, 184, 166, 0.16) 45%, transparent 72%)",
          pointerEvents: "none",
        }}
      />

      {/* اسم "ذكّر" الرئيسي باللون الأبيض وومضة ذهبية على الشدّة */}
      <div
        style={{
          transform: `scale(${0.75 + logoSpring * 0.25})`,
          opacity: interpolate(frame, [0, 18], [0, 1], {
            extrapolateRight: "clamp",
          }),
          marginBottom: 28,
        }}
      >
        <ZakkerLogo
          size={260}
          color="#ffffff"
          shimmerColor="#fbbf24"
          animateShadda
          shaddaDelay={12}
        />
      </div>

      {/* خط ذهبي فاصل */}
      <div
        style={{
          width: interpolate(frame, [18, 42], [0, 220], {
            easing: Easing.out(Easing.cubic),
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          height: 5,
          borderRadius: 999,
          backgroundColor: "#fbbf24",
          marginBottom: 46,
          boxShadow: "0 0 22px rgba(251, 191, 36, 0.5)",
        }}
      />

      {/* الجملة الختامية */}
      <h2
        style={{
          fontFamily: FONTS.heading,
          fontSize: 64,
          fontWeight: 800,
          color: "#ffffff",
          textAlign: "center",
          lineHeight: 1.45,
          maxWidth: 860,
          marginBottom: 74,
          opacity: taglineOpacity,
          transform: `translateY(${taglineY}px)`,
          textShadow: "0 8px 26px rgba(0, 0, 0, 0.2)",
        }}
      >
        خلي ذكرك دايماً في وقته
      </h2>

      {/* زر الرابط النهائي */}
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 16,
          backgroundColor: "#ffffff",
          color: LIGHT_THEME.primaryDark,
          padding: "24px 50px",
          borderRadius: 999,
          boxShadow: "0 24px 55px rgba(0, 0, 0, 0.25)",
          transform: `scale(${ctaSpring * ctaPulse})`,
          direction: "ltr",
        }}
      >
        <Globe size={34} color={LIGHT_THEME.primary} />
        <span
          style={{
            fontFamily: FONTS.body,
            fontSize: 40,
            fontWeight: 800,
            letterSpacing: "0.01em",
          }}
        >
          {SITE_URL}
        </span>
        <div
          style={{
            width: 48,
            height: 48,
            borderRadius: "999px",
            background: LIGHT_THEME.accent,
            color: "#ffffff",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            marginLeft: 6,
          }}
        >
          <ArrowLeft size={28} />
        </div>
      </div>

      {/* سطر بسيط بالأسفل */}
      <div
        style={{
          position: "absolute",
          bottom: 110,
          color: "rgba(255, 255, 255, 0.85)",
          fontSize: 28,
          fontWeight: 500,
          opacity: interpolate(frame, [62, 84], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        متاح مجاناً على المتصفح وكتطبيق ويب PWA
      </div>
    </AbsoluteFill>
  );
};
