# Video Storyboard: Which AI Should I Use? — Act 2: When to Use Which

> **Two-file series.**
> - **Act 1 (Scenes 1–8):** Hook + provider introductions → `12_llm_comparison_video_prompt.md`
> - **This file (Act 2, Scenes 9–17):** Nvidia, Xiaomi, use-case comparisons, decision map, conclusion. All production appendices here.
>
> **Version-free policy:** No model version numbers anywhere. All strengths described at the model-tier or model-family level — the character that persists across every numbered release.

---

## Act 2 Scene Index

| Scene | Topic | Duration | Frames |
|---|---|---|---|
| 9 | Nvidia — The Engine Under the Hood | 18s | 4860–5400 |
| 10 | Xiaomi — AI in Your Device | 15s | 5400–5850 |
| 11 | Use Case: Writing & Content Creation | 25s | 5850–6600 |
| 12 | Use Case: Coding & Building Apps | 25s | 6600–7350 |
| 13 | Use Case: Research & Document Analysis | 22s | 7350–8010 |
| 14 | Use Case: Multilingual & Global Audiences | 18s | 8010–8550 |
| 15 | Use Case: Free and Budget-Friendly Choices | 18s | 8550–9090 |
| 16 | The Decision Map | 20s | 9090–9690 |
| 17 | The Verdict — Conclusion | 12s | 9690–10050 |
| **Total Act 2** | | **~3 min 4 sec** | **4860–10050** |

**Full video across both acts: ~5 min 46 sec**

---

## Scene-by-Scene Breakdown — Act 2

---

### Scene 9 — Nvidia: The Engine Under the Hood
**Duration:** 18 seconds | **Frames:** 4860–5400

**Visual:**
Alex opens the hood of a car. Inside, instead of an engine, there is a glowing GPU chip. A label on the chip reads "Nemotron." The metaphor lands: Nvidia builds the components that power AI — and also builds models designed to run on that hardware.

Two moments:
1. A company runs its own AI on private servers using Nvidia's Nemotron models — no external cloud, data stays inside the building.
2. A developer loads a Nemotron model onto a powerful workstation. It runs quickly, works offline, and nothing leaves the machine.

**Voiceover:**
> "You might know Nvidia for gaming graphics cards — but they've become one of the most important companies in the AI world. Nvidia doesn't just sell the chips that run AI. They also make their own AI models, called Nemotron. These are built specifically to be run privately — on a company's own servers or high-end hardware — rather than through a cloud service. If you're a business that needs to keep your data completely private, or an organization that can't send sensitive information to an external server, Nvidia's models are built with you in mind."

**What Stays True About Nvidia Models (enduring character):**
- Nemotron models are consistently optimized for Nvidia hardware — they run faster and more efficiently on Nvidia GPUs than alternatives
- Built for private deployment — the defining use case has always been on-premise, data-sovereign AI
- Enterprise and regulated industries — the target user is an organization with infrastructure, not an individual creator
- No per-query costs — once deployed on your hardware, the model runs on fixed infrastructure cost

**Where to Be Aware:**
- Not a consumer product — there is no simple chat interface to open and start using
- Requires infrastructure knowledge — servers, software, maintenance
- Best suited for organizations with IT teams, not individual developers or solo creators just getting started
- The setup investment is significant — the payoff is data privacy and infrastructure control

**Visual Closing:**
Two paths shown side by side: `Path A: Query → Cloud → Answer` vs. `Path B: Query → Your Server → Answer (stays private)`. Label: *"Nvidia's Nemotron models are built for Path B."*

**Animation Notes:**
- The car-engine metaphor is visual shorthand — keep it simple and don't over-explain.
- The two-path graphic is the scene's takeaway — hold it for 3 seconds.
- Tone: matter-of-fact. Nvidia is the right choice for a specific context, and that's completely fine.

---

### Scene 10 — Xiaomi: AI in Your Device
**Duration:** 15 seconds | **Frames:** 5400–5850

**Visual:**
Alex picks up a Xiaomi phone. No internet indicator is visible. They speak a command — the phone understands it, responds, and completes the task entirely on the device. Then Alex opens a Xiaomi smart home app: the AI assistant reads notifications aloud, adjusts settings, and summarizes messages — all locally.

