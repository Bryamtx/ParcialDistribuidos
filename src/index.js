import express from "express";
import celularesRouter from "./routes/celulares.js";

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.json({ ok: true, message: "API Celulares con SQLite" });
});

app.use("/celulares", celularesRouter);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
