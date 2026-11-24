import { onPickupError } from "./flight/crash.ts";
import { pickup, type Order } from "./flight/pickup.ts";
import { minutesUntilCold } from "./flight/route.ts";
import { trim } from "./flight/balance.ts";

export type { Order };

/** One delivery: pick up, trim the rotors, fly while the pizza is still hot. */
export function deliver(order: Order): string {
  try {
    const pizza = pickup(order);
    return `order ${order.id}: rotors trimmed by ${trim(order.toppings)} g, ${Math.floor(minutesUntilCold(pizza))} minutes to deliver`;
  } catch (error) {
    return `order ${order.id}: ${onPickupError(error)}`;
  }
}