**Voiceover:**
> "Xiaomi takes a fundamentally different approach to AI. Instead of offering a service you access through a browser, they embed AI directly inside their hardware — phones, tablets, and smart home systems. Their on-device models run on the device's own processor, which means your conversations and data never leave your device at all. This is a privacy-first approach for everyday personal tasks. It's not a general-purpose tool you'd use to write articles or build apps — it's AI as part of the device experience."

**What Stays True About Xiaomi AI (enduring character):**
- On-device processing — data stays on the hardware, never sent to a remote server
- Works offline — supported features function without an internet connection
- Fast for simple device tasks — voice commands, smart home control, notification summaries
- Built into the Xiaomi ecosystem — feels seamless if you already use Xiaomi hardware

**Where to Be Aware:**
- Limited to Xiaomi's own device ecosystem — not available as a standalone API or web service
- Not designed for creative, research, or development tasks
- Capability depends heavily on the specific device's hardware
- Not a replacement for cloud-based models for general-purpose tasks

**Visual:**
Phone screen shows the "No internet" indicator in the corner — the AI responds anyway. Label: *"Runs on the device. Stays on the device."* Then: smart home grid — lights, temperature, messages — managed by voice.

**Animation Notes:**
- Tactile and personal — a hand holding a real phone, not a floating render.
- Short scene, honest framing. Xiaomi's AI is valuable within its specific context.

---

### Scene 11 — Use Case: Writing & Content Creation
**Duration:** 25 seconds | **Frames:** 5850–6600

**Visual:**
Alex's creative workspace — laptop, notebook, camera gear. They need to write a YouTube script, turn it into a blog post, and draft social captions. A split-screen shows the same writing prompt sent to four different models. Each returns with a different tone and structure.

**Voiceover:**
> "If writing and content creation is your primary use for AI, here is how the options compare — honestly, without picking a winner."

**Provider Comparison for Writing (enduring strengths, no versions):**

| Provider | Model Tier | What It Has Always Done Well for Writing |
|---|---|---|
| **Anthropic** | Claude Sonnet | Follows tone and format instructions carefully; writing sounds natural, not robotic; consistent voice across long pieces |
| **Anthropic** | Claude Opus | Best choice when the writing task requires deep nuance, complex structure, or high stakes |
| **OpenAI** | GPT-4o | Versatile and creative across many content types — formal reports, casual social posts, persuasive copy |
| **Google** | Gemini Pro | Strong at repurposing and summarizing existing content; native integration with Google Docs for in-document editing |
| **Minimax** | MiniMax | Suited for high-volume long-form content processing — transcripts, large document rewrites |
| **Qwen** | Qwen | The natural choice when writing for non-English audiences, especially Chinese, Japanese, or Arabic |

**What Stays True for All Writing Tasks:**
- Every major model can write — the differentiator is how well it follows your specific instructions
- Claude Sonnet and Opus have consistently been the strongest for tone precision — useful when brand voice rules are strict
- GPT-4o has always been versatile — strong across many content types without heavy prompting
- Giving detailed instructions produces far better results than vague ones, regardless of which model you use
- AI writing always needs a human edit — it can sound generic or drift off-topic without guidance

**Visual:**
Four chat windows showing the same prompt: *"Write a punchy three-sentence YouTube description for a travel video in Barcelona."* Each model's response appears, with subtle differences highlighted — more formal, more casual, more structured. No model is labeled better — differences shown neutrally.

**On-Screen Tip:**
> `"Starting point for English writing: Claude Sonnet or GPT-4o."`
> `"Writing for Chinese, Japanese, or Arabic audiences: start with Qwen."`
> `"Working inside Google Docs: Gemini Pro integrates natively."`

---

### Scene 12 — Use Case: Coding & Building Apps
**Duration:** 25 seconds | **Frames:** 6600–7350

**Visual:**
Alex is learning to build a simple app. They describe what they want in plain English — *"A web form that sends an email when submitted."* Four models interpret this and return code. One also explains what each part does in plain language — unprompted. Another makes exactly the change requested and nothing else. A third asks a clarifying question before writing anything.

