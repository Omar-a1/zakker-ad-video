import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { AlertTriangle, BellOff, EyeOff, Layers, X } from "lucide-react";
import { DARK_THEME, FONTS, LIGHT_THEME } from "../tokens";

/**
 * المشهد 1 — المشكلة (0:00 – 0:06 | 180 إطار)
 * عرض سريع لسلبيات المواقع القديمة في Dark Mode مجهد ثم مسح بصري سلس يزيل الفوضى.
 */
export const Scene1Problem: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // دخول الكروت المزدحمة بشكل فوضوي سريع
  const card1 = spring({
    frame: Math.max(0, frame - 6),
    fps,
    config: { damping: 12, stiffness: 160 },
  });
  const card2 = spring({
    frame: Math.max(0, frame - 18),
    fps,
    config: { damping: 12, stiffness: 160 },
  });
  const card3 = spring({
    frame: Math.max(0, frame - 30),
    fps,
    config: { damping: 12, stiffness: 160 },
  });
  const popup1 = spring({
    frame: Math.max(0, frame - 42),
    fps,
    config: { damping: 14, stiffness: 180 },
  });

  // اهتزاز خفيف يعكس الإزعاج البصري قبل المسح
  const clutterShake =
    frame > 50 && frame < 130
      ? Math.sin(frame * 0.9) * 3.5 * interpolate(frame, [50, 125], [1, 0])
      : 0;

  // دخول النص الرئيسي بوضوح
  const headlineOpacity = interpolate(frame, [62, 82], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const headlineY = interpolate(frame, [62, 88], [40, 0], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // انتقال سلس يمسح الفوضى في نهاية المشهد (إطار 142 → 180)
  const wipeProgress = interpolate(frame, [142, 178], [0, 100], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const clutterFade = interpolate(frame, [130, 165], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: DARK_THEME.bg,
        direction: "rtl",
        fontFamily: FONTS.body,
        overflow: "hidden",
      }}
    >
      {/* خلفية مجهدة قليلاً لإبراز المشكلة */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 20% 20%, rgba(239, 68, 68, 0.16), transparent 45%), radial-gradient(circle at 80% 70%, rgba(245, 158, 11, 0.12), transparent 45%)",
          opacity: clutterFade,
        }}
      />

      {/* محاكاة واجهة موقع قديم مزدحم */}
      <AbsoluteFill
        style={{
          padding: "130px 64px",
          opacity: clutterFade,
          transform: `translateX(${clutterShake}px)`,
        }}
      >
        {/* وسم أعلى المشهد */}
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 12,
            background: "rgba(239, 68, 68, 0.16)",
            border: "1px solid rgba(239, 68, 68, 0.45)",
            color: "#fca5a5",
            padding: "12px 26px",
            borderRadius: 999,
            fontSize: 28,
            fontWeight: 700,
            alignSelf: "center",
            marginBottom: 44,
          }}
        >
          <AlertTriangle size={28} />
          <span>مواقع الأذكار القديمة</span>
        </div>

        {/* بطاقة 1: واجهة مزدحمة */}
        <div
          style={{
            background: DARK_THEME.cardBg,
            border: "2px solid rgba(239, 68, 68, 0.35)",
            borderRadius: LIGHT_THEME.radius,
            padding: "28px 32px",
            marginBottom: 24,
            transform: `translateY(${(1 - card1) * -60}px) rotate(-2deg) scale(${0.92 + card1 * 0.08})`,
            boxShadow: "0 20px 45px rgba(0,0,0,0.45)",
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
              <Layers size={30} color="#ef4444" />
              <span
                style={{
                  color: DARK_THEME.textMain,
                  fontSize: 32,
                  fontWeight: 700,
                }}
              >
                واجهة مزدحمة وتشتيت مستمر
              </span>
            </div>
            <X size={26} color="#94a3b8" />
          </div>
          {/* أسطر عشوائية صغيرة مجهدة للعين */}
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <div
              style={{
                height: 12,
                width: "92%",
                background: "#334155",
                borderRadius: 6,
              }}
            />
            <div
              style={{
                height: 12,
                width: "76%",
                background: "#334155",
                borderRadius: 6,
              }}
            />
            <div style={{ display: "flex", gap: 10, marginTop: 8 }}>
              {["إعلان", "نافذة", "قائمة", "بنر"].map((label, i) => (
                <div
                  key={i}
                  style={{
                    flex: 1,
                    textAlign: "center",
                    padding: "8px 6px",
                    background: i % 2 === 0 ? "#7f1d1d" : "#78350f",
                    color: "#fde68a",
                    fontSize: 20,
                    fontWeight: 700,
                    borderRadius: 6,
                  }}
                >
                  {label}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* بطاقة 2: ألوان مجهدة للعين */}
        <div
          style={{
            background: "#1e1b4b",
            border: "2px solid #f43f5e",
            borderRadius: LIGHT_THEME.radius,
            padding: "28px 32px",
            marginBottom: 24,
            transform: `translateX(${(1 - card2) * 80}px) rotate(1.8deg) scale(${0.92 + card2 * 0.08})`,
            boxShadow: "0 20px 45px rgba(244, 63, 94, 0.2)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <EyeOff size={32} color="#fb7185" />
            <span
              style={{ color: "#ffe4e6", fontSize: 32, fontWeight: 700 }}
            >
              ألوان فاقعة وخط صغير يتعب العين
            </span>
          </div>
          <p
            style={{
              marginTop: 12,
              fontSize: 22,
              color: "#f43f5e",
              lineHeight: 1.4,
            }}
          >
            تباين قاسٍ بدون وضع ليلي مريح أو تحكم واضح في حجم الخط للقراءة اليومية.
          </p>
        </div>

        {/* بطاقة 3: غياب التنبيهات */}
        <div
          style={{
            background: DARK_THEME.cardBg,
            border: "2px solid rgba(251, 191, 36, 0.45)",
            borderRadius: LIGHT_THEME.radius,
            padding: "28px 32px",
            transform: `translateX(${(1 - card3) * -80}px) rotate(-1.5deg) scale(${0.92 + card3 * 0.08})`,
            boxShadow: "0 20px 45px rgba(0,0,0,0.4)",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <BellOff size={32} color={DARK_THEME.accent} />
              <span
                style={{
                  color: DARK_THEME.textMain,
                  fontSize: 32,
                  fontWeight: 700,
                }}
              >
                مفيش تنبيهات.. ووقت الذكر بيضيع
              </span>
            </div>
            <span
              style={{
                background: "rgba(251, 191, 36, 0.16)",
                color: DARK_THEME.accent,
                padding: "6px 16px",
                borderRadius: 999,
                fontSize: 22,
                fontWeight: 700,
              }}
            >
              0 تنبيه
            </span>
          </div>
        </div>

        {/* نافذة منبثقة مزعجة */}
        <div
          style={{
            position: "absolute",
            top: 470,
            left: 52,
            background: "#dc2626",
            color: "#ffffff",
            padding: "14px 24px",
            borderRadius: 12,
            fontSize: 24,
            fontWeight: 800,
            boxShadow: "0 16px 35px rgba(220, 38, 38, 0.45)",
            transform: `scale(${popup1}) rotate(-6deg)`,
            display: "flex",
            alignItems: "center",
            gap: 10,
          }}
        >
          <X size={24} />
          <span>إعلان منبثق!</span>
        </div>
      </AbsoluteFill>

      {/* طبقة التعتيم لإبراز النص الرئيسي للمشكلة */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, rgba(9, 13, 22, 0.35) 0%, rgba(9, 13, 22, 0.88) 55%, rgba(9, 13, 22, 0.96) 100%)",
          opacity: headlineOpacity,
          pointerEvents: "none",
        }}
      />

      {/* نص المشهد 1 */}
      <AbsoluteFill
        style={{
          justifyContent: "flex-end",
          alignItems: "center",
          padding: "0 72px 260px",
          opacity: headlineOpacity * clutterFade,
          transform: `translateY(${headlineY}px)`,
        }}
      >
        <h1
          style={{
            fontFamily: FONTS.heading,
            fontSize: 66,
            fontWeight: 900,
            color: DARK_THEME.textMain,
            textAlign: "center",
            lineHeight: 1.48,
            textShadow: "0 10px 30px rgba(0, 0, 0, 0.55)",
          }}
        >
          قراءة الأذكار مش المفروض{" "}
          <span style={{ color: DARK_THEME.accent }}>تتعب عينك..</span>
          <br />
          ولا تضيع وقتها.
        </h1>
      </AbsoluteFill>

      {/* مسح سلس يزيل الفوضى ويدخل على خلفية "ذكّر" الهادئة */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundColor: LIGHT_THEME.bg,
          clipPath: `inset(0 0 ${100 - wipeProgress}% 0)`,
        }}
      />
      {wipeProgress > 0 && wipeProgress < 100 && (
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: `${wipeProgress}%`,
            height: 10,
            background: `linear-gradient(90deg, ${LIGHT_THEME.primaryLight}, ${LIGHT_THEME.accent}, ${LIGHT_THEME.primary})`,
            boxShadow: `0 0 36px ${LIGHT_THEME.primaryLight}`,
          }}
        />
      )}
    </AbsoluteFill>
  );
};
