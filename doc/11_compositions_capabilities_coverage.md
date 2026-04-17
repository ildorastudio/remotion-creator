# Compositions Capabilities Coverage

This document maps every composition to the Remotion capabilities it demonstrates. Use it to identify coverage gaps and plan future compositions for a comprehensive library.

---

## Coverage Summary

| Capability | Status | Covered By |
|---|---|---|
| Parameterized Generation | ✅ Full | All 17 compositions |
| Mathematical Animations (`interpolate`, `spring`) | ✅ Full | All 17 compositions |
| Sequences & Time Manipulation | ✅ Full | 03, 09, 10 |
| Audio (playback + visualization) | ✅ Full | 05, 10 |
| Async Data Fetching | ✅ Full | 11 |
| Web Ecosystem (SVG, CSS effects) | ✅ Full | 06, 08, 12–17 |
| Lottie Animations | ❌ Missing | — |
| 3D / WebGL (`@remotion/three`) | ❌ Missing | — |
| `<OffthreadVideo>` / Video Embedding | ❌ Missing | — |
| `calculateMetadata` (dynamic duration) | ❌ Missing | — |
| `interpolateColors()` | ❌ Missing | — |
| Multiple layered audio tracks | ❌ Missing | — |

---

## Compositions Detail

### 01 — Hello World
**File:** `src/compositions/01-hello-world/HelloWorld.tsx`

| Concept | Detail |
|---|---|
| `useCurrentFrame()` | Reading current playback frame |
| `useVideoConfig()` | Accessing fps, width, height |
| `spring()` | Bouncy title entrance with custom damping |
| `interpolate()` | Subtitle opacity and Y-position fade-in |
| `AbsoluteFill` | Full-frame absolute positioning |
| Responsive layout | Portrait vs landscape detection via `isPortrait` |
| Parameterized generation | Zod schema for title/subtitle text |

---

### 02 — Text Animations
**File:** `src/compositions/02-text-animations/TextAnimations.tsx`

| Concept | Detail |
|---|---|
| `useCurrentFrame()` | Per-character timing |
| Custom animation components | `AnimatedTitle` with configurable delay |
| Typewriter effect | `TypewriterText` reveals characters sequentially |
| Typography control | Font size, weight, color via props |
| Staggered entry | Multiple titles with frame offset delays |
| Parameterized generation | Text content injected via schema |

---

### 03 — Scene Slideshow
**File:** `src/compositions/03-scene-slideshow/SceneSlideshow.tsx`

| Concept | Detail |
|---|---|
| `<Series>` | Sequential scene arrangement |
| `Series.Sequence` | Each scene isolated in its own time window |
| `useCurrentFrame()` | Local frame resets to 0 inside each sequence |
| `useVideoConfig()` | Reading `durationInFrames` inside each scene |
| `interpolate()` | Fade-in (first 5 frames) and fade-out (last 5 frames) |
| Image rendering | Scene images with fallback placeholder |
| Data-driven composition | Scene list drives dynamic `durationInFrames` |

---

### 04 — Social Post
**File:** `src/compositions/04-social-post/SocialPost.tsx`

| Concept | Detail |
|---|---|
| `spring()` | Card entrance with custom damping and stiffness |
| `interpolate()` | Content fade-in with `extrapolateRight: 'clamp'` |
| CSS transforms | `scale()` and `translateY()` combined |
| Avatar rendering | Image with border-radius and shadow |
| Safe-area layout | Responsive padding for social aspect ratios |
| Parameterized generation | Avatar URL, caption, handle via schema |

---

### 05 — Audio Visualizer
**File:** `src/compositions/05-audio-visualizer/AudioVisualizer.tsx`

