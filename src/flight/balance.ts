import type { Topping } from "@cocycles/slice.toppings";

/**
 * How far a topping shifts the drone's center of mass, in grams per slice.
 * The flight controller trims the rotors by this much, or the drone tilts.
 */
export function balanceOffset(topping: Topping): number {
  switch (topping) {
    case "cheese":
      return 30;
    case "basil":
      return 1;
    case "mushroom":
      return 12;
  }
}

export function trim(toppings: Topping[]): number {
  return toppings.reduce((grams, topping) => grams + balanceOffset(topping), 0);
}
