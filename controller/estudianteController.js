import { EstudianteModel } from "../models/EstudianteModel.js";

const validarDatos = ({ nombre, correo, carrera, semestre }) => {
  if (!nombre || nombre.trim().length < 2) {
    return "El nombre es obligatorio y debe tener al menos 2 caracteres.";
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!correo || !emailRegex.test(correo.trim())) {
    return "Ingresa un correo electrónico válido.";
  }

  if (!carrera || carrera.trim().length < 2) {
    return "La carrera es obligatoria.";
  }

  const sem = Number(semestre);
  if (!Number.isInteger(sem) || sem < 1 || sem > 10) {
    return "El semestre debe ser un número entero entre 1 y 10.";
  }

  return null;
};

export const getEstudiantes = async (req, res) => {
  try {
    const estudiantes = await EstudianteModel.findAll({
      order: [["id", "DESC"]],
    });
    res.status(200).json(estudiantes);
  } catch (error) {
    res.status(500).json({ message: "Error al listar los estudiantes." });
  }
};

export const getEstudianteById = async (req, res) => {
  try {
    const estudiante = await EstudianteModel.findByPk(req.params.id);
    if (!estudiante) {
      return res.status(404).json({ message: "Estudiante no encontrado." });
    }
    res.status(200).json(estudiante);
  } catch (error) {
    res.status(500).json({ message: "Error al buscar el estudiante." });
  }
};

export const createEstudiante = async (req, res) => {
  try {
    const { nombre, correo, carrera, semestre } = req.body;
    const errorValidacion = validarDatos({ nombre, correo, carrera, semestre });
    if (errorValidacion) {
      return res.status(400).json({ message: errorValidacion });
    }

    const correoLimpio = correo.trim().toLowerCase();
    const existente = await EstudianteModel.findOne({
      where: { correo: correoLimpio },
    });
    if (existente) {
      return res
        .status(409)
        .json({ message: "Ya existe un estudiante registrado con ese correo." });
    }

    const estudiante = await EstudianteModel.create({
      nombre: nombre.trim(),
      correo: correoLimpio,
      carrera: carrera.trim(),
      semestre: Number(semestre),
    });

    res.status(201).json({
      message: "Estudiante registrado correctamente.",
      estudiante,
    });
  } catch (error) {
    res.status(500).json({ message: "Error al registrar el estudiante." });
  }
};

export const updateEstudiante = async (req, res) => {
  try {
    const estudiante = await EstudianteModel.findByPk(req.params.id);
    if (!estudiante) {
      return res.status(404).json({ message: "Estudiante no encontrado." });
    }

    const { nombre, correo, carrera, semestre } = req.body;
    const errorValidacion = validarDatos({ nombre, correo, carrera, semestre });
    if (errorValidacion) {
      return res.status(400).json({ message: errorValidacion });
    }

    const correoLimpio = correo.trim().toLowerCase();
    if (correoLimpio !== estudiante.correo) {
      const duplicado = await EstudianteModel.findOne({
        where: { correo: correoLimpio },
      });
      if (duplicado) {
        return res
          .status(409)
          .json({ message: "Ya existe otro estudiante con ese correo." });
      }
    }

    await estudiante.update({
      nombre: nombre.trim(),
      correo: correoLimpio,
      carrera: carrera.trim(),
      semestre: Number(semestre),
    });

    res.status(200).json({
      message: "Estudiante actualizado correctamente.",
      estudiante,
    });
  } catch (error) {
    res.status(500).json({ message: "Error al actualizar el estudiante." });
  }
};

export const deleteEstudiante = async (req, res) => {
  try {
    const estudiante = await EstudianteModel.findByPk(req.params.id);
    if (!estudiante) {
      return res.status(404).json({ message: "Estudiante no encontrado." });
    }

    await estudiante.destroy();
    res.status(200).json({ message: "Estudiante eliminado correctamente." });
  } catch (error) {
    res.status(500).json({ message: "Error al eliminar el estudiante." });
  }
};