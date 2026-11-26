# 🚁 slice-drone

The delivery drone that flies [Slice Systems](https://github.com/Cocycles/slice-kitchen)' pizzas to your door.

We're the delivery team. We build on the kitchen team's packages (`@slice/oven`, `@slice/dough`,
`@slice/toppings`), and we don't review their pull requests. We usually find out about their changes when
something stops flying.

```
src/index.ts     deliver(order): one delivery, start to finish
src/flight/
├── pickup.ts    lands on the kitchen roof, bakes, takes off      uses bake()
├── crash.ts     what to do when pickup fails                     catches BurntPizzaError
├── balance.ts   trims the rotors for each topping's weight       switch (topping) { … }
└── route.ts     how long until the pizza is too cold             reads HotPizza
```

## Why this repo exists

It's the other half of the [bitx](https://www.npmjs.com/package/@cocycles/bitx) demo in
[slice-kitchen](https://github.com/Cocycles/slice-kitchen). When the kitchen opens a pull request, bitx reads
this repository (read-only: nothing installed, built or written here) and reports what the change does to our
code, file by file:

```sh
# from slice-kitchen, on a branch
bitx impact --offline --repo https://github.com/Cocycles/slice-drone
```

On the kitchen's "Add pineapple 🍍" pull request:

- `src/flight/pickup.ts` **breaks**: it calls `bake(pizza)`, and `bake` now requires a `temperature`
- `src/flight/crash.ts` **breaks**: it catches `BurntPizzaError`, which was renamed
- `src/flight/balance.ts` **to review**: its `switch` has no case for pineapple
- `src/flight/route.ts` is **safe**: it only reads `HotPizza`, which didn't change

We'd rather hear that in their pull request than from a drone hovering sideways over someone's house.

> **Note:** the `@slice/*` packages live in [slice-kitchen](https://github.com/Cocycles/slice-kitchen) and
> aren't published to npm, so `bitx status` here lists them as missing packages. bitx doesn't need them
> installed: `--repo` reads this code as it is.
