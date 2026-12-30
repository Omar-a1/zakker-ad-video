import React from "react";
import { AbsoluteFill } from "remotion";

interface BackgroundPatternProps {
  color?: string;
  opacity?: number;
}

/**
 * زخرفة هندسية إسلامية هادئة وخفيفة جداً لإعطاء عمق بصري دون تشتيت.
 */
export const BackgroundPattern: React.FC<BackgroundPatternProps> = ({
  color = "#0f766e",
  opacity = 0.055,
}) => {
  const patternId = React.useId();

  return (
    <AbsoluteFill style={{ pointerEvents: "none", opacity }}>
      <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern
            id={patternId}
            width="120"
            height="120"
            patternUnits="userSpaceOnUse"
          >
            <g fill="none" stroke={color} strokeWidth="1.2">
              <rect
                x="24"
                y="24"
                width="72"
                height="72"
                transform="rotate(0 60 60)"
              />
              <rect
                x="24"
                y="24"
                width="72"
                height="72"
                transform="rotate(45 60 60)"
              />
              <circle cx="60" cy="60" r="16" />
              <circle cx="60" cy="60" r="4" fill={color} />
            </g>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${patternId})`} />
      </svg>
    </AbsoluteFill>
  );
};
