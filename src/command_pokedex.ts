import { State } from "./state";

export async function commandPokedex(state: State) {
    if (Object.keys(state.pokedex).length == 0) {
        console.log("Your pokedex is empty!");
        return;
    }
    for (const[key, pokemon] of Object.entries(state.pokedex)) {
        if (/^-?\d+(\.\d+)?$/.test(key)) {
            continue;
        }
       console.log(` - [${pokemon.id}] ${pokemon.name}`);
    }
}