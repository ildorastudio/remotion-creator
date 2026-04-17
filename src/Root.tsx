import React from "react";
import { Composition } from "remotion";
import { templateRegistry } from "./lib/templates/registry";
import { DEFAULTS } from "./lib/templates/defaults";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {templateRegistry.map((template) => {
        const isPortrait = template.width <= template.height;
        return (
          <React.Fragment key={template.id}>
            <Composition
              id={template.id}
              component={template.component}
              durationInFrames={DEFAULTS.durationInFrames}
              fps={template.fps}
              width={template.width}
              height={template.height}
              defaultProps={template.defaultProps}
              schema={template.schema}
              calculateMetadata={({ props }) => ({
                durationInFrames: template.calculateDuration?.(props) ?? DEFAULTS.durationInFrames,
              })}
            />
            {!isPortrait && (
              <Composition
                id={`${template.id}-portrait`}
                component={template.component}
                durationInFrames={DEFAULTS.durationInFrames}
                fps={template.fps}
                width={DEFAULTS.portrait.width}
                height={DEFAULTS.portrait.height}
                defaultProps={template.defaultProps}
                schema={template.schema}
                calculateMetadata={({ props }) => ({
                  durationInFrames: template.calculateDuration?.(props) ?? DEFAULTS.durationInFrames,
                })}
              />
            )}
          </React.Fragment>
        );
      })}
    </>
  );
};
