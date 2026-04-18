import React from "react";
import {
  AbsoluteFill,
  Sequence,
  Series,
  interpolate,
  interpolateColors,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { LlmComparisonProps } from "./schema";
import { PROVIDERS, USE_CASES, ProviderData, UseCaseData } from "./data";

// ─── Design tokens ───────────────────────────────────────────────────────────
const BG = "#FAFAFA";
const BG_DARK = "#0F1628";
const TEXT = "#1A1A2E";
const MUTED = "#6B7280";
const CARD_BG = "#FFFFFF";
const STRENGTH_BG = "#ECFDF5";
const STRENGTH_TEXT = "#059669";
const AWARE_BG = "#FFFBEB";
const AWARE_TEXT = "#D97706";
const FONT = "'Inter', 'Segoe UI', Arial, sans-serif";

// ─── Shared helpers ───────────────────────────────────────────────────────────

const sp = (frame: number, fps: number, delay = 0, damping = 14) =>
  spring({ frame: frame - delay, fps, config: { damping, stiffness: 120, mass: 1 } });

const clamp = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };

function fadeUp(progress: number, dy = 40) {
  return {
    opacity: progress,
    transform: `translateY(${interpolate(progress, [0, 1], [dy, 0])}px)`,
  };
}

// ─── Reusable atoms ───────────────────────────────────────────────────────────

const AccentBar: React.FC<{ color: string }> = ({ color }) => (
  <div
    style={{
      position: "absolute",
      top: 0,
      left: 0,
      right: 0,
      height: 8,
      backgroundColor: color,
    }}
  />
);

const CalloutItem: React.FC<{
  text: string;
  type: "strength" | "awareness";
  delay: number;
}> = ({ text, type, delay }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = sp(frame, fps, delay, 16);
  const isStrength = type === "strength";
  return (
    <div
      style={{
        display: "flex",
        alignItems: "flex-start",
        gap: 14,
        backgroundColor: isStrength ? STRENGTH_BG : AWARE_BG,
        borderRadius: 10,
        padding: "14px 20px",
        ...fadeUp(p, 24),
      }}
    >
      <span
        style={{
          fontSize: 22,
          lineHeight: 1,
          marginTop: 2,
          color: isStrength ? STRENGTH_TEXT : AWARE_TEXT,
        }}
      >
        {isStrength ? "✓" : "ℹ"}
      </span>
      <span
        style={{
          fontSize: 22,
          color: isStrength ? STRENGTH_TEXT : AWARE_TEXT,
          fontWeight: 500,
          lineHeight: 1.4,
        }}
      >
        {text}
      </span>
    </div>
  );
};

const TierCard: React.FC<{
  name: string;
  description: string;
  accentColor: string;
  delay: number;
}> = ({ name, description, accentColor, delay }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = sp(frame, fps, delay, 14);
  return (
    <div
      style={{
        flex: 1,
        backgroundColor: CARD_BG,
        borderRadius: 16,
        padding: "28px 30px",
        borderTop: `4px solid ${accentColor}`,
        boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
        ...fadeUp(p, 32),
      }}
    >
      <div
        style={{
          fontSize: 26,
          fontWeight: 700,
          color: TEXT,
          marginBottom: 10,
        }}
      >
        {name}
      </div>
      <div style={{ fontSize: 21, color: MUTED, lineHeight: 1.45 }}>{description}</div>
    </div>
  );
};

// ─── Scene 1: Hook ────────────────────────────────────────────────────────────

const TICKER_NAMES = [
  "Claude", "Gemini", "GPT-4o", "Kimi", "Qwen",
  "Minimax", "Nemotron", "Claude", "Gemini", "GPT-4o",
];