**Voiceover:**
> "AI is genuinely useful for coding, even if you're just starting. You describe what you want, the model writes it, and you learn from what it produces. But different models handle the coding experience differently — and knowing their character helps."

**Provider Comparison for Coding (enduring strengths):**

| Provider | Model Tier | What It Has Always Done Well for Coding |
|---|---|---|
| **Anthropic** | Claude Sonnet | Precise instruction following — makes exactly the change you asked for without touching surrounding code; strong for targeted edits |
| **Anthropic** | Claude Opus | Best for genuinely complex coding problems that require architectural thinking |
| **OpenAI** | GPT-4o | Excellent at explaining code in plain English — great for beginners who need to understand, not just copy |
| **OpenAI** | o-series | When the coding problem requires step-by-step logical reasoning to arrive at the right solution |
| **Google** | Gemini Pro | Reading and understanding large existing codebases — paste your whole project and ask questions |
| **Qwen** | Qwen Coder | A dedicated coding-optimized model — strong across many languages and frameworks |
| **Nvidia** | Nemotron | Enterprise coding assistance deployed privately — for organizations with sensitive codebases |

**What Stays True for All Coding Tasks:**
- Claude Sonnet has consistently been praised for surgical precision — it changes what you asked and nothing more
- GPT-4o has consistently been the strongest for explainability — it naturally explains alongside generating
- o-series models take longer but are worth it when the logical structure of the solution matters more than speed
- Always test generated code — AI code can look correct and contain subtle bugs
- Qwen Coder is Alibaba's purpose-built coding model — worth testing if cost is a constraint

**Visual:**
A "precision vs. explanation" comparison: the same edit request sent to two models. One returns a minimal, precise diff. The other returns the code with a paragraph of explanation below. Label: *"Same task. Different character. Both useful — depending on what you need."*

**On-Screen Tip:**
> `"Learning to code and need explanations? GPT-4o explains as it builds."`
> `"Making precise edits to existing code? Claude Sonnet changes only what you asked."`
> `"Exploring a large codebase? Gemini Pro or Claude Opus can read more of it at once."`

---

### Scene 13 — Use Case: Research & Document Analysis
**Duration:** 22 seconds | **Frames:** 7350–8010

**Visual:**
Alex has a pile of reading — research papers, a long report, competitor websites, a meeting transcript. They need answers without reading everything themselves.

A visual shows the same task — *"What are the three key risks mentioned across these documents?"* — sent to different models with different document amounts.

**Voiceover:**
> "Research and document analysis is where AI delivers some of its most immediate, practical value. Instead of reading everything yourself, you upload documents and ask questions. But models differ significantly in how much they can read at once — and how accurately they interpret what they've read."

**Provider Comparison for Research (enduring strengths):**

| Provider | Model Tier | What It Has Always Done Well for Research |
|---|---|---|
| **Google** | Gemini Pro | Consistently handles the most content at once — entire books, full codebases, very long reports in a single conversation |
| **Kimi** | Kimi | Purpose-built for this exact task — reading many documents and answering questions across all of them |
| **Anthropic** | Claude Sonnet / Opus | Careful, precise interpretation — reads instructions as carefully as it reads documents; strong for nuanced analysis |
| **Minimax** | MiniMax | High-volume document ingestion — transcripts, media content, large batch processing |
| **OpenAI** | GPT-4o | Strong general document reading — good at connecting information across multiple sources |
| **Qwen** | Qwen | Best for research documents in Chinese, Japanese, or Arabic — native language understanding |

**Document Size — A Practical Reality Check:**
A simple capability grid (not brand-specific, just size-based):

| Document Size | Who Handles It Well |
|---|---|
| Under 50 pages | All major models handle this fine |
| 50–200 pages | Most frontier models — Claude, GPT-4o, Gemini Pro, Kimi |
| 200–500 pages | Gemini Pro, Kimi, Claude Opus, MiniMax |
| 500+ pages | Gemini Pro, Kimi — built specifically for this scale |

**What Stays True for All Research Tasks:**
- Always verify facts the model pulls from documents — AI can confidently summarize something incorrectly
- Use AI as a first pass — for anything you'll publish or rely on professionally, a human review is essential
- The more specific your question, the better the answer — vague questions get vague summaries

