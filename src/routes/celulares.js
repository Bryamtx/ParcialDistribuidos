import express from "express";
import * as Celular from "../models/celularModel.js";

const router = express.Router();

// Listar todos
router.get("/", async (req, res) => {
  const rows = await Celular.getAll();
  res.json(rows);
});

// Buscar por ID
router.get("/:id", async (req, res) => {
  const item = await Celular.getById(req.params.id);
  if (!item) return res.status(404).json({ error: "Celular no encontrado" });
  res.json(item);
});

// Crear nuevo
router.post("/", async (req, res) => {
  const { marca, modelo, precio, almacenamiento } = req.body;
  const result = await Celular.create({ marca, modelo, precio, almacenamiento });
  res.json({ message: "Celular agregado", id: result.lastID });
});

// Actualizar existente
router.put("/:id", async (req, res) => {
  const { marca, modelo, precio, almacenamiento } = req.body;
  const result = await Celular.update(req.params.id, { marca, modelo, precio, almacenamiento });
  if (result.changes && result.changes > 0) {
    res.json({ message: "Celular actualizado" });
  } else {
    res.status(404).json({ error: "Celular no encontrado" });
  }
});

// Eliminar
router.delete("/:id", async (req, res) => {
  const result = await Celular.remove(req.params.id);
  if (result.changes && result.changes > 0) {
    res.json({ message: "Celular eliminado" });
  } else {
    res.status(404).json({ error: "Celular no encontrado" });
  }
});

// Buscar por rango de precio
router.get("/precio", async (req, res) => {
  const { min, max } = req.query;
  const rows = await Celular.searchByPrecio(min || 0, max || 9999999);
  res.json(rows);
});

// Promedio de precio por marca
router.get("/promedio-marca", async (req, res) => {
  const rows = await Celular.promedioPrecioPorMarca();
  res.json(rows);
});

export default router;
