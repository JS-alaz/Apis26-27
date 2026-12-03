//ejemplo general de las rutas, tenemos rutas para cada tabla por asi decirlo... productos, empleados, etc...

const express = require('express');
const router = express.Router();

//router.[metodo]('[ruta]', [nombre_funcion]);
router.get('/productos', f_todosProductos);
router.post('/productos', f_NuevoProducto);
router.get('/productos/:nombre', f_DatosProducto);

router.get('/pedidos', f_todosPedidos);

function f_NuevoProducto(req, res) {
    console.log("---Nuevo Producto---");
    console.log(req.body);
}


function f_todosPedidos() {
    console.log("---Pedidos____")
}

                        //siempre necesita de estos dos parametros
function f_todosProductos(req, res){
    console.log("----Productos----", req.query)//tipo de solicitud cantidad=5&color='azul'
    console.log(req.query)
    res.status(400).json({"mns": `Se estàn devolviendo todos los productos `})//respuesta que termina la ejecucion

}

function f_DatosProducto(req, res){
    console.log("----Productos x nombre----", req.params)
    // console.log(res) se debe terminar con res para que no se quede pensando
}

//como hago para recordar en lo que voy????


module.exports = router;
