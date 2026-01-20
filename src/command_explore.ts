import { State } from "./state";

export async function commandExplore(state: State, ...args: string[]) {
    if (args.length == 0) {
        throw new Error("missing location area: {name or id}")
    }
    const location = await state.pokeAPI.fetchLocation(args[0]);
    console.log(`Exploring ${location.name}...`);
    if (location.pokemon_encounters.length == 0) {
        console.log("There are no Pokemon here.");
    } else {
        console.log("Found Pokemon:");
        for (const encounter of location.pokemon_encounters) {
            const pokemon = encounter.pokemon;
            const id = pokemon.url.slice(34, -1);
            console.log(`[${id}]  ${pokemon.name}  ${state.pokedex[pokemon.name] !== undefined ? "[caught]" : ""}`);
        }
    }
}
