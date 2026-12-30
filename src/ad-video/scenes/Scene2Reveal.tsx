import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Globe, Sparkles } from "lucide-react";
import { BackgroundPattern } from "../components/BackgroundPattern";
import { ZakkerLogo } from "../components/ZakkerLogo";
import { FONTS, LIGHT_THEME, SITE_URL } from "../tokens";

/**
 * المشهد 2 — دخول "ذكّر" (0:06 – 0:11 | 150 إطار)
 * ظهور لوجو ذكّر بخط اللوجو المعتمد مع إبراز الشدّة على الكاف وومضة #f59e0b.
 */
export const Scene2Reveal: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const logoSpring = spring({
    frame: Math.max(0, frame - 6),
    fps,
    config: { damping: 13, stiffness: 110, mass: 0.9 },
  });

  const haloScale = interpolate(frame, [0, 50, 120], [0.6, 1.15, 1.0], {
    easing: Easing.out(Easing.cubic),
    extrapolateRight: "clamp",
  });

  const taglineOpacity = interpolate(frame, [38, 60], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const taglineY = interpolate(frame, [38, 64], [30, 0], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const urlSpring = spring({
    frame: Math.max(0, frame - 64),
    fps,
    config: { damping: 15, stiffness: 140 },
  });

  const exitOpacity = interpolate(frame, [130, 150], [1, 0], {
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
        opacity: exitOpacity,
      }}
    >
      <BackgroundPattern color={LIGHT_THEME.primary} opacity={0.05} />

      {/* هالة هادئة خلف الشعار */}
      <div
        style={{
          position: "absolute",
          width: 720,
          height: 720,
          borderRadius: "999px",
          background:
            "radial-gradient(circle, rgba(20, 184, 166, 0.16) 0%, rgba(245, 158, 11, 0.06) 45%, transparent 72%)",
          transform: `scale(${haloScale})`,
          pointerEvents: "none",
        }}
      />

      {/* شارة بسيطة */}
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 10,
          background: "rgba(15, 118, 110, 0.08)",
          border: `1px solid rgba(15, 118, 110, 0.2)`,
          color: LIGHT_THEME.primary,
          padding: "12px 28px",
          borderRadius: 999,
          fontSize: 28,
          fontWeight: 700,
          marginBottom: 42,
          opacity: interpolate(frame, [0, 18], [0, 1], {
            extrapolateRight: "clamp",
          }),
          transform: `translateY(${interpolate(frame, [0, 20], [18, 0], {
            extrapolateRight: "clamp",
          })}px)`,
        }}
      >
        <Sparkles size={26} color={LIGHT_THEME.accent} />
        <span>بديلك الهادئ للأذكار</span>
      </div>

      {/* اللوجو الرئيسي: ذكّر مع إبراز الشدّة */}
      <div
        style={{
          transform: `scale(${0.78 + logoSpring * 0.22}) translateY(${(1 - logoSpring) * 30}px)`,
          opacity: interpolate(frame, [4, 20], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          marginBottom: 28,
        }}
      >
        <ZakkerLogo
          size={240}
          color={LIGHT_THEME.primary}
          shimmerColor={LIGHT_THEME.accent}
          animateShadda
          shaddaDelay={16}
        />
      </div>

      {/* فاصل أنيق */}
      <div
        style={{
          width: interpolate(frame, [28, 52], [0, 180], {
            easing: Easing.out(Easing.cubic),
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          height: 5,
          borderRadius: 999,
          background: `linear-gradient(90deg, ${LIGHT_THEME.primaryLight}, ${LIGHT_THEME.accent}, ${LIGHT_THEME.primary})`,
          marginBottom: 44,
        }}
      />

      {/* السطر التعريفي */}
      <h2
        style={{
          fontFamily: FONTS.heading,
          fontSize: 58,
          fontWeight: 700,
          color: LIGHT_THEME.textMain,
          textAlign: "center",
          lineHeight: 1.45,
          maxWidth: 820,
          opacity: taglineOpacity,
          transform: `translateY(${taglineY}px)`,
          marginBottom: 60,
        }}
      >
        تجربة هادئة بهوية{" "}
        <span style={{ color: LIGHT_THEME.primary }}>مريحة للعين.</span>
      </h2>

      {/* رابط الموقع */}
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 14,
          background: LIGHT_THEME.cardBg,
          border: `1px solid ${LIGHT_THEME.border}`,
          padding: "20px 44px",
          borderRadius: 999,
          boxShadow: "0 14px 36px rgba(15, 118, 110, 0.12)",
          transform: `scale(${urlSpring})`,
          direction: "ltr",
        }}
      >
        <Globe size={32} color={LIGHT_THEME.primary} />
        <span
          style={{
            fontFamily: FONTS.body,
            fontSize: 36,
            fontWeight: 700,
            color: LIGHT_THEME.primaryDark,
            letterSpacing: "0.01em",
          }}
        >
          {SITE_URL}
        </span>
      </div>
    </AbsoluteFill>
  );
};
