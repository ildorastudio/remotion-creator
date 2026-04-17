# Remotion Capabilities List

Remotion is highly extensible since it benefits from the entire JavaScript, Node.js, and Web API ecosystem. Below is a categorized list of Remotion's core capabilities:

1. **Parameterized Generation**
   - Inject structured data (JSON, API data) into videos at compile/render time.
   - Ideal for generating individualized content (e.g., Spotify Wrapped, Real estate listing videos).

2. **Mathematical Animations**
   - Built-in interpolation functions (`interpolate`, `interpolateColors`).
   - Native physics-based `spring` engines for smooth UI-like bouncing.

3. **Time Manipulation via Sequences**
   - Organize components linearly on a timeline.
   - Trim, shift, and group elements without complicated math using `<Sequence>`.

4. **Audio Support**
   - Synchronize `<Audio />` files alongside UI frames.
   - Extract raw waveforms to create audio visualizers natively (`@remotion/media-utils`).

5. **Asynchronous Data Fetching**
   - Fetch live weather, live tweets, or database updates using `delayRender` and `continueRender`.
   - The video waits for fetching to conclude before advancing framing rendering.

6. **Web Ecosystem Power**
   - Directly import `<Lottie />` files from After Effects.
   - Render 3D utilizing Three.js and WebGL directly into FFmpeg pipelines.
   - Map complex SVGs and apply CSS `@keyframes`.
