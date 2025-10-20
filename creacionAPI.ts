import express from 'express'
import cors from 'cors'

type Calle = {
    numero: number,
    streetName: string,
    floor: number
}

type Person = {
    id: string,
    name: string,
    age: number
    email: string
    address: Calle
}

let Personas: Person[] = [
    {
        id: "1",
        name: "Lydia",
        age: 22,
        email: "lydia@example.com",
        address: {
            numero: 123,
            streetName: "Main St",
            floor: 2
        }
    },
    {
        id: "2",
        name: "Juan",
        age: 30,
        email: "juan@example.com",
        address: {
            numero: 456,
            streetName: "Second St",
            floor: 1
        }   
    }
]; 

const app = express(); 
const port = 3000;

app.use(cors()); 
app.use(express.json());

//GET: da informacion
//POST: crea informacion
//PUT: actualiza informacion
//DELETE: borra informacion 

app.get("/", (reg, res) => {
    res.send("Okey, te has conectado"); 
});

app.get("/personas", (req, res) => {
    res.json(Personas);
});

app.post("/personas", (req, res) => {
    const nameNewUser = req.body.name;
    const newUser: Person = {
        id: Date.now().toString(),
        ...req.body
    };  
    Personas.push(newUser);
    res.status(201).json(newUser); 
}); 

app.put("/personas/:id", (req, res) => {
    const id = req.params.id; 
    const personasNuevas = Personas.map((persona) => {
        return persona.id === id ? {...persona, ...req.body} : persona
    });
    Personas = personasNuevas;
    res.json({message: "Persona actualizada"});
}); 

app.delete("/personas/:id", (req, res) => {
    try{
        const id = req.params.id;
        const personasSinLaEliminada = Personas.filter(p=>!(p.id===id)); 
        Personas = personasSinLaEliminada;
        res.json({message: "Persona eliminada correctamente"});
    }
    catch(error)
    {
        res.status(404).json({message: "Error al eliminar la persona"});
    }
}); 

app.listen(port, () => {
    console.log("Server started at: "+ port);
});

