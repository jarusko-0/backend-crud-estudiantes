import express from "express";
import cors from "cors";
import { PORT } from "./config/config.js";
import { sequelize } from "./db/conexion.js";
import estudianteRouter from "./router/estudianteRouter.js";
import "./models/EstudianteModel.js";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "API CRUD de Estudiantes funcionando" });
});

app.use("/api", estudianteRouter);

const iniciarServidor = async () => {
  try {
    await sequelize.authenticate();
    await sequelize.sync();
    console.log("Conexión a MySQL exitosa y tabla sincronizada.");

    app.listen(PORT, () => {
      console.log(`Servidor corriendo en http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Error al conectar con la base de datos:", error.message);
  }
};

iniciarServidor();