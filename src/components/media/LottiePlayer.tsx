import React, { useEffect, useState } from "react";
import { Lottie, LottieAnimationData } from "@remotion/lottie";
import { continueRender, delayRender, staticFile } from "remotion";

interface LottiePlayerProps {
  src: string;
  style?: React.CSSProperties;
}

export const LottiePlayer: React.FC<LottiePlayerProps> = ({ src, style }) => {
  const [animationData, setAnimationData] = useState<LottieAnimationData | null>(null);
  const [handle] = useState(() => delayRender("Loading Lottie animation"));

  useEffect(() => {
    const url = src.startsWith("http") ? src : staticFile(src);
    fetch(url)
      .then((res) => res.json())
      .then((data: LottieAnimationData) => {
        setAnimationData(data);
        continueRender(handle);
      })
      .catch((err) => {
        console.error("Failed to load lottie", err);
        continueRender(handle);
      });
  }, [src, handle]);

  if (!animationData) {
    return null;
  }

  return <Lottie animationData={animationData} style={style} />;
};
