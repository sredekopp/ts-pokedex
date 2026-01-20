import { State } from "./state";

export async function commandCatch(state: State, ...args: string[]) {
    if (args.length == 0) {
        throw new Error("missing Pokemon: {name or id}")
    }
    const pokemon = await state.pokeAPI.fetchPokemon(args[0]);
    // Normalize pokemon base_experience values: 1..100
    // Assumes values: 200..608 (according to google)
    const odds = Math.round((pokemon.base_experience - 20) * 99/588 + 1);
    console.log(`Throwing a Pokeball at ${pokemon.name}...`);
    let rand = Math.floor(Math.random() * 100);
    console.log(`Throw was ${rand}: [experience: ${pokemon.base_experience}, odds: ${100 - odds}%]...`);
    if (rand > odds) {
        console.log(`${pokemon.name} was caught!`);
        state.pokedex[pokemon.name] = pokemon;
        state.pokedex[pokemon.id] = pokemon;
    } else {
        console.log(`${pokemon.name} escaped!`);
    }
}
