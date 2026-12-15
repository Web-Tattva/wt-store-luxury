export const COLOR_PRESET_NAMES = ["champagne", "emerald", "obsidian"] as const;
export type ColorPresetName = (typeof COLOR_PRESET_NAMES)[number];
