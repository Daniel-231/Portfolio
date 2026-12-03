import type React from "react";

export type Tag = {
  name: string;
  icon: React.ElementType;
  // Single-colour black logos: draw them in the text colour so they stay
  // visible on the dark theme.
  mono?: boolean;
};