**On-Screen Tip:**
> `"Short documents (under 50 pages): any major model works."`
> `"Long documents (200+ pages): Gemini Pro or Kimi are purpose-built for this."`
> `"Multilingual research documents: Qwen for Asian languages, any frontier model for European."`

---

### Scene 14 — Use Case: Multilingual & Global Audiences
**Duration:** 18 seconds | **Frames:** 8010–8550

**Visual:**
Alex is launching a product in five countries. They need content in English, Chinese, Japanese, Arabic, and Spanish — each version feeling naturally written, not translated.

A grid appears: five languages, three models. Some cells show a green checkmark (natural-sounding), some amber (functional but stiff), some red (errors or awkwardness).

**Voiceover:**
> "Most major AI models are excellent in English. The meaningful differences show up when you need content in other languages — especially Asian and Middle Eastern ones. Here's an honest map of where each provider tends to be strongest."

**Multilingual Capability — Enduring Patterns:**

| Language | Consistently Strongest | Solid Alternatives |
|---|---|---|
| **English** | All major models — no meaningful difference | — |
| **Chinese (Simplified / Traditional)** | Qwen, Kimi, MiniMax | Claude, Gemini, GPT-4o |
| **Japanese** | Qwen | GPT-4o, Claude |
| **Korean** | Qwen | GPT-4o |
| **Arabic** | Qwen, GPT-4o | Claude |
| **Spanish / French / German** | All frontier models | — |
| **Hindi / Bengali / Swahili** | Gemini, GPT-4o | Improving — always test |

**What Stays True for Multilingual Tasks:**
- Qwen was built from the ground up for Chinese, Japanese, and Korean — this is a consistent structural advantage, not a version-specific quirk
- For Chinese-language content especially, the gap between Qwen and English-first models can be significant — worth testing directly
- For major European languages, any frontier model (Claude, GPT-4o, Gemini) works well — multilingual is not the differentiator there
- For less common languages, always have a native speaker validate before publishing

**On-Screen Tip:**
> `"Chinese, Japanese, or Korean: start with Qwen."`
> `"Arabic: Qwen or GPT-4o — test both and validate with a native speaker."`
> `"European languages: pick based on your other task requirements, not language."`

---

### Scene 15 — Use Case: Free and Budget-Friendly Choices
**Duration:** 18 seconds | **Frames:** 8550–9090

**Visual:**
Alex is a student or indie creator with a $0/month AI budget. A clean, honest comparison of free options and affordable entry points — presented without dramatic warnings or upsell pressure.

**Voiceover:**
> "You shouldn't need to spend money to get started with AI. Every major provider offers a free tier. Here's what you can actually do for free — and where the real limits are."

