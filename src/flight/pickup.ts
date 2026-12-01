import { knead, rest } from "@cocycles/slice.dough";
import { bake, type HotPizza } from "@cocycles/slice.oven";
import type { Topping } from "@cocycles/slice.toppings";

export interface Order {
  id: string;
  toppings: Topping[];
}

/** The drone lands on the kitchen roof, the oven bakes, the drone takes off. */
export function pickup(order: Order): HotPizza {
  return bake({ dough: rest(knead(250)), toppings: order.toppings });
}
