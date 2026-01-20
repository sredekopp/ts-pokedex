import { State } from "./state";

export async function commandMap(state: State) {
    const locations = await state.pokeAPI.fetchLocations(state.nextLocationURL);
    state.prevLocationURL = locations.previous;
    state.nextLocationURL = locations.next;
    for (const location of locations.results) {
        formatLocationArea(location);
    }
}

export async function commandMapb(state: State) {
    if (!state.prevLocationURL) {
        console.log("you're on the first page")
        return;
    }
    const locations = await state.pokeAPI.fetchLocations(state.prevLocationURL);
    state.prevLocationURL = locations.previous;
    state.nextLocationURL = locations.next;
    for (const location of locations.results) {
        formatLocationArea(location);
    }}

function formatLocationArea(location: {name: string; url: string;}) {
    const id = location.url.slice(40, -1);
    console.log(`[${id}]  ${location.name}`);
}