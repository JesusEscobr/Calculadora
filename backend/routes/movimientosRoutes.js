const express = require ("express")
const router = express.Router()

const { getMovimientos, addMovimientos, deleteMovimientos} = require ("../controllers/movimientosController")

//obtener
router.get("/", getMovimientos)
//agregar
router.post("/", addMovimientos)
//borrar
router.delete("/:id", deleteMovimientos)

module.exports = router