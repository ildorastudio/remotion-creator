export interface ProviderTier {
  name: string;
  description: string;
}

export interface ProviderData {
  id: string;
  name: string;
  company: string;
  tagline: string;
  accentColor: string;
  durationInFrames: number;
  tiers: ProviderTier[];
  strengths: string[];
  awareness: string[];
}

export interface UseCaseRow {
  provider: string;
  tier: string;
  strength: string;
}

export interface UseCaseData {
  id: string;
  title: string;
  subtitle: string;
  durationInFrames: number;
  rows: UseCaseRow[];
  tips: string[];
}

export const PROVIDERS: ProviderData[] = [
  {
    id: "openai",
    name: "OpenAI",
    company: "OpenAI",
    tagline: "The Household Name",
    accentColor: "#1a1a1a",
    durationInFrames: 750,
    tiers: [
      { name: "GPT-4o", description: "All-rounder — images, voice, and versatile everyday tasks" },
      { name: "GPT-4o mini", description: "Fast & affordable — high-volume simple tasks" },
      { name: "o-series", description: "Reasoning — hard problems, math, step-by-step logic" },
    ],
    strengths: [
      "Image understanding — upload photos, screenshots, charts and ask questions",
      "Voice interaction — talk out loud and get spoken replies natively",
      "Widest API ecosystem — more tutorials and integrations than any provider",
      "o-series thinks step by step — purpose-built for genuinely hard logical problems",
    ],
    awareness: [
      "o-series takes 10–30 seconds to reply — not for real-time conversation",
      "GPT-4o reads images but doesn't generate them (DALL-E is separate)",
      "Mini variants trade depth for speed — not ideal for nuanced analysis",
    ],
  },
  {
    id: "anthropic",
    name: "Claude",
    company: "Anthropic",
    tagline: "The Careful Writing Partner",
    accentColor: "#D4A574",
    durationInFrames: 750,
    tiers: [
      { name: "Haiku", description: "Fast & affordable — high-volume, simple repeated tasks" },
      { name: "Sonnet", description: "Sweet spot — coding precision and natural writing quality" },
      { name: "Opus", description: "Most powerful — complex, nuanced, high-stakes tasks" },
    ],
    strengths: [
      "Sonnet consistently ranks among the best for coding — precise, targeted edits",
      "Follows detailed instructions carefully — won't add things you didn't ask for",
      "Writing sounds natural and human — strong tone and voice consistency",
      "Anthropic prioritizes safe outputs — less likely to produce harmful content",
    ],
    awareness: [
      "Does not browse the internet in real time unless given a search tool",
      "Haiku is fast but misses nuance on complex creative or analytical tasks",
      "Image understanding is available but has been less strong than GPT-4o for visual tasks",
    ],
  },
  {
    id: "google",
    name: "Gemini",
    company: "Google",
    tagline: "The Long Reader",
    accentColor: "#4285F4",
    durationInFrames: 750,
    tiers: [
      { name: "Gemini Flash", description: "Fast & affordable — quick answers at scale" },
      { name: "Gemini Pro", description: "Long context — reads books, reports, full codebases" },
      { name: "+ Workspace", description: "Integrated — native in Docs, Drive, Gmail, YouTube" },
    ],
    strengths: [
      "Reads vastly more content at once than most competitors — entire books in one session",
      "Natively connected to Google Workspace — Docs, Gmail, Drive, no setup needed",
      "Strong multimodal — images, text, audio, and video in one model",
      "Gemini Flash is one of the most cost-effective options at high volume",
    ],
    awareness: [
      "Very long documents cost more and take longer to process",
      "Flash trades depth for speed — better for simple tasks than complex analysis",
      "Full Workspace features often require a paid Google account",
    ],
  },
  {
    id: "qwen",
    name: "Qwen",
    company: "Alibaba",
    tagline: "The Multilingual Expert",
    accentColor: "#003087",
    durationInFrames: 600,
    tiers: [
      { name: "Qwen", description: "General — strongest in Chinese, Japanese, Korean, Arabic" },
      { name: "Qwen Coder", description: "Coding — purpose-built code generation model" },
      { name: "QwQ", description: "Reasoning — deliberate, step-by-step logical thinking" },
    ],
    strengths: [
      "Consistently strongest model for Chinese, Japanese, Korean, and Arabic content",
      "Available as open-weights — run it privately on your own servers",
      "QwQ is their reasoning tier — slower but accurate on complex logic problems",
      "Cost-effective for high-volume multilingual applications",
    ],
    awareness: [
      "Multilingual advantage is the differentiator — English-only tasks have strong alternatives",
      "QwQ takes longer to answer — built for accuracy, not speed",
      "Access varies: some versions via Alibaba Cloud, others are open-source downloads",
    ],
  },
  {
    id: "kimi",
    name: "Kimi",
    company: "Moonshot AI",
    tagline: "The Speed Reader",
    accentColor: "#00B4D8",
    durationInFrames: 600,
    tiers: [
      { name: "Kimi", description: "Long-document reading and cross-document Q&A" },
      { name: "Kimi k-series", description: "Extended reasoning — combines reading depth with thinking" },
    ],
    strengths: [
      "Purpose-built for reading very large amounts of text at once",
      "Strong at cross-document synthesis — connect ideas across multiple papers",
      "Popular with students and researchers working with dense source material",
      "Free tier available — accessible entry point for individuals",
    ],
    awareness: [
      "Optimized for reading and understanding — not for creative writing or complex code",
      "Less integrated into third-party developer tools than OpenAI or Google",
      "Response style tends factual and structured — better for research than casual chat",
    ],
  },
  {
    id: "minimax",
    name: "Minimax",
    company: "Minimax",
    tagline: "The Long-Form Processor",
    accentColor: "#6C3483",
    durationInFrames: 600,
    tiers: [
      { name: "MiniMax", description: "Long-form text — transcripts, reports, batch content" },
      { name: "Hailuo", description: "Video generation — describe a scene, get a short clip" },
    ],
    strengths: [
      "Handles very large volumes of text — transcripts, long media projects",
      "Hailuo generates short video clips directly from text descriptions",
      "Useful for video production workflows — extracting highlights from transcripts",
      "Supports Chinese and English content well",
    ],
    awareness: [
      "Less community support and integrations compared to mainstream providers",
      "Hailuo generates short clips only — not long-form or feature-length video",
      "Reasoning and nuanced writing are not Minimax's primary strengths",
    ],
  },
];

