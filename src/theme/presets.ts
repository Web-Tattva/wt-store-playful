export const COLOR_PRESET_NAMES = ["tangerine", "berry", "meadow"] as const;
export type ColorPresetName = (typeof COLOR_PRESET_NAMES)[number];