| Concept | Detail |
|---|---|
| `useAudioData()` | Loading audio waveform data from file |
| `visualizeAudio()` | Extracting per-frame frequency amplitudes |
| `staticFile()` | Referencing public audio asset |
| `<Audio>` | Embedding and playing audio track |
| `useCurrentFrame()` | Syncing bars to playback position |
| Dynamic bar rendering | 12 bars scaled 0–400px by frequency |
| Parameterized generation | Audio file path, bar count, colors via schema |

---

### 06 — Creative Intro
**File:** `src/compositions/06-creative-intro/CreativeIntro.tsx`

| Concept | Detail |
|---|---|
| `spring()` | Title and subtitle entrance animations |
| `interpolate()` | Multi-point keyframes for glow opacity |
| Particle system | 50 particles with deterministic pseudo-random positions |
| SVG with gradients | `linearGradient`, `radialGradient`, transforms |
| Scanline overlay | Animated sweep using CSS |
| Vignette effect | Radial gradient overlay |
| Gradient text | `-webkit-background-clip: text` |
| Parameterized generation | Brand name, tagline, colors via schema |

---

### 07 — AI Report Card
**File:** `src/compositions/07-ai-report-card/AiReportCard.tsx`

| Concept | Detail |
|---|---|
| `spring()` | Per-card staggered entrance (scale + translateY) |
| `interpolate()` | Number count-up from 0 to target value |
| `Math.sin()` | Continuous pulsing glow effect |
| Staggered timing | Increasing frame delay per card index |
| Grid layout | Flex/grid with multiple stat cards |
| Multi-level animation | Title → cards → badge sequenced by frame |
| Parameterized generation | Stats array, model name, badge text via schema |

---

### 08 — Neural Network
**File:** `src/compositions/08-neural-network/NeuralNetwork.tsx`

| Concept | Detail |
|---|---|
| Complex SVG | `<g>` groups, nodes, edges rendered as SVG elements |
| `spring()` | Layer-by-layer node activation with wave offset |
| `interpolate()` | Opacity and stroke-width for connection bloom |
| SVG filter: blur | `feGaussianBlur` for glow on active nodes |
| Wave activation loop | `frame % WAVE_PERIOD` for repeating animation |
| Parametric layout | Node positions computed from layer config |
| Parameterized generation | Layer sizes, colors, labels via schema |

---

### 09 — Release Changelog
**File:** `src/compositions/09-release-changelog/ReleaseChangelog.tsx`

| Concept | Detail |
|---|---|
| Multiple `<Sequence>` | Intro (60 frames) + one sequence per feature (90 frames) |
| `spring()` | Element entry within each sequence |
| `interpolate()` | Progress bar width, accent line growth |
| Frame-local resets | `useCurrentFrame()` gives local time inside each `<Sequence>` |
| Feature type mapping | Color badges per type (Feature/Fix/Improvement/Breaking) |
| Data-driven sequencing | Feature array length determines total `durationInFrames` |
| Parameterized generation | Product name, version, features array via schema |

---

### 10 — Podcast Intro
**File:** `src/compositions/10-podcast-intro/PodcastIntro.tsx`

| Concept | Detail |
|---|---|
| `<Audio>` | Embedded track with `volume` prop |
| Volume interpolation | `interpolate()` for 0→1 fade-in and 1→0 fade-out |
| Multi-phase `<Sequence>` | Phase 1 (0–60), Phase 2 (60–150), Phase 3 (150–210) |
| `spring()` | Logo, divider, badge entrance animations |
| `interpolate()` | Position slide and opacity across all 3 phases |
| Waveform visualization | Custom `WaveformBars` component (Math.sin-driven) |
| SVG icon component | `MicIcon` inline SVG |
| Parameterized generation | Show name, episode info, host/guest names via schema |

---

### 11 — Dev Metrics
**File:** `src/compositions/11-dev-metrics/DevMetrics.tsx`

