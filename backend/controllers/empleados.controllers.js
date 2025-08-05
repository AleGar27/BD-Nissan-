import{ModeloEmpleados, ModeloDesempleados} from "../models/empleados.models.js";

ModeloEmpleados.create({
    name:"Laura",
    edad:23,
    sueldo: 15000
},
{
    name:"Raul",
    edad:25,
    sueldo:12000
})

ModeloDesempleados.create({
    name:"Toño",
    edad:28,
    sueldo:20000
})
export const test = ()=>{
    console.log("funcion para llamar al controlador desde app.js")
}

