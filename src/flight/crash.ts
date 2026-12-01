import { BurntPizzaError } from "@cocycles/slice.oven";

/** What the drone does when pickup fails. */
export function onPickupError(error: unknown): "return-to-base" | "retry" {
  // a burnt pizza is not worth delivering, and not worth retrying
  if (error instanceof BurntPizzaError) return "return-to-base";
  return "retry";
}