const SceneHook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const bg = interpolateColors(frame, [200, 310], [BG_DARK, BG]);

  // Ticker scrolls frames 0-180
  const tickerX = interpolate(frame, [0, 180], [0, -1800], clamp);

  // "Which one wins?" fades in at 90, fades out at 260
  const questionIn = interpolate(frame, [90, 130], [0, 1], clamp);
  const questionOut = interpolate(frame, [250, 300], [1, 0], clamp);
  const questionOpacity = Math.min(questionIn, questionOut);

  // "Which one is right for YOU?" fades in at 310
  const taglineP = sp(frame, fps, 310, 14);

  const isLight = frame > 250;
  const tickerColor = interpolateColors(frame, [200, 290], ["#8A9BBF", MUTED]);

  return (
    <AbsoluteFill
      style={{ backgroundColor: bg, fontFamily: FONT, overflow: "hidden" }}
    >
      {/* Scrolling name ticker */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: 0,
          right: 0,
          transform: "translateY(-50%)",
          display: "flex",
          whiteSpace: "nowrap",
          opacity: interpolate(frame, [0, 20, 160, 230], [0, 1, 1, 0], clamp),
        }}
      >
        <div
          style={{
            display: "flex",
            gap: 60,
            transform: `translateX(${tickerX}px)`,
            paddingLeft: 80,
          }}
        >
          {TICKER_NAMES.map((name, i) => (
            <span
              key={i}
              style={{
                fontSize: 80,
                fontWeight: 700,
                color: i % 2 === 0 ? tickerColor : interpolateColors(frame, [200, 290], ["#4A9EFF44", `${MUTED}44`]),
              }}
            >
              {name}
              {i < TICKER_NAMES.length - 1 && (
                <span style={{ color: `${MUTED}66`, marginLeft: 60 }}>·</span>
              )}
            </span>
          ))}
        </div>
      </div>

      {/* First question */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          opacity: questionOpacity,
        }}
      >
        <span
          style={{
            fontSize: 100,
            fontWeight: 900,
            color: interpolateColors(frame, [90, 200], ["#FFFFFF", TEXT]),
            letterSpacing: "-0.02em",
          }}
        >
          Which one wins?
        </span>
      </div>

      {/* Final tagline */}
      {frame > 300 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 24,
            ...fadeUp(taglineP, 50),
          }}
        >
          <div style={{ fontSize: 56, fontWeight: 900, color: TEXT, letterSpacing: "-0.02em" }}>
            Which AI is right for{" "}
            <span style={{ color: "#4285F4" }}>YOU?</span>
          </div>
          <div style={{ fontSize: 30, color: MUTED, fontWeight: 400 }}>
            An honest guide — no hype, no version numbers, no bias.
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};

// ─── Scene 2: Framework ───────────────────────────────────────────────────────

const STICKY_NOTES = [
  { color: "#FFD166", question: "What do I need it to DO?", icon: "✏️" },
  { color: "#74C0FC", question: "Do I need speed or depth?", icon: "⏱" },
  { color: "#51CF66", question: "What is my budget?", icon: "💳" },
];

const TIERS = [
  { label: "Fast & Affordable", desc: "Quick answers, high-volume tasks", color: "#FFD166" },
  { label: "Capable & Balanced", desc: "Most everyday tasks, best value", color: "#4A9EFF" },
  { label: "Most Powerful", desc: "Complex, nuanced, hard problems", color: "#845EF7" },
];

const SceneFramework: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleP = sp(frame, fps, 0, 14);
  const ladderP = sp(frame, fps, 180, 14);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: BG,
        fontFamily: FONT,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "0 100px",
        gap: 60,
      }}
    >
      {/* Headline */}
      <div style={{ textAlign: "center", ...fadeUp(titleP, 40) }}>
        <div style={{ fontSize: 52, fontWeight: 900, color: TEXT, letterSpacing: "-0.02em" }}>
          3 questions before picking any AI model
        </div>
      </div>

      {/* Sticky notes row */}
      <div style={{ display: "flex", gap: 40, width: "100%" }}>
        {STICKY_NOTES.map((note, i) => {
          const p = sp(frame, fps, i * 25 + 20, 14);
          return (
            <div
              key={i}
              style={{
                flex: 1,
                backgroundColor: note.color,
                borderRadius: 12,
                padding: "32px 36px",
                boxShadow: "0 6px 24px rgba(0,0,0,0.12)",
                transform: `rotate(${[-1.5, 0.8, -0.5][i]}deg) translateY(${interpolate(p, [0, 1], [60, 0])}px)`,
                opacity: p,
              }}
            >
              <div style={{ fontSize: 44, marginBottom: 16 }}>{note.icon}</div>
              <div style={{ fontSize: 26, fontWeight: 700, color: "#1A1A2E", lineHeight: 1.35 }}>
                {note.question}
              </div>
            </div>
          );
        })}
      </div>

      {/* Three-tier ladder */}
      <div style={{ width: "100%", ...fadeUp(ladderP, 30) }}>
        <div
          style={{
            fontSize: 22,
            fontWeight: 600,
            color: MUTED,
            textTransform: "uppercase",
            letterSpacing: "0.1em",
            marginBottom: 16,
            textAlign: "center",
          }}
        >
          Every provider has three tiers — your task determines which one you need
        </div>
        <div style={{ display: "flex", gap: 0, borderRadius: 14, overflow: "hidden", boxShadow: "0 4px 20px rgba(0,0,0,0.10)" }}>
          {TIERS.map((tier, i) => (
            <div
              key={i}
              style={{
                flex: 1,
                backgroundColor: CARD_BG,
                padding: "24px 28px",
                borderLeft: i > 0 ? "1px solid #E5E7EB" : "none",
                borderBottom: `4px solid ${tier.color}`,
              }}
            >
              <div style={{ fontSize: 22, fontWeight: 700, color: TEXT, marginBottom: 8 }}>
                {tier.label}
              </div>
              <div style={{ fontSize: 19, color: MUTED }}>{tier.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ─── Scene 3–8: Provider ─────────────────────────────────────────────────────

const SceneProvider: React.FC<{ provider: ProviderData }> = ({ provider }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleP = sp(frame, fps, 0, 14);
  const subtitleP = sp(frame, fps, 12, 16);

  return (
    <AbsoluteFill style={{ backgroundColor: BG, fontFamily: FONT }}>
      <AccentBar color={provider.accentColor} />

      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          padding: "60px 100px 60px",
          gap: 36,
        }}
      >
        {/* Header */}
        <div style={{ paddingTop: 16 }}>
          <div
            style={{
              fontSize: 22,
              fontWeight: 600,
              color: provider.accentColor === "#1a1a1a" ? "#555" : provider.accentColor,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              marginBottom: 8,
              ...fadeUp(subtitleP, 20),
            }}
          >
            {provider.company} · {provider.tagline}
          </div>
          <div
            style={{
              fontSize: 90,
              fontWeight: 900,
              color: TEXT,
              letterSpacing: "-0.03em",
              lineHeight: 1,
              ...fadeUp(titleP, 50),
            }}
          >
            {provider.name}
          </div>
        </div>

        {/* Tier cards */}
        <div style={{ display: "flex", gap: 24 }}>
          {provider.tiers.map((tier, i) => (
            <TierCard
              key={i}
              name={tier.name}
              description={tier.description}
              accentColor={provider.accentColor}
              delay={30 + i * 18}
            />
          ))}
        </div>

        {/* Callout columns */}
        <div style={{ display: "flex", gap: 40, flex: 1 }}>
          {/* Strengths */}
          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 14 }}>
            <div
              style={{
                fontSize: 19,
                fontWeight: 700,
                color: STRENGTH_TEXT,
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                opacity: sp(frame, fps, 80, 16),
              }}
            >
              What it's consistently great at
            </div>
            {provider.strengths.map((s, i) => (
              <CalloutItem key={i} text={s} type="strength" delay={90 + i * 20} />
            ))}
          </div>

          {/* Awareness */}
          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 14 }}>
            <div
              style={{
                fontSize: 19,
                fontWeight: 700,
                color: AWARE_TEXT,
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                opacity: sp(frame, fps, 140, 16),
              }}
            >
              Worth knowing
            </div>
            {provider.awareness.map((a, i) => (
              <CalloutItem key={i} text={a} type="awareness" delay={150 + i * 20} />
            ))}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ─── Scene 9: Nvidia ─────────────────────────────────────────────────────────

