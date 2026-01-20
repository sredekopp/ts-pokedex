import { State } from "./state";

export async function commandInspect(state: State, ...args: string[]) {
    if (args.length == 0) {
        throw new Error("missing Pokemon: {name or id}")
    }
    const pokemon = state.pokedex[args[0]];
    if (pokemon === undefined) {
        console.log(`you have not caught that pokemon`);
        return;
    }
    console.log(`Name: ${pokemon.name}`);
    console.log(`Height: ${pokemon.height}`);
    console.log(`Weight: ${pokemon.weight}`);
    console.log(`Stats:`);
    for (const stat of pokemon.stats) {
        console.log(`  - ${stat.stat.name}: ${stat.base_stat}`);
    }
    console.log(`Types:`);
    for (const type of pokemon.types) {
        console.log(`  - ${type.type.name}`);
    }
/*
Name: pidgey
Height: 3
Weight: 18
Stats:
  -hp: 40
  -attack: 45
  -defense: 40
  -special-attack: 35
  -special-defense: 35
  -speed: 56
Types:
  - normal
  - flying
*/
}
