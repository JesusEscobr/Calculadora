const mongoose = require("mongoose")

const gastosSchema = mongoose.Schema({
    descripcion:{
        type: String,
        required: [true, "Por favor introduce una descripcion"] 
    },
importe:{
        type: Number,
        required: [true, "Por favor introduce el importe"] 
    },    
},
{
        timestamps: true
}) 

module.exports = mongoose.model('Gasto', gastosSchema)