const SceneNvidia: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleP = sp(frame, fps, 0, 14);
  const path1P = sp(frame, fps, 60, 14);
  const path2P = sp(frame, fps, 100, 14);
  const calloutP = sp(frame, fps, 160, 14);

  const NVIDIA_GREEN = "#76B900";

  return (
    <AbsoluteFill style={{ backgroundColor: "#0F1628", fontFamily: FONT }}>
      <AccentBar color={NVIDIA_GREEN} />

      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          padding: "60px 100px",
          gap: 40,
        }}
      >
        {/* Header */}
        <div style={{ paddingTop: 16 }}>
          <div style={{ fontSize: 22, fontWeight: 600, color: NVIDIA_GREEN, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 8, ...fadeUp(sp(frame, fps, 10, 16), 20) }}>
            Nvidia · The Engine Under the Hood
          </div>
          <div style={{ fontSize: 90, fontWeight: 900, color: "#FFFFFF", letterSpacing: "-0.03em", lineHeight: 1, ...fadeUp(titleP, 50) }}>
            Nemotron
          </div>
          <div style={{ fontSize: 28, color: "#8A9BBF", marginTop: 12, ...fadeUp(sp(frame, fps, 20, 16), 20) }}>
            Private AI — runs on your own hardware, data never leaves your building
          </div>
        </div>

        {/* Two-path diagram */}
        <div style={{ display: "flex", gap: 40 }}>
          {/* Path A */}
          <div
            style={{
              flex: 1,
              backgroundColor: "#1E2D4A",
              borderRadius: 16,
              padding: "30px 36px",
              border: "1px solid #2A3F60",
              ...fadeUp(path1P, 30),
            }}
          >
            <div style={{ fontSize: 20, fontWeight: 700, color: "#8A9BBF", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 16 }}>
              Path A — Cloud API
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 20 }}>
              {["Your Query", "→", "Remote Cloud", "→", "Answer back"].map((t, i) => (
                <span
                  key={i}
                  style={{
                    fontSize: 22,
                    color: i === 1 || i === 3 ? "#4A9EFF" : "#E8EDF5",
                    fontWeight: i % 2 === 0 ? 600 : 400,
                  }}
                >
                  {t}
                </span>
              ))}
            </div>
            <div style={{ fontSize: 20, color: "#8A9BBF" }}>
              ✓ Easy setup · ✓ No hardware needed
            </div>
            <div style={{ fontSize: 20, color: AWARE_TEXT, marginTop: 8 }}>
              ⚠ Data leaves your network
            </div>
          </div>

          {/* Path B */}
          <div
            style={{
              flex: 1,
              backgroundColor: "#1E2D4A",
              borderRadius: 16,
              padding: "30px 36px",
              border: `2px solid ${NVIDIA_GREEN}`,
              boxShadow: `0 0 32px ${NVIDIA_GREEN}33`,
              ...fadeUp(path2P, 30),
            }}
          >
            <div style={{ fontSize: 20, fontWeight: 700, color: NVIDIA_GREEN, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 16 }}>
              Path B — Nvidia Nemotron (On-Premise)
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 20 }}>
              {["Your Query", "→", "Your Server", "→", "Answer stays private"].map((t, i) => (
                <span
                  key={i}
                  style={{
                    fontSize: 22,
                    color: i === 1 || i === 3 ? NVIDIA_GREEN : "#E8EDF5",
                    fontWeight: i % 2 === 0 ? 600 : 400,
                  }}
                >
                  {t}
                </span>
              ))}
            </div>
            <div style={{ fontSize: 20, color: STRENGTH_TEXT }}>
              ✓ Data never leaves · ✓ Optimized for Nvidia GPUs
            </div>
            <div style={{ fontSize: 20, color: AWARE_TEXT, marginTop: 8 }}>
              ⚠ Requires IT infrastructure and setup
            </div>
          </div>
        </div>

        {/* Bottom note */}
        <div
          style={{
            fontSize: 26,
            color: "#8A9BBF",
            textAlign: "center",
            ...fadeUp(calloutP, 20),
          }}
        >
          Best for: regulated industries, enterprise deployments, and organizations where data sovereignty is non-negotiable.
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ─── Scene 10: Xiaomi ─────────────────────────────────────────────────────────

