import { createInterface } from 'node:readline';
import { on, EventEmitter } from 'node:events';
import process from 'node:process';

import {initState} from './state.js'
import {CLICommand} from './state.js'
import { getShallowLocations } from './poke.js'

export function cleanInput(input: string): string[]{
    return input
    .toLowerCase()
    .trim()
    .split(" ")
    .filter((word) => word !== "");
}


export function commandExit(){
    console.log("Closing the Pokedex... Goodbye!")
    process.exit(0)
}

export function commandHelp(){
    console.log('Welcome to the Pokedex!') 
    console.log("Usage:")

    let command = getCommands()
    for(const [key,value] of Object.entries(command)){
        console.log(`${key}: ${value.description}`)
    }
}

export function getCommands(): Record<string, CLICommand> {
  
    return {
    exit: {
      name: "exit",
      description: "Exit the Pokedex",
      callback: commandExit,
    },
   
    help:{
        name: "help",
        description: "Displays a help message",
        callback: commandHelp
    }, 
     map: {
            name:"map",
            description: "Returns pokemon location areas",
            callback: getShallowLocations
        }
  };
}
let state = initState()

export function startREPL(){
const ee = new EventEmitter()

const rl = state.rl


rl.prompt()

rl.on('line', (input) => {
    let ot = cleanInput(input)
    let command = state.tem   
    
        for(const [key,value] of Object.entries(command)){
           if(ot[0] == value.name){
              if(value.name == 'exit'){
                commandExit()
              }

              if(value.name == 'help'){
                commandHelp()
              }
             
              if(value.name == 'map'){
                 getShallowLocations()
              }
              else {
                console.log("Unknown command")
              }
           }
           
        }

    if(ot == null){
        rl.prompt()
    }
    
   
    rl.prompt()
})
}