| Concept | Detail |
|---|---|
| `delayRender()` | Freezes rendering until async data is ready |
| `continueRender()` | Resumes rendering after fetch resolves |
| `useState()` + `useEffect()` | React async data loading pattern |
| `spring()` | Avatar and stat card entrance animations |
| `interpolate()` | Wave-reveal of contribution grid cells |
| `Math.sin()` | Continuous pulse glow on streak badge |
| Contribution grid | Staggered cell opacity based on column/frame |
| Language bar animation | Width grows from 0% to target % |
| Parameterized generation | Username, stats, language list via schema |

---

### 12 — Model Comparison
**File:** `src/compositions/12-model-comparison/ModelComparison.tsx`

| Concept | Detail |
|---|---|
| SVG polygon math | Radar/spider chart computed with `cos`/`sin` |
| `spring()` | Legend cards spring in with index-based delay |
| `interpolate()` | Ring appearance staggered by 6-frame offsets |
| SVG glow filters | `feGaussianBlur` + `feBlend` composite |
| Scale-in animation | Model polygons scale from 0 with spring |
| Score bars | Width animates from 0 to score percentage |
| Parameterized generation | Models array, metrics, colors via schema |

---

### 13 — Cinematic Reveal
**File:** `src/compositions/13-cinematic-reveal/CinematicReveal.tsx`

| Concept | Detail |
|---|---|
| SVG `stroke-dashoffset` | Corner bracket drawing animation |
| `clip-path` animation | Wipe reveal for category text |
| `filter: blur()` | Focus-in transition on title |
| `letter-spacing` | Contraction animation for title text |
| `rotateY()` | 3D card flip into view |
| Easing functions | Custom ease curves via `interpolate()` |
| Ambient glow pulse | Fades in then pulses via `Math.sin()` |
| Parameterized generation | Film title, category, tagline, colors via schema |

---

### 14 — Live Chart
**File:** `src/compositions/14-live-chart/LiveChart.tsx`

| Concept | Detail |
|---|---|
| SVG path drawing | `stroke-dashoffset` line reveal from start to end |
| `clipPath` reveal | Area fill exposed as line progresses |
| `interpolate()` | Multi-stage timing (axes → line → dots → callout → stats) |
| Easing functions | `Easing.out`, `Easing.inOut` applied via `interpolate` |
| Data point dots | Appear as line reaches their x-position |
| Annotation callout | Peak label timed relative to line drawing |
| Stat cards | Fade in after chart finishes drawing |
| Parameterized generation | Data series, labels, colors, chart title via schema |

---

### 15 — Glitch Reveal
**File:** `src/compositions/15-glitch-reveal/GlitchReveal.tsx`

| Concept | Detail |
|---|---|
| RGB split effect | Red/cyan channel layers with horizontal offset |
| Text scramble | Character-by-character reveal with noise characters |
| Horizontal glitch slices | `clipPath` rectangles at `frame % 11` intervals |
| `interpolate()` | Multi-stage: scanlines → scramble → RGB split → glow → badge |
| Neon glow | `text-shadow` builds up then pulses via `Math.sin()` |
| Scanline overlay | Animated repeating gradient |
| Conditional rendering | Glitch elements shown only in active frame windows |
| Parameterized generation | Text content, glitch intensity, colors via schema |

---

### 16 — Isometric City
**File:** `src/compositions/16-isometric-city/IsometricCity.tsx`

| Concept | Detail |
|---|---|
| Isometric projection math | 3D `(x, y, z)` → 2D `(screenX, screenY)` via `cos`/`sin` |
| SVG polygon rendering | Top, left, right faces per building |
| `interpolate()` | Building height grows from base with easing |
| Wave-reveal of ground | Tile grid appears in distance-based wave (frames 15–55) |
| Z-order sorting | Buildings sorted back-to-front for correct overlap |
| Color shading | Lighter/darker face colors for 3D depth |
| SVG `filter` | Glow on tallest/max-value building |
| Staggered label reveals | Opacity per building delayed by index |
| Parameterized generation | Building data, colors, grid size via schema |

---