const SceneXiaomi: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const XIAOMI_ORANGE = "#FF6900";
  const titleP = sp(frame, fps, 0, 14);
  const phoneP = sp(frame, fps, 40, 13);
  const card1P = sp(frame, fps, 60, 14);
  const card2P = sp(frame, fps, 90, 14);
  const noteP = sp(frame, fps, 150, 14);

  return (
    <AbsoluteFill style={{ backgroundColor: BG, fontFamily: FONT }}>
      <AccentBar color={XIAOMI_ORANGE} />

      <div style={{ position: "absolute", inset: 0, display: "flex", padding: "60px 100px", gap: 60 }}>
        {/* Left: text */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: 28, paddingTop: 16 }}>
          <div>
            <div style={{ fontSize: 22, fontWeight: 600, color: XIAOMI_ORANGE, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 8, ...fadeUp(sp(frame, fps, 8, 16), 20) }}>
              Xiaomi · AI in Your Device
            </div>
            <div style={{ fontSize: 84, fontWeight: 900, color: TEXT, letterSpacing: "-0.03em", lineHeight: 1, ...fadeUp(titleP, 50) }}>
              On-Device AI
            </div>
          </div>

          <div style={{ fontSize: 26, color: MUTED, lineHeight: 1.5, ...fadeUp(sp(frame, fps, 30, 16), 25) }}>
            Xiaomi embeds AI directly inside their hardware. It runs on the device — no cloud, no data egress, works offline.
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <CalloutItem text="Data stays on the device — nothing sent to a remote server" type="strength" delay={60} />
            <CalloutItem text="Works offline — no internet connection required" type="strength" delay={80} />
            <CalloutItem text="Device-specific — not available as a general API" type="awareness" delay={100} />
            <CalloutItem text="Suited for personal tasks, not creative or coding work" type="awareness" delay={120} />
          </div>
        </div>

        {/* Right: phone mockup */}
        <div
          style={{
            width: 340,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 20,
            ...fadeUp(phoneP, 40),
          }}
        >
          {/* Phone frame */}
          <div
            style={{
              width: 280,
              height: 520,
              backgroundColor: "#1A1A2E",
              borderRadius: 40,
              border: "6px solid #333",
              overflow: "hidden",
              display: "flex",
              flexDirection: "column",
              boxShadow: "0 20px 60px rgba(0,0,0,0.2)",
              position: "relative",
            }}
          >
            {/* No-wifi icon top right */}
            <div style={{ position: "absolute", top: 18, right: 20, fontSize: 18, color: "#8A9BBF" }}>
              ✈ offline
            </div>

            {/* Chat messages */}
            <div style={{ flex: 1, padding: "50px 20px 20px", display: "flex", flexDirection: "column", gap: 12, justifyContent: "flex-end" }}>
              {[
                { text: "Set a reminder for 6pm", me: true },
                { text: "Done! Reminder set for 6:00 PM. Anything else?", me: false },
                { text: "Summarize my last 3 notifications", me: true },
                { text: "You have a calendar invite, a new message from...", me: false },
              ].map((msg, i) => {
                const msgP = sp(frame, fps, 80 + i * 25, 14);
                return (
                  <div
                    key={i}
                    style={{
                      alignSelf: msg.me ? "flex-end" : "flex-start",
                      backgroundColor: msg.me ? XIAOMI_ORANGE : "#2A3F60",
                      color: "#FFFFFF",
                      borderRadius: msg.me ? "16px 16px 4px 16px" : "16px 16px 16px 4px",
                      padding: "10px 14px",
                      fontSize: 13,
                      maxWidth: "80%",
                      opacity: msgP,
                    }}
                  >
                    {msg.text}
                  </div>
                );
              })}
            </div>
          </div>

          <div style={{ fontSize: 20, color: MUTED, textAlign: "center", opacity: noteP }}>
            Runs on device.<br />Stays on device.
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ─── Scenes 11–14: Use Case ───────────────────────────────────────────────────

