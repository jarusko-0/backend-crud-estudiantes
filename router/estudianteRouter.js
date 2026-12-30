import { Router } from "express";
import {
  getEstudiantes,
  getEstudianteById,
  createEstudiante,
  updateEstudiante,
  deleteEstudiante,
} from "../controller/estudianteController.js";

const router = Router();

router.get("/estudiantes", getEstudiantes);
router.get("/estudiantes/:id", getEstudianteById);
router.post("/estudiantes", createEstudiante);
router.put("/estudiantes/:id", updateEstudiante);
router.delete("/estudiantes/:id", deleteEstudiante);

export default router;