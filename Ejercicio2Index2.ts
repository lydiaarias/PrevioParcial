/*Crear una funcion que muestre por pantalla los episodios en los que aparece un personaje
indicados por el id usando promise all para asegurarnos que han llegado todos los episodios*/

import axios from "axios";

type Character = {
    id: number,
    name: string, 
    episode: string[]
}; 

type Episode = {
    id: number,
    name: string,
    air_date: string,
    episode: string,
    characters: string[],
    created: string
}

const getCharacter = async (id: number) => {
  const personaje = await axios.get<Character>("https://rickandmortyapi.com/api/character/" + id);
  return personaje.data;
};

const getEpisodesFromCharacter = async (id: number) => {

  const personaje = await getCharacter(id);

  const arrayDePromesas = personaje.episode.map(async (elem:string) => {
    const episodio = await axios.get<Episode>(elem); 

    return episodio.data; 
  }); 

  const episodios = await Promise.all(arrayDePromesas);

  return episodios;
};


const Episodios = await getEpisodesFromCharacter(1); 

console.log(Episodios); 