import { z } from "zod" //could use lib for type inference of json data 

let base_url: string = "https://pokeapi.co/api/v2"

export type Location = {
id: number,
name: string
}

export const value = z.object({
results: z.array(z.string())
})

export type ShallowLocations = z.infer<typeof value>

export async function getlocation(): Promise<Location | undefined>{
return undefined
} 

export async function getShallowLocations(): Promise<ShallowLocations | null>{
let limit: number = 20; 
let page: number = 0;
let offset: number = page * limit;

let url: string = `https://pokeapi.co/api/v2/location-area/?offset=${offset}&limit=${20}`

try{
const response = await fetch(url, {
    method: "GET"
})
  
if(!response.ok){
    throw new Error(`${response.status}`)
}

const data = await response.json() 

for(let i = 0; i < data.results.length; i++){
    console.log(data.results[i].name)
}

if(data != null){
page + 1
}

return data
} catch(error){
console.log(error)
return null
}

} 

