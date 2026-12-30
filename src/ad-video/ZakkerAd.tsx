import React from "react";
import {
  AbsoluteFill,
  Audio,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";
import "./fonts.css";
import {
  LIGHT_THEME,
  OUTRO_FADE_FRAMES,
  SCENE_TIMINGS,
  VIDEO,
} from "./tokens";
import { Scene1Problem } from "./scenes/Scene1Problem";
import { Scene2Reveal } from "./scenes/Scene2Reveal";
import { Scene3Notifications } from "./scenes/Scene3Notifications";
import { Scene4Reading } from "./scenes/Scene4Reading";
import { Scene5Outro } from "./scenes/Scene5Outro";

/**
 * الإعلان الترويجي الكامل لموقع "ذكّر" مع التعليق الصوتي الخارجي (ElevenLabs)
 * المدة: 35.004 ثانية (1051 إطار) + 15 إطار Fade Out = 1066 إطار @ 30fps
 * المقاس: 1080×1920 (9:16)
 */
export const ZakkerAd: React.FC = () => {
  const frame = useCurrentFrame();

  const outroFadeOpacity = interpolate(
    frame,
    [VIDEO.durationInFrames - OUTRO_FADE_FRAMES, VIDEO.durationInFrames],
    [1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  return (
    <AbsoluteFill
      dir="rtl"
      style={{
        backgroundColor: LIGHT_THEME.bg,
        direction: "rtl",
        opacity: outroFadeOpacity,
      }}
    >
      {/* التعليق الصوتي الخارجي من ElevenLabs */}
      <Audio src={staticFile("voiceover.mp3")} />

      {/* المشهد 1 — المشكلة (0:00 – 0:07.0) */}
      <Sequence
        name="1 - المشكلة"
        from={SCENE_TIMINGS.problem.start}
        durationInFrames={SCENE_TIMINGS.problem.duration}
      >
        <Scene1Problem />
      </Sequence>

      {/* المشهد 2 — دخول "ذكّر" (0:07.0 – 0:12.8) */}
      <Sequence
        name="2 - دخول ذكّر"
        from={SCENE_TIMINGS.reveal.start}
        durationInFrames={SCENE_TIMINGS.reveal.duration}
      >
        <Scene2Reveal />
      </Sequence>

      {/* المشهد 3 — الإشعارات اللحظية (0:12.8 – 0:21.0) */}
      <Sequence
        name="3 - الإشعارات اللحظية"
        from={SCENE_TIMINGS.notifications.start}
        durationInFrames={SCENE_TIMINGS.notifications.duration}
      >
        <Scene3Notifications />
      </Sequence>

      {/* المشهد 4 — أقسام وراحة القراءة (0:21.0 – 0:29.2) */}
      <Sequence
        name="4 - أقسام وراحة القراءة"
        from={SCENE_TIMINGS.reading.start}
        durationInFrames={SCENE_TIMINGS.reading.duration}
      >
        <Scene4Reading />
      </Sequence>

      {/* المشهد 5 — الختام (0:29.2 – 0:35.5) */}
      <Sequence
        name="5 - الختام"
        from={SCENE_TIMINGS.outro.start}
        durationInFrames={SCENE_TIMINGS.outro.duration}
      >
        <Scene5Outro />
      </Sequence>
    </AbsoluteFill>
  );
};
