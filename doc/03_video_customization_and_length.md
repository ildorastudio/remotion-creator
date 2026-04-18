# Video Customization and Frame Length Mechanics

## How Customization Works

Remotion templates act as functional parameters to video streams. Everything shown on-screen—from background colors to text rendering to asset placements—is derived from the `props` JSON you pass into it. 

### 1. Zod Schema Validation
Each template implements a strict schema using `zod` inside its respective folder (e.g., `src/compositions/01-hello-world/schema.ts`).
When `render.py` injects a JSON string into `npx remotion render`, Remotion parses these props at build-time. 

```typescript
// Sample implementation format
export const HelloWorldSchema = z.object({
  title: z.string(),
  subtitle: z.string(),
  theme: z.object({
    primaryColor: z.string(),
    secondaryColor: z.string(),
    textColor: z.string(),
  }),
});
```

### 2. Default Properties and the UI Fallback
When a property is missing in production, it will strictly error out to prevent broken renders. However, each template has a `metadata.ts` config which holds `defaultProps`. If you preview the template via `npm run dev`, Remotion Studio maps these default props dynamically and creates an interactive right-hand panel where you can scrub UI inputs to see live updates.


## Deciding and Automating Video Length

In standard video editors, length is determined by dragging a box. In Remotion, video length is purely algorithmic and locked into `durationInFrames` at exactly a specific `fps`. 

If `fps` = 30 and `durationInFrames` = 150, the video is hardcoded to `150 / 30 = 5.0 seconds`.

### Method 1: The Global Default Configuration
If unassigned, videos leverage `DEFAULTS.durationInFrames` found in `src/lib/templates/defaults.ts` (150 frames). All new components abide by this length.

### Method 2: Dynamic Duration Processing
Many videos do not have a fixed length; their length depends on how much data they ingest. For instance, a video with 3 images might take 9 seconds, but 5 images takes 15.

To solve this, the orchestrator allows dynamic overrides using `calculateMetadata` inside `src/Root.tsx`. 

**The Mechanics:**
1. You pass a large JSON prop structure into your job.
2. Before rendering, Remotion fires `calculateMetadata({ props })`. 
3. This callback inspects the properties, determines the length, and sets it on the fly.

In this repository, it expects a function on your template definition:
```typescript
// In metadata.ts logic
calculateDuration: (props) => {
    // Basic scenario: 60 frames per scene inside a slideshow component
    return props.scenes.length * 60;
}
```
This forces Remotion to stretch or compress the total available frames, allowing internal `<Sequence>` layouts to span identically to the provided dataset length.
