# How to Use Remotion (Basics)

Remotion allows you to create videos using React. Instead of manually dragging layers across a timeline in software like Premiere Pro or After Effects, you write React components. 

## The Core Concept
Remotion executes a simulated browser environment. It renders your React components frame by frame, capturing each as a static image (like `.png`), and then uses FFmpeg to stitch those frames together along with audio to create a polished `.mp4`.

## Essential Hooks
If you know React, you only need to understand a few Remotion-specific hooks to get started.

### 1. `useCurrentFrame()`
Returns the exact integer of the frame currently being rendered.
- If your video is at 30 fps, and it's rendering the 1 second mark, `useCurrentFrame()` equals `30`.
- This integer is the heart of all deterministic animations.

### 2. `useVideoConfig()`
Returns the global properties of your composition.
```typescript
const { fps, width, height, durationInFrames } = useVideoConfig();
```

## Creating Elements

### The `AbsoluteFill` Component
Videos usually require precise absolute positioning rather than standard web DOM document flow. `AbsoluteFill` is a shorthand helper:
```tsx
import { AbsoluteFill } from "remotion";

export const Background = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "black" }}>
      <p style={{ color: "white" }}>Hello World</p>
    </AbsoluteFill>
  );
};
```
This automatically forces a `position: absolute`, `top: 0`, and spans 100% of the canvas.

### Putting it Together
A basic animated text component:
```tsx
export const VideoElement = () => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();
    
    // Example: Move text down by 1 pixel per frame
    return (
        <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center' }}>
            <h1 style={{ marginTop: `${frame}px` }}>Moving Down!</h1>
        </AbsoluteFill>
    );
};
```
