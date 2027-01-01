const maquinas =  require('../Data/ejercicio.json')

//aca van las cunfiones que estan en router
function f_nombre(req, res) {
    res.json({"nombre": maquina.Maquina.Nombre});
}

function f_inventario(req, res) {
    res.json({"Inventario": maquina.Maquina.Configuracion.Inventario});
}

function f_mPagos(req, res) {//me queme como recorrer un objeto???
    const pagos = maquina.Maquina.Configuracion.pago;

    console.log(pagos);
    let pagosTrue = {}

    for(let key in pagos){
        if(pagos[key].Habilitado){//cuando no conocemos directamente el nombre de la propiedad, si conocemos el nombre d ela propiedad pagos.efectivo
            pagosTrue[key] = pagos[key];
        }
    }
    res.send(pagosTrue);
}

function f_monedas(req, res) {
    if(maquina.Maquina.Configuracion.pago.efectivo.Habilitado){
        res.send({"Monedas Aceptadas :": maquina.Maquina.Configuracion.pago.efectivo.monedas_aceptadas})

    }else{
        res.status(404).send({"Monedas Aceptadas :": "No habilitado"})
    }
}

function f_nuevoProducto(req, res) {//se reciben desde le body
    //en el body llegan el producto en el body como si fuera un parametro
    const nP = req.body
    maquina.Maquina.Configuracion.Inventario = [...maquina.Maquina.Configuracion.Inventario, nP];

    res.status(200).json({Mensaje: "Producto agregado"})//se debe terminar par aque no se quede pensando

}

function f_nuevoProducto(req, res) {//se reciben desde le body
    //en el body llegan el producto en el body como si fuera un parametro
    const nP = req.body
    maquina.Maquina.Configuracion.Inventario = [...maquina.Maquina.Configuracion.Inventario, nP];

    res.status(200).json({Mensaje: "Producto agregado"})//se debe terminar par aque no se quede pensando

}

function f_modificarEstado(req, res) {
    let modoPago = req.params.pago
    let habilitar = req.body.Habilitado;

    maquina.Maquina.Configuracion.pago[modoPago].Habilitado = habilitar;
    res.status(200).json({Mensaje: "Pago modificado"})
}

function f_eliminarProducto(req, res) {
    let codigo = req.body.codigo
    //console.log(maquina.Maquina.Configuracion.Inventario)
    let encontrado = false

    for(let i = 0; i < maquina.Maquina.Configuracion.Inventario.length; i++ ){
        if(maquina.Maquina.Configuracion.Inventario[i].producto.codigo == codigo){
           maquina.Maquina.Configuracion.Inventario.splice(i,1);
           encontrado = true
            res.status(200).send({Mensaje: "Eliminado"})
        }
    }
    if (!encontrado){
        res.send("No se encuentra el producto")
    }
}

function f_actualziar(req, res) {
    let obj = req.body

    res.send("modificado")
}

module.exports = {
    f_actualziar,
    f_eliminarProducto,
    f_inventario,
    f_mPagos,
    f_modificarEstado,
    f_monedas,
    f_nombre,
    f_nuevoProducto
}
