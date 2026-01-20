import { initState, State } from "./state.js";

export function startREPL(state: State) {
  state.readline.prompt();
  state.readline.on('line', async (line: string) => {
    const words = cleanInput(line);
    if (words.length > 0) {
      const commands = state.commands;
      const command = commands[words[0]]
      if (command === undefined) {
        console.log("Unknown command");
      } else {
        try {
          await command.callback(state, ...words.slice(1));
        } catch (err) {
          if (err instanceof Error) {
            console.log(err.message);
          } else {
            console.log(err);
          }
        }
      }
    }
    state.readline.prompt();
  }); 
}

export function cleanInput(input: string): string[] {
  const cleaned:string[] = [];
  const trimmed = input.trim();
  const words = trimmed.split(" ");
  for (const word of words) {
    if (word.length == 0) {
      continue;
    }
    cleaned.push(word.toLocaleLowerCase());
  }
  return cleaned;
}
