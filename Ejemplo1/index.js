const express = require('express'); //Importa el módulo express
const app = express(); //Crea una instancia de la aplicación Express.
const port = 3000; //Define el número de puerto en el que el servidor va a escuchar conexiones.
const cors = require('cors');//permite ir a un servidor que no se encuentre en el mismo equipo???
const rutaProductos = require("./routes/routes");
const rutaMaquina = require("./routes/rMaquinas");

app.listen(port, () => {
    console.log(`Servidor escuchando en http://localhost:${port}`);
}); //Inicia el servidor.

app.use(express.json()); // Este middleware le dice a Express que debe interpretar automáticamente
                        // el cuerpo de las solicitudes en formato JSON.
app.use(cors());

//servir archivos estaticos  donde e
app.use(express.static('vista'))

app.use("/producto",rutaProductos);//los endpoints comienzan a partir de /... /productos ..../pedidos..., etc
app.use("/maquina",rutaMaquina);