import express from 'express';
import cors from 'cors';
import axios from 'axios';

type Team = {
    id: number,
    name: string,
    city: string,
    titles: number
}

let teams: Team[] = [
    {
        id: 1,
        name: "Lakers",
        city: "Los Angeles",
        titles: 17
    },
    {
        id: 2,
        name: "Celtics",
        city: "Boston",
        titles: 17
    }
];

const app = express();
const port = 3000;

app.use(cors()); 
app.use(express.json());

app.get("/teams", (req, res) => {
    res.json(teams);
});

//Mostrar un equipo por su ID
//Buscar por ID. Si no existe, devolver 404 con { message: "Equipo no encontrado" }.
app.get("/teams/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const team = teams.find(t => t.id === id);
    if (team) {
        res.json(team);
    } else {
        res.status(404).json({ message: "Equipo no encontrado" });
    }
});


//Crear un nuevo equipo
//Recibir name, city y titles en el body. Generar un id nuevo y añadirlo al array.
//El id se puede generar simplemente con Date.now() o sumando 1 al último.
app.post("/teams", (req, res) => {
    const { name, city, titles } = req.body;
    const newTeam: Team = {
        id: Date.now(),
        name,
        city,
        titles
    };
    teams.push(newTeam);
    res.status(201).json(newTeam);
});

app.delete("/teams/:id", (req, res) => {
    try{
        const id = req.params.id;
        const EquiposSinEliminado = teams.filter(p=>!(p.id.toString()===id)); 
        teams = EquiposSinEliminado;
        res.json({message: "Equipo eliminado correctamente"});
    }
    catch(error){
        res.status(404).json({message: "Error al eliminar el equipo"});
    }
}); 

app.listen(3000, () => 
    console.log("Servidor en http://localhost:3000")
);


/*const testApi= async (id:number)=>{
    const mostrarequipos= await axios.get("http://localhost:3000/teams");

    const mostratporID = await axios.get("http://localhost:3000/teams/"+id);

    const crearequipo=await axios.post("http://localhost:3000/teams",{id:12, name:"pimpolll",city:"san francismo", titles:7});

    const mostrartrascrear= await axios.get("http://localhost:3000/teams");

    const eliminar= axios.delete("http://localhost:3000/teams/"+id);
    const mostrartraseliminar= await axios.get("http://localhost:3000/teams");

    return {todos:mostrarequipos.data, uno: mostratporID.data, creado:mostrartrascrear.data, eliminado: mostrartraseliminar.data};
}
setTimeout(async () => {
  const resultado = await testApi(1);
  console.log(resultado);
  
}, 1000); */

const testApi= async (id:number)=>{
 /*const mostrarequipos= await axios.get("http://localhost:3000/teams")
 
 

 const mostratporID = await axios.get("http://localhost:3000/teams/"+id)
 
 
 const crearequipo=await axios.post("http://localhost:3000/teams",{id:12, name:"pimpolll",city:"san francismo", titles:7});

 const mostrartrascrear= await axios.get("http://localhost:3000/teams")
   
 const eliminar= axios.delete("http://localhost:3000/teams/"+id);
  const mostrartraseliminar= await axios.get("http://localhost:3000/teams")

return {todos:mostrarequipos.data, uno: mostratporID.data, creado:mostrartrascrear.data, eliminado: mostrartraseliminar.data}  ;
*/
const resultados = await Promise.allSettled([
  axios.get("http://localhost:3000/teams"),                   
  axios.get("http://localhost:3000/teams/" + id),             
  axios.post("http://localhost:3000/teams", {                 
    id: 12,
    name: "pimpolll",
    city: "san francismo",
    titles: 7
  }),
  axios.get("http://localhost:3000/teams"),                   
  axios.delete("http://localhost:3000/teams/" + id),          
  axios.get("http://localhost:3000/teams")                    
]);

return resultados;


}
setTimeout(async () => {
  const resultado = await testApi(1);
  resultado.forEach((n)=>{
    if(n.status === "fulfilled"){
    console.log(n.value.data);
    }else{
        console.log("error"+ n.reason);
    }
  })
  
}, 1000);