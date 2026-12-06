import { z } from "zod" //could use lib for type inference of json data 

let base_url: string = "https://pokeapi.co/api/v2"

export type Location = {
id: number,
name: string
}

export type ShallowLocations = {
areas: string[]
}

export async function getlocation(): Promise<Location | undefined>{
return undefined
} 

export async function getShallowLocations(): Promise<ShallowLocations>{
let limit: number = 20 
let page: number = 0;
let offset: number = page * limit;

let url: string = `https://pokeapi.co/api/v2/location-area?offset=${offset}&limit=${20}`



const response = await fetch(url, {
    method: "GET"
})
    
const data = await response.json()

return JSON.parse(data) as ShallowLocations


}