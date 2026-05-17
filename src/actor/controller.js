import { ObjectId } from "mongodb";
import client from "../common/db.js";

const actorCollection = client
    .db("cine-db")
    .collection("actores");

const peliculaCollection = client
    .db("cine-db")
    .collection("peliculas");

export const handleInsertActorRequest = async (req, res) => {

    const pelicula = await peliculaCollection.findOne({
        nombre: req.body.nombrePelicula
    });

    if (!pelicula) {

        return res.status(404).json({
            mensaje: "Película no encontrada"
        });
    }

    const actor = {
        idPelicula: pelicula._id.toString(),
        nombre: req.body.nombre,
        edad: req.body.edad,
        estaRetirado: req.body.estaRetirado,
        premios: req.body.premios
    };

    actorCollection.insertOne(actor)
        .then((result) => {
            res.status(201).json(result);
        })
        .catch((error) => {
            res.status(500).json(error);
        });
};

export const handleGetActoresRequest = async (req, res) => {

    actorCollection.find({}).toArray()
        .then((result) => {
            res.status(200).json(result);
        })
        .catch((error) => {
            res.status(500).json(error);
        });
};

export const handleGetActorByIdRequest = async (req, res) => {

    try {

        const id = new ObjectId(req.params.id);

        actorCollection.findOne({ _id: id })
            .then((result) => {

                if (!result) {

                    return res.status(404).json({
                        mensaje: "Actor no encontrado"
                    });
                }

                res.status(200).json(result);
            })
            .catch((error) => {
                res.status(500).json(error);
            });

    } catch {

        res.status(400).json({
            mensaje: "Id mal formado"
        });
    }
};

export const handleGetActoresByPeliculaRequest = async (req, res) => {

    actorCollection.find({
        idPelicula: req.params.pelicula
    }).toArray()
        .then((result) => {
            res.status(200).json(result);
        })
        .catch((error) => {
            res.status(500).json(error);
        });
};