import { style } from "@vanilla-extract/css";
import { helpText as sharedHelpText } from "./generation_settings_panel.css";

export const helpText = style([sharedHelpText, { gridColumn: "1 / -1" }]);