### 17 — Kinetic Type
**File:** `src/compositions/17-kinetic-type/KineticType.tsx`

| Concept | Detail |
|---|---|
| `clip-path` inset wipe | Word 0 revealed left-to-right via `inset()` |
| 3D `rotateX` flip | Word 1 flips in with perspective |
| `hue-rotate()` + gradient | Word 2 scales down with shifting gradient |
| Flash transitions | Full-frame white flash between words |
| `interpolate()` | Eased timing for every entrance stage |
| Gradient text | `-webkit-background-clip: text` technique |
| Accent underline | Width animates from 0 to 100% |
| Final composite | All 3 words stack + tagline appear together |
| Parameterized generation | 3 words, tagline, colors via schema |

---

## Capability Coverage Map

### ✅ Parameterized Generation
All 17 compositions define a Zod schema and accept typed props. Covers: basic string/number props, arrays of objects, nested schemas.

### ✅ Mathematical Animations
- `interpolate()` — Used in all 17; covers single-range, multi-keyframe, clamped extrapolation, easing functions
- `spring()` — Used in 01, 04, 06, 07, 08, 09, 10, 11, 12, 13, 17; covers custom damping, stiffness, mass, per-element delays
- `Math.sin()` — Used for continuous loops in 06, 07, 10, 11, 13, 15

### ✅ Sequences & Time Manipulation
- `<Sequence>` — Used in 09, 10; covers nested sequences, frame-local resets
- `<Series>` / `Series.Sequence` — Used in 03; covers automatic sequential layout
- Manual frame-range logic — Used in 10 (multi-phase), 14 (multi-stage), 15 (conditional windows)

### ✅ Audio
- `<Audio>` component with playback — 10 (podcast intro)
- Volume interpolation (fade in/out) — 10
- `useAudioData()` + `visualizeAudio()` — 05 (frequency-driven bars)
- `staticFile()` for asset reference — 05

### ✅ Async Data Fetching
- `delayRender()` + `continueRender()` — 11 (dev metrics, simulated API call)
- `useState()` + `useEffect()` async pattern — 11

### ✅ Web Ecosystem (SVG, CSS, Advanced Rendering)
- Inline SVG with math-driven paths — 08, 12, 13, 14, 16
- `stroke-dashoffset` draw effect — 13, 14
- `clip-path` wipe animations — 13, 15, 17
- 3D CSS transforms (`rotateX`, `rotateY`, `perspective`) — 13, 17
- CSS filter effects (`blur`, glow, `hue-rotate`) — 06, 08, 12, 13, 15, 16
- Gradient text (`-webkit-background-clip`) — 06, 17
- Particle system — 06
- Isometric projection — 16
- Radar/spider chart — 12
- Text scramble / glitch effects — 15

---

## Gaps & Future Composition Ideas

| Gap | Proposed Composition | Key APIs |
|---|---|---|
| Lottie animations | `18-lottie-icon` — animated Lottie icon reveal | `@remotion/lottie`, `<Lottie>` |
| Three.js / WebGL | `19-3d-globe` — rotating Earth globe | `@remotion/three`, `<ThreeCanvas>` |
| `<OffthreadVideo>` | `20-video-overlay` — embed and trim a video clip with text | `<OffthreadVideo>`, `trimStart`, `trimEnd` |
| `calculateMetadata` | `21-dynamic-duration` — duration computed from data at render time | `calculateMetadata`, `getInputProps` |
| Still frame / thumbnail | `22-thumbnail-generator` — single-frame poster image export | `--frames`, `renderStill` |
| `<Img>` preloading | `23-photo-slideshow` — `continueRender` blocked until all images load | `prefetch`, `<Img>` |
| `interpolateColors()` | `24-color-palette` — smooth color transitions between brand palettes | `interpolateColors` |
| Multiple audio tracks | `25-soundscape` — music bed + SFX with independent volumes | Multiple `<Audio>`, `startFrom`, `endAt` |
