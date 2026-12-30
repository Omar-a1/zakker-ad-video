import React from "react";
import { Composition } from "remotion";
import { ZakkerAd } from "./ZakkerAd";
import { VIDEO } from "./tokens";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="ZakkerAd"
        component={ZakkerAd}
        durationInFrames={VIDEO.durationInFrames}
        fps={VIDEO.fps}
        width={VIDEO.width}
        height={VIDEO.height}
      />
    </>
  );
};