const SceneUseCase: React.FC<{ useCase: UseCaseData }> = ({ useCase }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleP = sp(frame, fps, 0, 14);
  const tipsP = sp(frame, fps, useCase.rows.length * 22 + 80, 14);

  return (
    <AbsoluteFill style={{ backgroundColor: BG, fontFamily: FONT }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          padding: "60px 100px",
          gap: 32,
        }}
      >
        {/* Header */}
        <div style={fadeUp(titleP, 40)}>
          <div style={{ fontSize: 56, fontWeight: 900, color: TEXT, letterSpacing: "-0.02em" }}>
            {useCase.title}
          </div>
          <div style={{ fontSize: 28, color: MUTED, marginTop: 8 }}>{useCase.subtitle}</div>
        </div>

        {/* Table */}
        <div
          style={{
            backgroundColor: CARD_BG,
            borderRadius: 16,
            overflow: "hidden",
            boxShadow: "0 4px 20px rgba(0,0,0,0.07)",
            flex: 1,
          }}
        >
          {/* Header row */}
          <div
            style={{
              display: "flex",
              backgroundColor: "#F3F4F6",
              padding: "16px 28px",
              borderBottom: "2px solid #E5E7EB",
            }}
          >
            {["Model / Tier", "Provider", "Consistent Strength"].map((h, i) => (
              <div
                key={i}
                style={{
                  flex: i === 2 ? 2 : 1,
                  fontSize: 18,
                  fontWeight: 700,
                  color: MUTED,
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                }}
              >
                {h}
              </div>
            ))}
          </div>

          {/* Data rows */}
          {useCase.rows.map((row, i) => {
            const rowP = sp(frame, fps, 30 + i * 22, 14);
            return (
              <div
                key={i}
                style={{
                  display: "flex",
                  padding: "18px 28px",
                  borderBottom: i < useCase.rows.length - 1 ? "1px solid #F3F4F6" : "none",
                  ...fadeUp(rowP, 28),
                }}
              >
                <div style={{ flex: 1, fontSize: 22, fontWeight: 700, color: TEXT }}>{row.provider}</div>
                <div style={{ flex: 1, fontSize: 22, color: MUTED }}>{row.tier}</div>
                <div style={{ flex: 2, fontSize: 22, color: TEXT }}>{row.strength}</div>
              </div>
            );
          })}
        </div>

        {/* Tips */}
        <div style={{ ...fadeUp(tipsP, 24) }}>
          <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
            {useCase.tips.map((tip, i) => (
              <div
                key={i}
                style={{
                  backgroundColor: "#EFF6FF",
                  borderRadius: 10,
                  padding: "12px 20px",
                  fontSize: 20,
                  color: "#1D4ED8",
                  fontWeight: 500,
                }}
              >
                💡 {tip}
              </div>
            ))}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ─── Scene 15: Budget ─────────────────────────────────────────────────────────

const FREE_TIERS = [
  { provider: "OpenAI", model: "GPT-4o mini", limit: "Daily usage cap; no API on free plan" },
  { provider: "Anthropic", model: "Claude Haiku (limited Sonnet)", limit: "Usage resets daily" },
  { provider: "Google", model: "Gemini Flash (limited Pro)", limit: "Rate limits; some features paid" },
  { provider: "Qwen", model: "Qwen via Tongyi platform", limit: "Regional availability varies" },
  { provider: "Kimi", model: "Kimi Chat", limit: "Rate limits; registration required" },
  { provider: "Minimax", model: "Trial credits on sign-up", limit: "Credits expire; paid plan after" },
];

const SceneBudget: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleP = sp(frame, fps, 0, 14);
  const noteP = sp(frame, fps, FREE_TIERS.length * 18 + 90, 14);

  return (
    <AbsoluteFill style={{ backgroundColor: BG, fontFamily: FONT }}>
      <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", padding: "60px 100px", gap: 32 }}>
        <div style={fadeUp(titleP, 40)}>
          <div style={{ fontSize: 56, fontWeight: 900, color: TEXT, letterSpacing: "-0.02em" }}>
            Free & Budget-Friendly Choices
          </div>
          <div style={{ fontSize: 28, color: MUTED, marginTop: 8 }}>
            Every major provider has a free tier — here's what you actually get
          </div>
        </div>

        {/* Table */}
        <div
          style={{
            backgroundColor: CARD_BG,
            borderRadius: 16,
            overflow: "hidden",
            boxShadow: "0 4px 20px rgba(0,0,0,0.07)",
            flex: 1,
          }}
        >
          <div style={{ display: "flex", backgroundColor: "#F3F4F6", padding: "16px 28px", borderBottom: "2px solid #E5E7EB" }}>
            {["Provider", "Free Model / Tier", "Typical Limit"].map((h, i) => (
              <div key={i} style={{ flex: 1, fontSize: 18, fontWeight: 700, color: MUTED, letterSpacing: "0.06em", textTransform: "uppercase" }}>
                {h}
              </div>
            ))}
          </div>

          {FREE_TIERS.map((row, i) => {
            const rowP = sp(frame, fps, 30 + i * 18, 14);
            return (
              <div
                key={i}
                style={{
                  display: "flex",
                  padding: "16px 28px",
                  borderBottom: i < FREE_TIERS.length - 1 ? "1px solid #F3F4F6" : "none",
                  ...fadeUp(rowP, 24),
                }}
              >
                <div style={{ flex: 1, fontSize: 22, fontWeight: 700, color: TEXT }}>{row.provider}</div>
                <div style={{ flex: 1, fontSize: 22, color: TEXT }}>{row.model}</div>
                <div style={{ flex: 1, fontSize: 20, color: MUTED }}>{row.limit}</div>
              </div>
            );
          })}
        </div>

        {/* Bottom note */}
        <div style={{ display: "flex", gap: 24, ...fadeUp(noteP, 20) }}>
          <div style={{ flex: 1, backgroundColor: STRENGTH_BG, borderRadius: 12, padding: "18px 24px", fontSize: 22, color: STRENGTH_TEXT, fontWeight: 500 }}>
            ✓ Free tiers are genuinely capable for personal tasks, learning, and prototyping
          </div>
          <div style={{ flex: 1, backgroundColor: AWARE_BG, borderRadius: 12, padding: "18px 24px", fontSize: 22, color: AWARE_TEXT, fontWeight: 500 }}>
            ⚠ Building a product for others requires a paid API plan — check pricing before scaling
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ─── Scene 16: Decision Map ───────────────────────────────────────────────────

interface DecisionNode {
  question: string;
  yes: string;
  no?: string;
  yesResult?: string;
}

const DECISION_NODES: DecisionNode[] = [
  { question: "Need complex multi-step reasoning or hard math?", yes: "o-series (OpenAI) or QwQ (Qwen)", no: "continue ↓" },
  { question: "Is response time < 1 second essential?", yes: "Flash / Haiku / GPT-4o mini", no: "continue ↓" },
  { question: "Do inputs include images, audio, or video?", yes: "GPT-4o or Gemini Pro", no: "continue ↓" },
  { question: "Documents over 200 pages?", yes: "Gemini Pro or Kimi", no: "continue ↓" },
  { question: "Writing for Chinese / Japanese / Korean / Arabic?", yes: "Qwen (or Kimi for Chinese)", no: "continue ↓" },
  { question: "Data must stay on your own servers?", yes: "Nvidia Nemotron or open-weights Qwen", yesResult: "Claude Sonnet or GPT-4o" },
];

const SceneDecisionMap: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleP = sp(frame, fps, 0, 14);

  return (
    <AbsoluteFill style={{ backgroundColor: BG, fontFamily: FONT }}>
      <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", padding: "50px 100px", gap: 24 }}>
        <div style={fadeUp(titleP, 40)}>
          <div style={{ fontSize: 52, fontWeight: 900, color: TEXT, letterSpacing: "-0.02em" }}>
            The Decision Map
          </div>
          <div style={{ fontSize: 26, color: MUTED, marginTop: 8 }}>
            Follow the question that matches your task — each branch is a starting point, not a final verdict
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 14, flex: 1 }}>
          {DECISION_NODES.map((node, i) => {
            const p = sp(frame, fps, 30 + i * 28, 14);
            const isLast = i === DECISION_NODES.length - 1;
            return (
              <div
                key={i}
                style={{
                  display: "flex",
                  alignItems: "stretch",
                  gap: 16,
                  ...fadeUp(p, 28),
                }}
              >
                {/* Question */}
                <div
                  style={{
                    flex: 2,
                    backgroundColor: CARD_BG,
                    borderRadius: 12,
                    padding: "14px 22px",
                    fontSize: 21,
                    fontWeight: 600,
                    color: TEXT,
                    display: "flex",
                    alignItems: "center",
                    boxShadow: "0 2px 10px rgba(0,0,0,0.06)",
                  }}
                >
                  {node.question}
                </div>

                {/* YES branch */}
                <div
                  style={{
                    flex: 2,
                    backgroundColor: STRENGTH_BG,
                    borderRadius: 12,
                    padding: "14px 22px",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                  }}
                >
                  <span style={{ fontSize: 16, fontWeight: 700, color: STRENGTH_TEXT, marginBottom: 4 }}>
                    YES →
                  </span>
                  <span style={{ fontSize: 20, color: STRENGTH_TEXT, fontWeight: 600 }}>
                    {node.yes}
                  </span>
                </div>

                {/* NO / else branch */}
                {isLast ? (
                  <div
                    style={{
                      flex: 1,
                      backgroundColor: "#EFF6FF",
                      borderRadius: 12,
                      padding: "14px 22px",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "center",
                    }}
                  >
                    <span style={{ fontSize: 16, fontWeight: 700, color: "#1D4ED8", marginBottom: 4 }}>
                      NO →
                    </span>
                    <span style={{ fontSize: 20, color: "#1D4ED8", fontWeight: 600 }}>
                      {node.yesResult}
                    </span>
                  </div>
                ) : (
                  <div
                    style={{
                      flex: 1,
                      backgroundColor: "#F3F4F6",
                      borderRadius: 12,
                      padding: "14px 22px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <span style={{ fontSize: 20, color: MUTED, fontWeight: 500 }}>{node.no}</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div
          style={{
            textAlign: "center",
            fontSize: 22,
            color: MUTED,
            ...fadeUp(sp(frame, fps, DECISION_NODES.length * 28 + 60, 14), 20),
          }}
        >
          Try the free tier first · Switch freely · Let results guide you
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ─── Scene 17: Conclusion ─────────────────────────────────────────────────────

const CONCLUSION_PROVIDERS = [
  { name: "Claude Sonnet", note: "Precise writing & coding", color: "#D4A574" },
  { name: "GPT-4o", note: "Versatile all-rounder", color: "#1a1a1a" },
  { name: "Gemini Pro", note: "Long documents", color: "#4285F4" },
  { name: "Qwen", note: "Multilingual content", color: "#003087" },
  { name: "Kimi", note: "Research & documents", color: "#00B4D8" },
  { name: "Minimax", note: "Long-form & video", color: "#6C3483" },
];

const SceneConclusion: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleP = sp(frame, fps, 0, 14);
  const finalP = sp(frame, fps, 200, 14);

  return (
    <AbsoluteFill style={{ backgroundColor: BG, fontFamily: FONT }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "60px 100px",
          gap: 48,
        }}
      >
        {/* Provider pills */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: 20, justifyContent: "center" }}>
          {CONCLUSION_PROVIDERS.map((p, i) => {
            const pProgress = sp(frame, fps, i * 18, 13);
            return (
              <div
                key={i}
                style={{
                  backgroundColor: CARD_BG,
                  borderRadius: 60,
                  padding: "14px 32px",
                  boxShadow: "0 4px 16px rgba(0,0,0,0.08)",
                  borderLeft: `5px solid ${p.color}`,
                  display: "flex",
                  flexDirection: "column",
                  ...fadeUp(pProgress, 40),
                }}
              >
                <span style={{ fontSize: 24, fontWeight: 700, color: TEXT }}>{p.name}</span>
                <span style={{ fontSize: 18, color: MUTED }}>{p.note}</span>
              </div>
            );
          })}
        </div>

        {/* Central message */}
        <div
          style={{
            textAlign: "center",
            ...fadeUp(titleP, 50),
          }}
        >
          <div style={{ fontSize: 72, fontWeight: 900, color: TEXT, letterSpacing: "-0.03em", lineHeight: 1.1 }}>
            The right model for the right job.
          </div>
        </div>

        {/* Three lines */}
        <div
          style={{
            display: "flex",
            gap: 24,
            ...fadeUp(finalP, 30),
          }}
        >
          {[
            { icon: "🎯", text: "Pick the right tool for the task" },
            { icon: "🆓", text: "Start free. Experiment." },
            { icon: "📊", text: "Let results decide." },
          ].map((item, i) => (
            <div
              key={i}
              style={{
                backgroundColor: CARD_BG,
                borderRadius: 14,
                padding: "20px 32px",
                boxShadow: "0 4px 16px rgba(0,0,0,0.07)",
                display: "flex",
                alignItems: "center",
                gap: 14,
              }}
            >
              <span style={{ fontSize: 32 }}>{item.icon}</span>
              <span style={{ fontSize: 24, fontWeight: 600, color: TEXT }}>{item.text}</span>
            </div>
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ─── Scene label overlay (optional lower-third) ────────────────────────────────

const SceneLabel: React.FC<{ label: string; accentColor?: string }> = ({
  label,
  accentColor = "#4A9EFF",
}) => {
  const frame = useCurrentFrame();
  const inP = interpolate(frame, [0, 15], [0, 1], clamp);
  const outP = interpolate(frame, [45, 60], [1, 0], clamp);
  const opacity = Math.min(inP, outP);

  return (
    <div
      style={{
        position: "absolute",
        bottom: 48,
        left: 100,
        backgroundColor: accentColor,
        color: "#FFFFFF",
        borderRadius: 8,
        padding: "8px 24px",
        fontSize: 20,
        fontWeight: 700,
        letterSpacing: "0.06em",
        textTransform: "uppercase",
        opacity,
      }}
    >
      {label}
    </div>
  );
};

// ─── Progress bar ─────────────────────────────────────────────────────────────

const ProgressBar: React.FC<{ totalFrames: number }> = ({ totalFrames }) => {
  const frame = useCurrentFrame();
  const progress = interpolate(frame, [0, totalFrames], [0, 100], clamp);

  return (
    <div
      style={{
        position: "absolute",
        bottom: 0,
        left: 0,
        right: 0,
        height: 4,
        backgroundColor: "rgba(0,0,0,0.08)",
        zIndex: 100,
      }}
    >
      <div
        style={{
          height: "100%",
          width: `${progress}%`,
          background: "linear-gradient(to right, #4A9EFF, #845EF7)",
          transition: "none",
        }}
      />
    </div>
  );
};

// ─── Main component ───────────────────────────────────────────────────────────

export const LlmComparison: React.FC<LlmComparisonProps> = () => {
  const TOTAL = 10050;

  return (
    <AbsoluteFill style={{ fontFamily: FONT, backgroundColor: BG }}>
      <Series>
        {/* ── Act 1: Meet the Providers ── */}
        <Series.Sequence durationInFrames={360}>
          <SceneHook />
          <SceneLabel label="Introduction" accentColor="#4A9EFF" />
        </Series.Sequence>

        <Series.Sequence durationInFrames={450}>
          <SceneFramework />
          <SceneLabel label="How to Choose" accentColor="#51CF66" />
        </Series.Sequence>

        <Series.Sequence durationInFrames={750}>
          <SceneProvider provider={PROVIDERS[0]} />
          <SceneLabel label="OpenAI" accentColor={PROVIDERS[0].accentColor} />
        </Series.Sequence>

        <Series.Sequence durationInFrames={750}>
          <SceneProvider provider={PROVIDERS[1]} />
          <SceneLabel label="Anthropic Claude" accentColor={PROVIDERS[1].accentColor} />
        </Series.Sequence>

        <Series.Sequence durationInFrames={750}>
          <SceneProvider provider={PROVIDERS[2]} />
          <SceneLabel label="Google Gemini" accentColor={PROVIDERS[2].accentColor} />
        </Series.Sequence>

        <Series.Sequence durationInFrames={600}>
          <SceneProvider provider={PROVIDERS[3]} />
          <SceneLabel label="Qwen — Alibaba" accentColor={PROVIDERS[3].accentColor} />
        </Series.Sequence>

        <Series.Sequence durationInFrames={600}>
          <SceneProvider provider={PROVIDERS[4]} />
          <SceneLabel label="Kimi — Moonshot AI" accentColor={PROVIDERS[4].accentColor} />
        </Series.Sequence>

        <Series.Sequence durationInFrames={600}>
          <SceneProvider provider={PROVIDERS[5]} />
          <SceneLabel label="Minimax" accentColor={PROVIDERS[5].accentColor} />
        </Series.Sequence>

        {/* ── Act 2: When to Use Which ── */}
        <Series.Sequence durationInFrames={540}>
          <SceneNvidia />
          <SceneLabel label="Nvidia Nemotron" accentColor="#76B900" />
        </Series.Sequence>

        <Series.Sequence durationInFrames={450}>
          <SceneXiaomi />
          <SceneLabel label="Xiaomi On-Device AI" accentColor="#FF6900" />
        </Series.Sequence>

        <Series.Sequence durationInFrames={750}>
          <SceneUseCase useCase={USE_CASES[0]} />
          <SceneLabel label="Use Case: Writing" accentColor="#D4A574" />
        </Series.Sequence>

        <Series.Sequence durationInFrames={750}>
          <SceneUseCase useCase={USE_CASES[1]} />
          <SceneLabel label="Use Case: Coding" accentColor="#4A9EFF" />
        </Series.Sequence>

        <Series.Sequence durationInFrames={660}>
          <SceneUseCase useCase={USE_CASES[2]} />
          <SceneLabel label="Use Case: Research" accentColor="#06D6A0" />
        </Series.Sequence>

        <Series.Sequence durationInFrames={540}>
          <SceneUseCase useCase={USE_CASES[3]} />
          <SceneLabel label="Use Case: Multilingual" accentColor="#003087" />
        </Series.Sequence>

        <Series.Sequence durationInFrames={540}>
          <SceneBudget />
          <SceneLabel label="Free & Budget Options" accentColor="#51CF66" />
        </Series.Sequence>

        <Series.Sequence durationInFrames={600}>
          <SceneDecisionMap />
          <SceneLabel label="Decision Map" accentColor="#845EF7" />
        </Series.Sequence>

        <Series.Sequence durationInFrames={360}>
          <SceneConclusion />
          <SceneLabel label="The Verdict" accentColor="#4A9EFF" />
        </Series.Sequence>
      </Series>

      {/* Global progress bar */}
      <Sequence from={0} durationInFrames={TOTAL}>
        <ProgressBar totalFrames={TOTAL} />
      </Sequence>
    </AbsoluteFill>
  );
};
