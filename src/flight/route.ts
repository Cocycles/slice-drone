import type { HotPizza } from "@cocycles/slice.oven";

const COOLING_PER_MINUTE = 4;

/** Minutes left before the pizza is too cold to be worth landing. */
export function minutesUntilCold(pizza: HotPizza, now = new Date()): number {
  const elapsed = (now.getTime() - pizza.bakedAt.getTime()) / 60_000;
  return Math.max(0, (pizza.celsius - 60) / COOLING_PER_MINUTE - elapsed);
}
