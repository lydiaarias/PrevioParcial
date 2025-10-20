import axios from "axios"

const promesaRickyMorty = fetch("https://rickandmortyapi.com/api/character/1"); 

promesaRickyMorty
.then((response) =>{
    const data = response.json(); 
    data.then((character) =>{
        console.log(character); 
    }); 
})
.catch((error) =>{
    console.log("Error en la peticion", error); 
})
.finally(() =>{
    console.log("Felicidades has conseguido un personaje o no"); 
}); 


axios.get("https://rickandmortyapi.com/api/character/1").then((response) =>{
    console.log(response.data); 
}); 

type query = {
    query: string,
    value: string
}



const funcionPersonajes = axios.get("https://rickandmortyapi.com/api/character/")
.then ((response)=>{
    const personajes = response.data.results;
    console.log(personajes);
})
.catch((error) => {
    console.log("Error al obtener los personajes:", error);
}); 

const filtrarPersonajes = (name: string,status:string,gender:string) => {
    const array:query[]=[];
    if(name){
        array.push({query:"name", value:name});
    }
    if(status){
        array.push({query: "status", value: status}); 
    }
    if(gender){
        array.push({query: "gender",value: gender}); 
    }
}


