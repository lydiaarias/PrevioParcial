import axios from "axios"

/*axios.get('https://rickandmortyapi.com/api/character/2').then((res) =>{
    console.log(res.data); 
})*/

const getCharacter = async (id: number)=> {
    const personaje = await axios.get("https://rickandmortyapi.com/api/character/" + id); 

    return personaje.data; 
}

/*const Morty = await (getCharacter(2)); 

console.log(Morty.name); */

//await para el codigo hasta que llega la promesa
//es lo mismo que usar .then 

const getCharacterTheRightWay = async (id: number) =>{
    try{
        const res = await axios.get("https://rickandmortyapi.com/api/character/" + id); 
        return res.data; 
    }
    catch(error){
        if(axios.isAxiosError(error)){
            console.log("Axis error: "+ error.message); 
        }
        else
        {
            console.log("Error: " + error); 
        }
    }
}; 

const personaje = await getCharacterTheRightWay(1); 

console.log(personaje); 

//Varias promesas

const getCharacters = async (ids: number[])=> {
    /*ids.forEach(async (x) => {
        console.log(await getCharacter(x)); 
    }); */

    //Lo mismo que lo de arriba para entenderlo
    console.log(await getCharacter(ids[0]!)); 
    console.log(await getCharacter(ids[1]!));
    console.log(await getCharacter(ids[2]!));
};

//getCharacters([1, 2, 3]); 

const getMultipleCharacter = async (ids: number[]) =>{
    const promesas = ids.map(async (elem) =>{
        const arrayDePromesas = axios.get(
            "https://rickandmortyapi.com/api/character/" + elem
        ); 
        const arrayDePromesas1 = (
            await axios.get(`https://rickandmortyapi.com/api/character/ $(elem)`)
        ).data; 
        return arrayDePromesas1; 
    
    }); 
    const responses = await Promise.all(promesas); 
    console.log(responses); 
}; 

getMultipleCharacter([4, 5, 6]); 


const getCharacterSafe = async (ids: number[]) =>{
    const promesas = ids.map(
    async(elem) =>
    (await axios.get(`https://rickandmortyapi.com/api/character/ ${elem}`))
    .data
    ); 
    
    const results = await Promise.allSettled(promesas); 

    results.forEach((elem) =>{
        if(elem.status == "fullfilled"){
            console.log(elem.value); 
        }
        else{
            console.log(elem.status, "Error"); 
        }
    }); 
}