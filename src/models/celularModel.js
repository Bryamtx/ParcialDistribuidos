import db from "../db.js";

export const getAll = async () => {
  return db.all("SELECT * FROM celulares");
};

export const getById = async (id) => {
  return db.get("SELECT * FROM celulares WHERE id = ?", id);
};

export const create = async (celular) => {
  return db.run(
    "INSERT INTO celulares (marca, modelo, precio, almacenamiento) VALUES (?, ?, ?, ?)",
    celular.marca,
    celular.modelo,
    celular.precio,
    celular.almacenamiento
  );
};

export const remove = async (id) => {
  return db.run("DELETE FROM celulares WHERE id = ?", id);
};

export const searchByPrecio = async (min, max) => {
  return db.all("SELECT * FROM celulares WHERE precio BETWEEN ? AND ?", min, max);
};

export const promedioPrecioPorMarca = async () => {
  return db.all(
    "SELECT marca, AVG(precio) as promedio FROM celulares GROUP BY marca"
  );
};
