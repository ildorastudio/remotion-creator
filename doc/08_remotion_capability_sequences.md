# Capability: Time Manipulation via Sequences

## Technical Detail

Traditional video editing software relies heavily on timelines/tracks. Remotion handles tracks algorithmically using a component known as `<Sequence>`.

### Sequences
A `<Sequence>` component mounts its children at a specific programmatic time point. When you use `<Sequence>`, if you ask for `useCurrentFrame()` inside its children, the frame counter will naturally "zero out" relative to the start of that sequence.

```tsx
import { Sequence } from "remotion";
import { SceneOne, SceneTwo } from "./Scenes";

export const Movie = () => {
  return (
    <>
      {/* Starts exactly at the beginning and lasts 60 frames (2 seconds at 30fps) */}
      <Sequence from={0} durationInFrames={60}>
        <SceneOne />
      </Sequence>

      {/* Starts dynamically right when SceneOne ends */}
      <Sequence from={60} durationInFrames={120}>
        <SceneTwo />
      </Sequence>
    </>
  );
};
```

### Cascading Timelines
Sequences can be nested infinitely. If you put a sequence inside a sequence, its time will be relative to its direct parent. This is incredibly useful for mapping through an array of objects.

For example, a slideshow:
```tsx
const scenes = ["img1.png", "img2.png", "img3.png"];
const durationPerScene = 90; 

export const Slideshow = () => {
    return (
        <div>
           {scenes.map((img, index) => (
              <Sequence 
                 key={index}
                 from={index * durationPerScene} 
                 durationInFrames={durationPerScene}
              >
                  <img src={img} />
              </Sequence>
           ))}
        </div>
    )
}
```
This is how entirely data-driven videos expand and collapse their timelines flawlessly!
