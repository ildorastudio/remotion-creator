import { helloWorldMetadata as metadata0 } from "../../compositions/01-hello-world/metadata";
import { textAnimationsMetadata as metadata1 } from "../../compositions/02-text-animations/metadata";
import { sceneSlideshowMetadata as metadata2 } from "../../compositions/03-scene-slideshow/metadata";
import { socialPostMetadata as metadata3 } from "../../compositions/04-social-post/metadata";
import { audioVisualizerMetadata as metadata4 } from "../../compositions/05-audio-visualizer/metadata";
import { creativeIntroMetadata as metadata5 } from "../../compositions/06-creative-intro/metadata";
import { aiReportCardMetadata as metadata6 } from "../../compositions/07-ai-report-card/metadata";
import { neuralNetworkMetadata as metadata7 } from "../../compositions/08-neural-network/metadata";
import { releaseChangelogMetadata as metadata8 } from "../../compositions/09-release-changelog/metadata";
import { podcastIntroMetadata as metadata9 } from "../../compositions/10-podcast-intro/metadata";
import { devMetricsMetadata as metadata10 } from "../../compositions/11-dev-metrics/metadata";
import { modelComparisonMetadata as metadata11 } from "../../compositions/12-model-comparison/metadata";
import { cinematicRevealMetadata as metadata12 } from "../../compositions/13-cinematic-reveal/metadata";
import { liveChartMetadata as metadata13 } from "../../compositions/14-live-chart/metadata";
import { glitchRevealMetadata as metadata14 } from "../../compositions/15-glitch-reveal/metadata";
import { isometricCityMetadata as metadata15 } from "../../compositions/16-isometric-city/metadata";
import { kineticTypeMetadata as metadata16 } from "../../compositions/17-kinetic-type/metadata";
import { llmComparisonMetadata as metadata17 } from "../../compositions/18-llm-comparison/metadata";
import { TemplateDefinition } from "./types";

export const templateRegistry: TemplateDefinition<any>[] = [
  metadata0,
  metadata1,
  metadata2,
  metadata3,
  metadata4,
  metadata5,
  metadata6,
  metadata7,
  metadata8,
  metadata9,
  metadata10,
  metadata11,
  metadata12,
  metadata13,
  metadata14,
  metadata15,
  metadata16,
  metadata17,
];


export const getTemplateById = (id: string) => {
  return templateRegistry.find((t) => t.id === id);
};
