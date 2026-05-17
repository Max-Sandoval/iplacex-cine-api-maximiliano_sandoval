import express from "express";
import cors from "cors";

import client from "./src/common/db.js";

import peliculaRoutes from "./src/pelicula/routes.js";
import actorRoutes from "./src/actor/routes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("Bienvenido al cine Iplacex");
});

app.use("/api", peliculaRoutes);
app.use("/api", actorRoutes);

const PORT = 3000;

client.connect()
    .then(() => {

        console.log("Conexión a MongoDB correcta");

        app.listen(PORT, () => {
            console.log("Servidor ejecutándose en puerto " + PORT);
        });

    })
    .catch((error) => {

        console.log("Error de conexión");
        console.log(error);

    });