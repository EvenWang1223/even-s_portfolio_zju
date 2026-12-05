import themeSource from "../config/theme.jsonc?raw";
import { parseConfig } from "./utils/parseConfig";

const theme = parseConfig(themeSource, "config/theme.jsonc", true);

export function applyTheme() {
  Object.entries(theme).forEach(([name, value]) => {
    if (value) document.documentElement.style.setProperty(name, value);
  });
}