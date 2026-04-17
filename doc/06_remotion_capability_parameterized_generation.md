# Capability: Parameterized Generation

## Technical Detail

Parameterized Generation (often referred to as dynamic rendering) is the cornerstone feature of Remotion. It separates the "design logic" from the "data layer," allowing a single React component (a "Template") to yield millions of distinct videos simply by altering its inputs.

### How it operates

1. **Defining the Schema (Zod)**
   Remotion strictly advises defining what shapes your input parameters look like so that rendering fails early if data is malformed.
   ```typescript
   export const CardSchema = z.object({
     title: z.string(),
     primaryImage: z.string().url(),
   });
   ```

2. **Providing Input Parameters**
   In a server context (like the orchestrator inside `render.py`), you pass this as a JSON file during the CLI execution. In a pure Node.js backend environment, you execute:
   ```typescript
   const { renderMedia } = await renderMedia({
     composition: "card-template",
     serveUrl: bundleLocation,
     inputProps: {
        title: "Hello John",
        primaryImage: "..."
     }
   });
   ```

3. **Receiving Data in React Components**
   Because you defined a schema into `calculateMetadata` and `<Composition>`, React props inherently match the definition.
   ```tsx
   export const CardVideo: React.FC<z.infer<typeof CardSchema>> = ({ title, primaryImage }) => {
     return (
       <div>
         <h1>{title}</h1>
         <img src={primaryImage} />
       </div>
     );
   }
   ```

### Why this is powerful
- **Infinite Scalability**: Build a template once, and automatically pump GitHub metadata to generate "Pull Request Overview Video Summaries."
- **A/B Testing**: Run identical animations but alternate the text or background gradients via the parameter file to see what performs better on Social Media ads.
