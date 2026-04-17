import { TemplateDefinition } from "../../lib/templates/types";
import { DEFAULTS } from "../../lib/templates/defaults";
import { NeuralNetwork } from "./NeuralNetwork";
import { NeuralNetworkProps, NeuralNetworkSchema } from "./schema";

export const neuralNetworkMetadata: TemplateDefinition<NeuralNetworkProps> = {
  id: "08-neural-network",
  version: "1.0.0",
  category: "data-viz",
  title: "Neural Network",
  description: "An animated neural network diagram using spring and interpolate for fluid activation pulses.",
  width: DEFAULTS.landscape.width,
  height: DEFAULTS.landscape.height,
  fps: DEFAULTS.fps,
  schema: NeuralNetworkSchema,
  defaultProps: {
    title: "Deep Learning",
    subtitle: "Information flows forward",
    layers: [
      { label: "Input", nodes: 4 },
      { label: "Hidden", nodes: 6 },
      { label: "Hidden", nodes: 5 },
      { label: "Output", nodes: 3 },
    ],
    theme: {
      backgroundColor: "#050510",
      nodeColor: "#1e1b4b",
      connectionColor: "#4338ca",
      activeColor: "#818cf8",
      textColor: "#e0e7ff",
    },
  },
  component: NeuralNetwork,
};
