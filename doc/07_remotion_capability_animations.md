# Capability: Mathematical Animations (Interpolation & Springs)

## Technical Detail

Remotion provides powerful utility functions `interpolate` and `spring` to turn static HTML/CSS into dynamic, fluid animations based purely on simple mathematics tied to frames.

### Interpolate

The `interpolate` function is used to map an input range (like the current frame) to an output range (such as opacity from 0 to 1, or horizontal position from X to Y).

```typescript
import { useCurrentFrame, interpolate } from "remotion";

export const FadingText = () => {
  const frame = useCurrentFrame();
  
  // As the frame changes from 0 to 30, opacity transitions from 0 to 1
  const opacity = interpolate(
    frame, 
    [0, 30],  // Input Range
    [0, 1],   // Output Range
    {
      extrapolateLeft: "clamp", // Don't let opacity go below 0
      extrapolateRight: "clamp" // Don't let opacity go above 1
    }
  );

  return <h1 style={{ opacity }}>I am fading in!</h1>;
};
```

### Spring Animations

For motion that looks natural and physical rather than painfully linear, Remotion leverages `spring` physics.

```typescript
import { useCurrentFrame, useVideoConfig, spring } from "remotion";

export const BouncingLogo = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Create a spring animation that acts like a weight being pulled and released
  const scale = spring({
    frame,
    fps,
    config: {
      damping: 12, // How fast the bounce settles
      stiffness: 100, // How aggressively it springs
      mass: 0.5 
    }
  });

  return <img src="logo.png" style={{ transform: `scale(${scale})` }} />;
}
```

These functions calculate instantaneously without dropping frames, ensuring flawless 60 FPS output rendering.