**Free Tier Overview (check each provider's current pricing — this changes):**

| Provider | Free Access? | What the Free Tier Typically Offers | Typical Limit |
|---|---|---|---|
| **OpenAI** | Yes | Access to GPT-4o mini; limited access to the standard model | Daily or monthly usage cap |
| **Anthropic** | Yes | Access to Claude Haiku; limited access to Sonnet | Usage resets daily |
| **Google** | Yes | Access to Gemini Flash; basic Pro access | Rate limits; some features need a paid account |
| **Qwen** | Yes | Access via Alibaba's Tongyi platform | Regional availability varies |
| **Kimi** | Yes | Kimi Chat — free with registration | Rate limits apply |
| **Minimax** | Limited trial | Trial credits on registration | Credits expire; paid plan needed to continue |

**What the Free Tiers Are Good For:**
- Learning the tool — understand how prompting works, what the model can and can't do
- Personal tasks — drafting emails, summarizing articles, getting explanations
- Prototyping — testing an idea before committing to a paid plan
- Most everyday creative tasks — free tiers are genuinely capable for personal use

**The Honest Limit:**
Free tiers are for personal learning and low-volume use. If you're building a product or service for others, API access is needed — and that has per-use costs. The good news: fast, capable models from every major provider are available at very low API cost for developers.

**Budget Tiers for Developers (always affordable among the fastest models):**
Every major provider offers a "fast & affordable" model tier — Flash (Google), Haiku (Anthropic), mini (OpenAI), Qwen standard — all designed to be used at scale without high cost. These consistently deliver strong results for simple, high-volume tasks.

**On-Screen Tip:**
> `"Just getting started? Free tiers from Claude, Gemini, and ChatGPT will take you far."`
> `"Building at scale? Compare the fast tier from each provider — Flash, Haiku, mini — they're all affordable and capable."`

---

### Scene 16 — The Decision Map
**Duration:** 20 seconds | **Frames:** 9090–9690

**Visual:**
A clean flowchart animates line by line. Alex stands beside it, pointing. Each branch ends at a provider recommendation — framed as a starting point to try, not a definitive answer.

```
What is your primary goal?
│
├── WRITING & CONTENT
│   ├── English — tone and voice matter → Claude Sonnet or Opus
│   ├── Versatile across content types → GPT-4o
│   └── Chinese, Japanese, or Arabic → Qwen
│
├── CODING / BUILDING
│   ├── Need it explained while it builds → GPT-4o
│   ├── Precise edits, no collateral changes → Claude Sonnet
│   └── Reading a large existing codebase → Gemini Pro or Claude Opus
│
├── RESEARCH & DOCUMENTS
│   ├── Short documents (under 50 pages) → Any major model
│   └── Long documents (200+ pages) → Gemini Pro or Kimi
│
├── MULTILINGUAL AUDIENCE
│   ├── Chinese / Japanese / Korean → Qwen or Kimi
│   └── European languages → Any frontier model — pick by task
│
├── HARD REASONING / LOGIC
│   └── Think step by step → o-series (OpenAI) or QwQ (Qwen)
│
├── BUDGET IS TIGHT
│   └── Free tiers → Claude Haiku, Gemini Flash, ChatGPT
│
├── DATA MUST STAY PRIVATE / ON PREMISE
│   └── Nvidia Nemotron (on your servers) or open-weights Qwen
│
└── AI INSIDE A DEVICE (offline, no cloud)
    └── Xiaomi on-device AI (Xiaomi hardware only)
```

**Voiceover:**
> "Here is a simple starting map. Find your task, follow the branch, try the recommendation. This is a starting point — not a final verdict. Every branch here has a free tier or a low-cost entry point, so experimenting costs almost nothing. And the best thing about AI models today: if one doesn't fit, switching to another takes minutes."

**On-Screen Text (appears at end):**
- `"No single model is best at everything."`
- `"Start with the task. Pick the tier. Experiment."`

**Animation Notes:**
- Flowchart branches draw progressively — one at a time, timed with the voiceover.
- Alex points to each branch as it draws — guiding, not lecturing.
- Each terminus node glows softly in the provider's accent color.
- Hold the complete chart for 5 full seconds — let viewers read it.

---

### Scene 17 — The Verdict (Conclusion)
**Duration:** 12 seconds | **Frames:** 9690–10050

**Visual:**
Alex is back at their desk — calm, confident. The chaotic logo-filled screen from Scene 1 reappears briefly. But now Alex looks at it differently: not overwhelmed, just choosing. They tap one option and open it.

The chaos fades until just a few names remain, arranged around a central card:

> **"The right model for the right job."**

**Voiceover:**
> "AI models are tools — and like any tool, the best one is the one that fits the job. Claude Sonnet for precise writing and coding. Gemini Pro when you have a lot to read. Qwen for multilingual work. Kimi for long documents. OpenAI's o-series when the problem needs real thinking. Minimax for content at scale. Every provider has built something genuinely useful. None of them does everything. Start with the free tier, try the tool that fits your task, and let your results — not the hype — guide you from there."

**Final On-Screen Text:**
```
Pick the right tool for the job.
Start free. Experiment.
Let results decide.
```

**Fade to clean white. Hold 2 seconds. End.**

**Animation Notes:**
- The brief return to Scene 1's chaos is 2 seconds only — then resolves instantly.
- Alex's expression: the full arc from overwhelmed (Scene 1) to confident (Scene 17) lands here.
- Final card holds for 4 full seconds — simple, large type, nothing competing with it.

---

## Provider Character Summary
*The enduring traits — true regardless of which version is current.*

| Provider | Fast Tier | Balanced Tier | Most Powerful Tier | Consistent Strength |
|---|---|---|---|---|
| **OpenAI** | GPT-4o mini | GPT-4o | o-series | All-rounder; image understanding; voice; widest integration ecosystem |
| **Anthropic** | Claude Haiku | Claude Sonnet | Claude Opus | Precise instruction following; coding precision; natural writing tone |
| **Google** | Gemini Flash | Gemini Pro | Gemini Pro (long context) | Largest document reading capacity; Google Workspace integration; multimodal |
| **Qwen** | Qwen (standard) | Qwen (standard) | QwQ (reasoning) | Multilingual leader — Chinese, Japanese, Korean, Arabic; open-weights option |
| **Kimi** | Kimi | Kimi | Kimi | Purpose-built long-document reading and research assistance |
| **Minimax** | MiniMax | MiniMax | MiniMax | Long-form content processing; Hailuo video generation |
| **Nvidia** | — | Nemotron | Nemotron | On-premise private deployment; optimized for Nvidia hardware |
| **Xiaomi** | On-device AI | On-device AI | On-device AI | Device-embedded; offline; privacy-first for personal device tasks |

---

## Visual Style Reference

| Element | Specification |
|---|---|
| **Overall Aesthetic** | Bright, clean, friendly — like a well-designed explainer video, not a dark tech promo |
| **Background** | Warm white `#FAFAFA` or soft cream `#FFF8F0` |
| **Surface / Card Background** | White `#FFFFFF`, shadow `0 2px 12px rgba(0,0,0,0.08)` |
| **Primary Text** | Charcoal `#1A1A2E` |
| **Secondary Text** | Medium gray `#6B7280` |
| **Strength Callout** | Soft green `#ECFDF5` background, green `#059669` text, checkmark icon |
| **Awareness Callout** | Soft amber `#FFFBEB` background, amber `#D97706` text, info circle icon |
| **Accent — Anthropic Claude** | Warm orange-tan `#D4A574` with cream |
| **Accent — OpenAI** | Neutral black `#000000` / white `#FFFFFF` |
| **Accent — Google Gemini** | Multicolor gradient (blue, red, yellow, green) used sparingly as accents |
| **Accent — Qwen** | Deep navy `#003087` with gold `#FFD700` |
| **Accent — Kimi** | Teal `#00B4D8` with white |
| **Accent — Minimax** | Purple `#6C3483` with light lavender |
| **Accent — Nvidia** | Green `#76B900` |
| **Accent — Xiaomi** | Orange `#FF6900` with white |
| **Font — Headings** | Inter Bold or Poppins SemiBold, 32–56px |
| **Font — Body** | Inter Regular, 16–22px |
| **Font — Labels / Model Names** | Inter Medium, 14–18px |
| **Transitions** | Cross-dissolve 0.3s between scenes; hard cut within fast scenes; slow fade to white on conclusion |
| **Card Animations** | Slide up + fade in via `spring()`, ~200ms settle |
| **Callout Timing** | Strength and awareness callouts 0.5s apart — not all at once |

---

## Audio Direction

| Scene | Music Style | Energy | Notes |
|---|---|---|---|
| 1 (Hook) | Upbeat jingle → builds to chaos → sudden silence | High → stop | Silence before the question is intentional |
| 2 (Framework) | Light lo-fi or calm acoustic | Low | Grounding moment — music doesn't compete |
| 3 (OpenAI) | Confident modern electronic | Medium-high | Mainstream and polished |
| 4 (Anthropic) | Warm acoustic piano, thoughtful | Medium | Careful and considered — reflects Claude's character |
| 5 (Google) | Bright, curious, orchestral + electronic | Medium-high | Wide and exploratory — reflects scale |
| 6 (Qwen) | Subtle global music texture | Medium | Worldly character without stereotyping |
| 7 (Kimi) | Clean focused minimal beats | Medium-low | Efficient and purposeful — speed reader feel |
| 8 (Minimax) | Cinematic production-studio feel | Medium | Creator workflow energy |
| 9 (Nvidia) | Industrial mechanical undertone | Medium-low | Enterprise and serious |
| 10 (Xiaomi) | Warm personal device-app feel | Low-medium | Tactile and everyday |
| 11 (Writing) | Creative flowing, slightly jazzy | Medium | Writer's workspace energy |
| 12 (Coding) | Digital precision, clean electronic | Medium | Terminal aesthetic — focused |
| 13 (Research) | Academic ambient, library feel | Low | Thoughtful pacing |
| 14 (Multilingual) | Light global fusion | Medium | Worldly but accessible |
| 15 (Budget) | Friendly, practical, everyday | Medium-low | Reassuring, not dramatic |
| 16 (Decision Map) | Building, confident resolution | Medium → building | Each branch lands on a musical beat |
| 17 (Conclusion) | Warm full resolution, callbacks to opening | Medium → resolves | Full circle — confident close |

---

## Use-Case Quick Reference Card
*For use as a video end-card, chapter thumbnail, or companion graphic.*

| Task | Best Starting Point | Why |
|---|---|---|
| Writing in English — tone matters | Claude Sonnet | Consistent tone precision and instruction following |
| Writing across many content types | GPT-4o | Versatile across formats and styles |
| Writing for Chinese / Japanese / Arabic | Qwen | Built-in multilingual strength |
| Coding — need explanations | GPT-4o | Explains alongside generating |
| Coding — precise targeted edits | Claude Sonnet | Changes only what you asked |
| Hard logic / reasoning / math | o-series (OpenAI) or QwQ (Qwen) | Built to think step by step |
| Reading short documents (under 50 pages) | Any major model | All handle this well |
| Reading very long documents | Gemini Pro or Kimi | Built for scale reading |
| Image understanding | GPT-4o or Gemini Pro | Both have consistent multimodal strength |
| Video generation | Minimax (Hailuo) | Their specialized creative tool |
| Multilingual — Asian languages | Qwen | Structural multilingual advantage |
| Budget-conscious (free) | Claude Haiku, Gemini Flash, ChatGPT | All providers offer capable free tiers |
| Private / on-premise | Nvidia Nemotron or open-weights Qwen | Data stays on your infrastructure |
| On-device / offline | Xiaomi on-device AI | Device-embedded, no cloud required |

---

## Remotion Composition Mapping

| Scene | Remotion Composition / Pattern | Key APIs |
|---|---|---|
| 1 (Hook) | `03-scene-slideshow` adapted | `<Series>`, `spring()`, `interpolate()` for chaos → calm |
| 2 (Framework) | `04-social-post` pattern | `spring()` bounce-in per sticky note |
| 3–8 (Providers) | `09-release-changelog` adapted per provider | `<Sequence>` per card, staggered `spring()`, `interpolate()` for callouts |
| 9 (Nvidia) | Two-path diagram | `stroke-dashoffset` path draw, `spring()` for node labels |
| 10 (Xiaomi) | `04-social-post` pattern | Device frame with `spring()` content reveal |
| 11–14 (Use Cases) | `12-model-comparison` adapted | Comparison table rows via `interpolate()`, provider accent colors |
| 15 (Budget) | `07-ai-report-card` adapted | Tier cards with `spring()` stagger |
| 16 (Decision Map) | `14-live-chart` adapted to flowchart | `stroke-dashoffset` per branch, `spring()` for terminus glow |
| 17 (Conclusion) | `13-cinematic-reveal` adapted | `blur()` lift, `spring()` for final card, `interpolate()` fade to white |

### Shared Components

| Component | Used In | Props |
|---|---|---|
| `<ProviderCard>` | Scenes 3–8 | `providerName`, `accentColor`, `tiers[]`, `characterSummary` |
| `<StrengthCallout>` | Scenes 3–15 | `text`, `icon`, `delay` |
| `<AwarenessCallout>` | Scenes 3–15 | `text`, `icon`, `delay` |
| `<ComparisonTable>` | Scenes 11–14 | `headers[]`, `rows[]` — no version numbers in any cell |
| `<DecisionNode>` | Scene 16 | `question`, `yesPath`, `noPath`, `accentColor` |
| `<AlexCharacter>` | Scenes 1, 16, 17 | `expression: "overwhelmed" \| "curious" \| "confident"` |
