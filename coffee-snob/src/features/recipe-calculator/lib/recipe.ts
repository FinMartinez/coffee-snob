export const BREW_RATIOS = [15, 16, 17] as const;

export type BrewRatio = (typeof BREW_RATIOS)[number];

export function calculateCoffeeGrams(
  waterMilliliters: number,
  ratio: BrewRatio,
): number | null {
  if (
    !Number.isFinite(waterMilliliters) ||
    waterMilliliters < 100 ||
    waterMilliliters > 1000
  ) {
    return null;
  }

  return waterMilliliters / ratio;
}
