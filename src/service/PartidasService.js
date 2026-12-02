import { Router } from "express";

const PartidasRouter = Router();

const partidas = [
    {
        id: 1,
        jugador: "Carlos",
        numeroSecreto: 7,
        intentos: 0,
        estado: "EN_CURSO",
        ganado: false
    },
    {
        id: 2,
        jugador: "Ana",
        numeroSecreto: 3,
        intentos: 2,
        estado: "FINALIZADA",
        ganado: true
    }
];

let ultimoId = 2;

PartidasRouter.post("/", (req, res) => {
    const { jugador } = req.body;

    if (!jugador) {
        jugador = jugador.trim()
        return res.status(400).json({ error: "El nombre del jugador es obligatorio" });
    }

    ultimoId++;
    const num = Math.floor(Math.random() * 10) + 1;

    const nuevaPartida = {
        id: ultimoId,
        jugador: jugador,
        numeroSecreto: num,
        intentos: 0,
        estado: "EN_CURSO",
        ganado: false
    };
    
    partidas.push(nuevaPartida);
    return res.status(201).json(nuevaPartida);
});

PartidasRouter.get("/", (req, res) => {
    return res.status(200).json(partidas);
});

PartidasRouter.patch("/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const { numero } = req.body;

    if (isNaN(id)) {
        return res.status(400).json({ error: "El ID debe ser un numero valido" });
    }

    if (typeof numero !== "number" || isNaN(numero) || numero < 1 || numero > 10) {
        return res.status(400).json({ error: "Debes enviar un numero valido entre 1 y 10" });
    }

    const partida = partidas.find(p => p.id === id);

    if (!partida) {
        return res.status(404).json({ error: "Partida no encontrada" });
    }

    if (partida.estado === "FINALIZADA") {
        return res.status(400).json({ error: "Esta partida ya esta finalizada" });
    }

    partida.intentos++;

    if (numero < partida.numeroSecreto) {
        return res.status(200).json({
            mensaje: "El número secreto es mayor",
            intentos: partida.intentos,
            estado: partida.estado
        });
    }

    if (numero > partida.numeroSecreto) {
        return res.status(200).json({
            mensaje: "El número secreto es menor",
            intentos: partida.intentos,
            estado: partida.estado
        });
    }

    partida.estado = "FINALIZADA";
    partida.ganado = true;

    return res.status(200).json({
        mensaje: "Felicidades, adivinaste el numero secreto",
        partida
    });
});

export default PartidasRouter;