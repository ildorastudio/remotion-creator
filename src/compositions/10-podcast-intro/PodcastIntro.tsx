import {
  AbsoluteFill,
  Audio,
  Sequence,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { PodcastIntroProps } from "./schema";

// ─── Waveform Bars ────────────────────────────────────────────────────────────

const WaveformBars: React.FC<{
  frame: number;
  color: string;
  opacity?: number;
}> = ({ frame, color, opacity = 1 }) => {
  const bars = Array.from({ length: 20 }, (_, i) => {
    const height = (Math.sin((frame + i * 8) * 0.15) * 0.5 + 0.5) * 80 + 20;
    return height;
  });

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 6,
        opacity,
      }}
    >
      {bars.map((height, i) => (
        <div
          key={i}
          style={{
            width: 8,
            height: `${height}%`,
            borderRadius: 4,
            backgroundColor: color,
            transition: "height 0.05s ease",
          }}
        />
      ))}
    </div>
  );
};

// ─── Microphone SVG ───────────────────────────────────────────────────────────

const MicIcon: React.FC<{ color: string; size?: number }> = ({
  color,
  size = 80,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    {/* Mic body */}
    <rect x="9" y="2" width="6" height="11" rx="3" fill={color} />
    {/* Mic stand arc */}
    <path
      d="M5 10a7 7 0 0 0 14 0"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
      fill="none"
    />
    {/* Stand line */}
    <line x1="12" y1="17" x2="12" y2="21" stroke={color} strokeWidth="2" strokeLinecap="round" />
    {/* Base */}
    <line x1="8" y1="21" x2="16" y2="21" stroke={color} strokeWidth="2" strokeLinecap="round" />
  </svg>
);

// ─── Phase 1: Show Intro (frames 0–60) ────────────────────────────────────────

const ShowIntro: React.FC<{
  showName: string;
  theme: PodcastIntroProps["theme"];
}> = ({ showName, theme }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const logoScale = spring({
    frame,
    fps,
    config: { damping: 10, stiffness: 80, mass: 0.8 },
    durationInFrames: 40,
  });

  const logoOpacity = interpolate(frame, [0, 15], [0, 1], {
    extrapolateRight: "clamp",
  });

  const titleOpacity = interpolate(frame, [20, 40], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const titleTranslateY = interpolate(frame, [20, 40], [30, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const waveOpacity = interpolate(frame, [30, 50], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
        gap: 32,
      }}
    >
      {/* Mic icon with glow */}
      <div
        style={{
          opacity: logoOpacity,
          transform: `scale(${logoScale})`,
          filter: `drop-shadow(0 0 24px ${theme.primaryColor})`,
        }}
      >
        <MicIcon color={theme.primaryColor} size={100} />
      </div>

      {/* Show name */}
      <div
        style={{
          opacity: titleOpacity,
          transform: `translateY(${titleTranslateY}px)`,
          fontSize: 64,
          fontWeight: 800,
          fontFamily: "sans-serif",
          color: theme.textColor,
          letterSpacing: "0.06em",
          textTransform: "uppercase",
          textAlign: "center",
          textShadow: `0 0 40px ${theme.primaryColor}88`,
        }}
      >
        {showName}
      </div>

      {/* Waveform bars */}
      <div
        style={{
          opacity: waveOpacity,
          height: 60,
          display: "flex",
          alignItems: "center",
        }}
      >
        <WaveformBars frame={frame} color={theme.accentColor} />
      </div>
    </AbsoluteFill>
  );
};

// ─── Phase 2: Episode Info (frames 60–150) ────────────────────────────────────

const EpisodeInfo: React.FC<{
  episodeNumber: number;
  episodeTitle: string;
  hostName: string;
  guestName: string;
  theme: PodcastIntroProps["theme"];
}> = ({ episodeNumber, episodeTitle, hostName, guestName, theme }) => {
  const frame = useCurrentFrame(); // relative to Sequence start
  const { fps } = useVideoConfig();

  const epNumOpacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateRight: "clamp",
  });
  const epNumY = interpolate(frame, [0, 20], [40, 0], {
    extrapolateRight: "clamp",
  });

  const titleOpacity = interpolate(frame, [15, 35], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const titleX = interpolate(frame, [15, 35], [-80, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const hostOpacity = interpolate(frame, [30, 50], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const guestOpacity = interpolate(frame, [40, 60], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const dividerScale = spring({
    frame: frame - 10,
    fps,
    config: { damping: 14, stiffness: 100 },
    durationInFrames: 30,
  });

  const waveOpacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
        gap: 24,
        paddingLeft: 120,
        paddingRight: 120,
      }}
    >
      {/* Episode label */}
      <div
        style={{
          opacity: epNumOpacity,
          transform: `translateY(${epNumY}px)`,
          fontSize: 28,
          fontFamily: "sans-serif",
          fontWeight: 600,
          letterSpacing: "0.2em",
          textTransform: "uppercase",
          color: theme.accentColor,
        }}
      >
        Episode {episodeNumber}
      </div>

      {/* Divider */}
      <div
        style={{
          width: `${dividerScale * 400}px`,
          height: 2,
          backgroundColor: theme.primaryColor,
          borderRadius: 1,
          opacity: dividerScale,
        }}
      />

      {/* Episode title */}
      <div
        style={{
          opacity: titleOpacity,
          transform: `translateX(${titleX}px)`,
          fontSize: 48,
          fontWeight: 700,
          fontFamily: "sans-serif",
          color: theme.textColor,
          textAlign: "center",
          lineHeight: 1.25,
          maxWidth: 1200,
        }}
      >
        {episodeTitle}
      </div>

      {/* Host / Guest */}
      <div
        style={{
          display: "flex",
          gap: 80,
          marginTop: 16,
        }}
      >
        <div
          style={{
            opacity: hostOpacity,
            textAlign: "center",
          }}
        >
          <div
            style={{
              fontSize: 18,
              fontFamily: "sans-serif",
              color: theme.primaryColor,
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              marginBottom: 6,
            }}
          >
            Host
          </div>
          <div
            style={{
              fontSize: 32,
              fontFamily: "sans-serif",
              fontWeight: 600,
              color: theme.textColor,
            }}
          >
            {hostName}
          </div>
        </div>

        <div
          style={{
            opacity: guestOpacity,
            textAlign: "center",
          }}
        >
          <div
            style={{
              fontSize: 18,
              fontFamily: "sans-serif",
              color: theme.accentColor,
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              marginBottom: 6,
            }}
          >
            Guest
          </div>
          <div
            style={{
              fontSize: 32,
              fontFamily: "sans-serif",
              fontWeight: 600,
              color: theme.textColor,
            }}
          >
            {guestName}
          </div>
        </div>
      </div>

      {/* Waveform at bottom */}
      <div
        style={{
          opacity: waveOpacity,
          height: 50,
          display: "flex",
          alignItems: "center",
          marginTop: 8,
        }}
      >
        <WaveformBars frame={frame} color={`${theme.primaryColor}99`} />
      </div>
    </AbsoluteFill>
  );
};

// ─── Phase 3: Outro (frames 150–210) ─────────────────────────────────────────

const Outro: React.FC<{
  showName: string;
  theme: PodcastIntroProps["theme"];
}> = ({ showName, theme }) => {
  const frame = useCurrentFrame();

  const ctaOpacity = interpolate(frame, [10, 30], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const ctaScale = interpolate(frame, [10, 30], [0.85, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const showNameOpacity = interpolate(frame, [20, 40], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const waveOpacity = interpolate(frame, [0, 15, 50, 60], [0, 0.6, 0.6, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
        gap: 28,
      }}
    >
      {/* CTA badge */}
      <div
        style={{
          opacity: ctaOpacity,
          transform: `scale(${ctaScale})`,
          backgroundColor: theme.primaryColor,
          paddingLeft: 56,
          paddingRight: 56,
          paddingTop: 24,
          paddingBottom: 24,
          borderRadius: 60,
          fontSize: 40,
          fontWeight: 800,
          fontFamily: "sans-serif",
          color: "#ffffff",
          letterSpacing: "0.1em",
          textTransform: "uppercase",
          boxShadow: `0 0 60px ${theme.primaryColor}66`,
        }}
      >
        Subscribe Now
      </div>

      {/* Show name reminder */}
      <div
        style={{
          opacity: showNameOpacity,
          fontSize: 26,
          fontFamily: "sans-serif",
          color: `${theme.textColor}aa`,
          letterSpacing: "0.12em",
          textTransform: "uppercase",
        }}
      >
        {showName}
      </div>

      {/* Fading waveform */}
      <div
        style={{
          opacity: waveOpacity,
          height: 50,
          display: "flex",
          alignItems: "center",
          marginTop: 4,
        }}
      >
        <WaveformBars
          frame={frame + 150}
          color={theme.accentColor}
          opacity={1}
        />
      </div>
    </AbsoluteFill>
  );
};

// ─── Background decoration ────────────────────────────────────────────────────

const BackgroundGlow: React.FC<{
  frame: number;
  primaryColor: string;
  accentColor: string;
}> = ({ frame, primaryColor, accentColor }) => {
  const pulse = Math.sin(frame * 0.06) * 0.15 + 0.85;
  const pulse2 = Math.sin(frame * 0.04 + 1.5) * 0.1 + 0.9;

  return (
    <>
      {/* Primary glow top-left */}
      <div
        style={{
          position: "absolute",
          top: -200,
          left: -200,
          width: 700,
          height: 700,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${primaryColor}22 0%, transparent 70%)`,
          opacity: pulse,
        }}
      />
      {/* Accent glow bottom-right */}
      <div
        style={{
          position: "absolute",
          bottom: -200,
          right: -200,
          width: 600,
          height: 600,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${accentColor}18 0%, transparent 70%)`,
          opacity: pulse2,
        }}
      />
    </>
  );
};

// ─── Main Component ───────────────────────────────────────────────────────────

export const PodcastIntro: React.FC<PodcastIntroProps> = ({
  showName,
  episodeNumber,
  episodeTitle,
  hostName,
  guestName,
  audioUrl,
  theme,
}) => {
  const frame = useCurrentFrame();

  // Volume: fade in over first second, hold, fade out over last second
  const volume = interpolate(
    frame,
    [0, 30, 180, 210],
    [0, 0.6, 0.6, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  return (
    <AbsoluteFill style={{ backgroundColor: theme.backgroundColor }}>
      {/* Background ambient glows */}
      <BackgroundGlow
        frame={frame}
        primaryColor={theme.primaryColor}
        accentColor={theme.accentColor}
      />

      {/* Audio track — volume fades in and out */}
      <Audio src={audioUrl} volume={volume} />

      {/* Phase 1: Logo & show name (frames 0–60) */}
      <Sequence from={0} durationInFrames={60}>
        <ShowIntro showName={showName} theme={theme} />
      </Sequence>

      {/* Phase 2: Episode details (frames 60–150) */}
      <Sequence from={60} durationInFrames={90}>
        <EpisodeInfo
          episodeNumber={episodeNumber}
          episodeTitle={episodeTitle}
          hostName={hostName}
          guestName={guestName}
          theme={theme}
        />
      </Sequence>

      {/* Phase 3: Outro + CTA (frames 150–210) */}
      <Sequence from={150} durationInFrames={60}>
        <Outro showName={showName} theme={theme} />
      </Sequence>
    </AbsoluteFill>
  );
};