export const USE_CASES: UseCaseData[] = [
  {
    id: "writing",
    title: "Writing & Content Creation",
    subtitle: "Which model helps you write best?",
    durationInFrames: 750,
    rows: [
      { provider: "Claude Sonnet", tier: "Anthropic", strength: "Tone precision — follows voice and format rules carefully" },
      { provider: "Claude Opus", tier: "Anthropic", strength: "Deep nuance — complex structure and high-stakes writing" },
      { provider: "GPT-4o", tier: "OpenAI", strength: "Versatile — reports, casual social posts, persuasive copy" },
      { provider: "Gemini Pro", tier: "Google", strength: "Repurposing content; native Google Docs editing" },
      { provider: "Qwen", tier: "Alibaba", strength: "Chinese, Japanese, or Arabic language content" },
      { provider: "MiniMax", tier: "Minimax", strength: "High-volume long-form content processing at scale" },
    ],
    tips: [
      "English writing where tone matters: Claude Sonnet or GPT-4o",
      "Chinese, Japanese, or Arabic audiences: Qwen",
      "Working inside Google Docs: Gemini Pro integrates natively",
    ],
  },
  {
    id: "coding",
    title: "Coding & Building Apps",
    subtitle: "Which model helps you build best?",
    durationInFrames: 750,
    rows: [
      { provider: "GPT-4o", tier: "OpenAI", strength: "Explains code in plain English — ideal for beginners" },
      { provider: "o-series", tier: "OpenAI", strength: "Complex logic — thinks through architecture step by step" },
      { provider: "Claude Sonnet", tier: "Anthropic", strength: "Precise edits — changes only what you asked" },
      { provider: "Claude Opus", tier: "Anthropic", strength: "Complex coding requiring deep architectural thinking" },
      { provider: "Gemini Pro", tier: "Google", strength: "Reading and querying large existing codebases" },
      { provider: "Qwen Coder", tier: "Alibaba", strength: "Purpose-built coding model — cost-effective alternative" },
    ],
    tips: [
      "Learning to code and need explanations: GPT-4o",
      "Making precise targeted edits: Claude Sonnet",
      "Exploring a large existing codebase: Gemini Pro or Claude Opus",
    ],
  },
  {
    id: "research",
    title: "Research & Document Analysis",
    subtitle: "Which model reads your documents best?",
    durationInFrames: 660,
    rows: [
      { provider: "Gemini Pro", tier: "Google", strength: "Most content read at once — books and full codebases" },
      { provider: "Kimi", tier: "Moonshot AI", strength: "Purpose-built — multiple papers, cross-document Q&A" },
      { provider: "Claude Sonnet/Opus", tier: "Anthropic", strength: "Careful, nuanced interpretation of long documents" },
      { provider: "MiniMax", tier: "Minimax", strength: "Batch transcripts and long media content archives" },
      { provider: "GPT-4o", tier: "OpenAI", strength: "Connecting information across multiple source documents" },
    ],
    tips: [
      "Short documents (under 50 pages): any major model works",
      "Very long documents (200+ pages): Gemini Pro or Kimi",
      "Multilingual research documents: Qwen for Asian languages",
    ],
  },
  {
    id: "multilingual",
    title: "Multilingual & Global Audiences",
    subtitle: "Which model works best in your language?",
    durationInFrames: 540,
    rows: [
      { provider: "Qwen / Kimi", tier: "Alibaba / Moonshot AI", strength: "Chinese — strongest native understanding and output" },
      { provider: "Qwen", tier: "Alibaba", strength: "Japanese and Korean — natively optimized" },
      { provider: "GPT-4o / Qwen", tier: "OpenAI / Alibaba", strength: "Arabic — both handle right-to-left text well" },
      { provider: "All frontier models", tier: "Any provider", strength: "Spanish, French, German — all perform comparably" },
      { provider: "Gemini / GPT-4o", tier: "Google / OpenAI", strength: "Hindi, Bengali, Swahili — improving; always test" },
    ],
    tips: [
      "Chinese, Japanese, or Korean: start with Qwen",
      "Arabic: test Qwen and GPT-4o, validate with a native speaker",
      "European languages: pick based on your other task requirements",
    ],
  },
];

export const TOTAL_FRAMES =
  360 + // Scene 1 Hook
  450 + // Scene 2 Framework
  750 + // Scene 3 OpenAI
  750 + // Scene 4 Claude
  750 + // Scene 5 Gemini
  600 + // Scene 6 Qwen
  600 + // Scene 7 Kimi
  600 + // Scene 8 Minimax
  540 + // Scene 9 Nvidia
  450 + // Scene 10 Xiaomi
  750 + // Scene 11 Writing
  750 + // Scene 12 Coding
  660 + // Scene 13 Research
  540 + // Scene 14 Multilingual
  540 + // Scene 15 Budget
  600 + // Scene 16 Decision Map
  360;  // Scene 17 Conclusion
// Total: 10,050 frames ≈ 5 min 35 sec at 30 fps
