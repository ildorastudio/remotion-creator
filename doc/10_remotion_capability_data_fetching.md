# Capability: Asynchronous Data Fetching

## Technical Detail

Usually, rendering a video frame expects all assets to be ready. What if you need to generate a video based on real-time data from an API call, such as a user's recent tweet history or current stock market pricing?

Remotion uses a sophisticated pausing mechanism via `delayRender()` and `continueRender()`.

### How it operates

When Remotion encounters `delayRender`, it entirely freezes the Chromium headless internal clock until `continueRender` is executed.

```tsx
import { useState, useEffect } from "react";
import { delayRender, continueRender } from "remotion";

export const LiveWeatherVideo = () => {
   // A handle to uniquely identify the lock
   const [handle] = useState(() => delayRender());
   const [weather, setWeather] = useState(null);

   useEffect(() => {
      fetch("https://api.weather.info")
         .then(res => res.json())
         .then(data => {
            setWeather(data);
             // Once data is loaded, unfreeze render pipeline!
            continueRender(handle);
         });
   }, [handle]);

   if (!weather) return null;

   return <h1>It is currently {weather.temp} degrees.</h1>
}
```

### Safety Mechanisms
If an API crashes or times out, Remotion contains safeguards (configurable timeout thresholds) to kill the job gracefully preventing zombie headless chrome instances.

### Build-Time Data Fetching
An alternative and preferred technique exists where you can use Webpack or similar loaders to inject external APIs natively using `calculateMetadata` and `getServerSideProps` before React even initializes. This dramatically lowers the failure footprint of async React networking inside a video engine.
