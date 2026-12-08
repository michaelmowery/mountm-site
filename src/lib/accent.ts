// Each project's own color, taken from its icon.
export const accent: Record<string, string> = {
  'pairody': '#FF6A55', 'noodlit': '#243355', 'meander-me': '#645D9C', 'thetown-buzz': '#1F4E6E',
  'telluride-buzz': '#2E78B0', 'telluride-solitaire': '#0B5D3B', 'telluride-cards': '#9A6B2F',
  'photofetch': '#2F6BFF', 'alpen-schatz': '#B23A3A', 'michael-mowery-media': '#1C2A44',
  'telluride-tech': '#2B4C8C', 'colorado-cards': '#6B7A3A',
};
export const accentFor = (id: string) => accent[id] || '#4A515E';
