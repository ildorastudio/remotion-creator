import React, { useState } from "react";
import { Img, staticFile } from "remotion";

interface ImageWithFallbackProps {
  src: string;
  style?: React.CSSProperties;
}

export const ImageWithFallback: React.FC<ImageWithFallbackProps> = ({
  src,
  style,
}) => {
  const [hasError, setHasError] = useState(false);

  const finalSrc = src.startsWith("http") ? src : staticFile(src);
  const fallbackSrc = staticFile("fallback.png");

  return (
    <Img
      src={hasError ? fallbackSrc : finalSrc}
      onError={() => setHasError(true)}
      style={{
        objectFit: "cover",
        ...style,
      }}
    />
  );
};
