import axios from "axios";


/*Crear una funcion que muestre por pantalla los nombres de los personajes indicados por el id
a través de un array de ids*/

const getCharacter = async (id: number)=> {
    const personaje = await axios.get("https://rickandmortyapi.com/api/character/" + id); 

    return personaje.data; 
}

const getMultipleCharacterName = async (ids: number[]) =>{
    const promesas = ids.map(async (elem) => {
        const arrayDePromesas = axios.get(
            "https://rickandmortyapi.com/api/character/" + elem
        ); 
        const arrayDePromesas1 = (
            await axios.get(`https://rickandmortyapi.com/api/character/ ${elem}`)
        ).data.name; 

        return arrayDePromesas1; 
    }); 
    
    const responses = await Promise.all(promesas); 
    return responses; 
}; 

const Personajes = await getMultipleCharacterName([1, 2, 3]); 

console.log(Personajes); 