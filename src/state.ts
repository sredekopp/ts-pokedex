import { createInterface, type Interface } from "readline";
import { commandExit } from "./command_exit.js";
import { commandHelp } from "./command_help.js";
import { PokeAPI, Pokemon } from "./pokeapi.js";
import { commandMap, commandMapb } from "./command_map.js";
import { commandExplore } from "./command_explore.js";
import { commandCatch } from "./command_catch.js";
import { commandInspect } from "./command_inspect.js";
import { commandPokedex } from "./command_pokedex.js";

export class State {
    readline: Interface;
    commands: Record<string, CLICommand>;

    pokeAPI: PokeAPI;
    prevLocationURL: string | null;
    nextLocationURL: string | null;

    pokedex: Record<string | number, Pokemon>;
    
    constructor(readline: Interface, commands: Record<string, CLICommand>) {
        this.readline = readline;
        this.commands = commands;
        this.pokeAPI = new PokeAPI();
        this.prevLocationURL = null;
        this.nextLocationURL = null;
        this.pokedex = {};
    }
}

export type CLICommand = {
  name: string;
  description: string;
  callback: (state: State, ...args: string[]) => Promise<void>;
};

export function initState(): State {
    return new State(
        createInterface({
            input: process.stdin,
            output: process.stdout,
            prompt: "pokedex >",
        }),
        getCommands()
    );
}

function getCommands(): Record<string, CLICommand> {
  return {
    help: {
      name: "help",
      description: "Prints the available pokedex commands",
      callback: commandHelp,
    },
    map: {
      name: "map",
      description: "Fetch the next page of location areas",
      callback: commandMap,
    },
    mapb: {
      name: "mapb",
      description: "Fetch the previous page of location areas",
      callback: commandMapb,
    },
    explore: {
      name: "explore {id or name}",
      description: "Explore location location area (name or id)",
      callback: commandExplore,
    },
    catch: {
      name: "catch {id or name}",
      description: "Try to catch a pokeman (name or id)",
      callback: commandCatch,
    },
    inspect: {
      name: "inspect {id or name}",
      description: "Inspect a pokeman in your pokedex (name or id)",
      callback: commandInspect,
    },
    pokedex: {
      name: "pokedex",
      description: "View the contents of your pokedex",
      callback: commandPokedex,
    },
    exit: {
      name: "exit",
      description: "Exits the pokedex",
      callback: commandExit,
    },
  };
}
