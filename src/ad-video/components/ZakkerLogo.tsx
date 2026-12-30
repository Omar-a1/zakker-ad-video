import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FONTS, LIGHT_THEME } from "../tokens";

interface ZakkerLogoProps {
  size?: number;
  color?: string;
  shimmerColor?: string;
  animateShadda?: boolean;
  shaddaDelay?: number;
}

/**
 * يعرض شعار "ذكّر" مع الحفاظ على اتصال الحروف العربية (Single text run)
 * وإبراز بصري ناعم للشدّة فوق حرف الكاف بومضة ذهبية #f59e0b / #fbbf24.
 */
export const ZakkerLogo: React.FC<ZakkerLogoProps> = ({
  size = 180,
  color = LIGHT_THEME.primary,
  shimmerColor = LIGHT_THEME.accent,
  animateShadda = true,
  shaddaDelay = 18,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const localFrame = Math.max(0, frame - shaddaDelay);

  const pulseScale = animateShadda
    ? interpolate(localFrame, [0, 14, 28, 45], [0.4, 1.5, 1.0, 1.15], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 1;

  const pulseOpacity = animateShadda
    ? interpolate(localFrame, [0, 10, 26, 52], [0, 0.95, 0.35, 0.55], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 0.4;

  const starSpring = spring({
    frame: localFrame,
    fps,
    config: { damping: 12, stiffness: 120 },
  });

  const starRotate = interpolate(localFrame, [0, 45], [-25, 15], {
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "relative",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        direction: "rtl",
        lineHeight: 1.1,
      }}
    >
      {/* هالة ذهبية ناعمة فوق الشدّة على حرف الكاف */}
      {animateShadda && (
        <div
          style={{
            position: "absolute",
            top: "-10%",
            left: "41%",
            width: size * 0.42,
            height: size * 0.42,
            borderRadius: "999px",
            background: `radial-gradient(circle, ${shimmerColor}cc 0%, ${shimmerColor}33 48%, transparent 72%)`,
            transform: `translate(-50%, -25%) scale(${pulseScale})`,
            opacity: pulseOpacity,
            pointerEvents: "none",
            filter: "blur(6px)",
          }}
        />
      )}

      {/* ومضة نجمية خفيفة بجانب الشدّة */}
      {animateShadda && (
        <svg
          width={size * 0.24}
          height={size * 0.24}
          viewBox="0 0 24 24"
          fill="none"
          style={{
            position: "absolute",
            top: "-16%",
            left: "37%",
            transform: `translate(-50%, 0) scale(${starSpring}) rotate(${starRotate}deg)`,
            opacity: interpolate(localFrame, [0, 12, 34, 65], [0, 1, 0.85, 0.65], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            pointerEvents: "none",
            filter: `drop-shadow(0 0 10px ${shimmerColor})`,
          }}
        >
          <path
            d="M12 1L14.2 9.8L23 12L14.2 14.2L12 23L9.8 14.2L1 12L9.8 9.8L12 1Z"
            fill={shimmerColor}
          />
        </svg>
      )}

      {/* كلمة "ذكّر" كنص متصل واحد للحفاظ على رسم الحروف العربية */}
      <span
        style={{
          fontFamily: FONTS.logo,
          fontSize: size,
          fontWeight: 900,
          color,
          letterSpacing: "-0.02em",
          position: "relative",
          zIndex: 2,
          textShadow:
            color === "#ffffff"
              ? "0 8px 28px rgba(0, 0, 0, 0.18)"
              : "0 10px 30px rgba(15, 118, 110, 0.12)",
        }}
      >
        ذكّر
      </span>
    </div>
  );
};
