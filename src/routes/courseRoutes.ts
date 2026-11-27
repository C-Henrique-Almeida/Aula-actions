import { Router } from "express";

import { authMiddleware } from "../middlewares/authMiddleware";
import { roleMiddleware } from "../middlewares/roleMiddleware";

import { Role } from "../types/Role";
import { permissionMiddleware } from "../middlewares/permissionMiddleware";
import { Permission } from "../types/Permission";
import { passportJwtMiddleware } from "../middlewares/passportMiddleware";
import { loadAuthenticatedUser } from "../middlewares/loadAutheticatedUser";

const router = Router();

// Qualquer usuário pode consultar cursos
router.get("/", (req, res) => {

  const id = Number(`1`);

  const usuario = {
    id: 1,
    nome: "Carlos",
    email: "carlos@email.com"
  };

  if (id !== usuario.id) {

    return res.status(404).json({
      mensagem: "Usuário não encontrado"
    });

  }
});

// Apenas ADMIN pode cadastrar cursos
router.post(
  "/",
  passportJwtMiddleware,
  loadAuthenticatedUser,
  roleMiddleware(Role.ADMIN),
  (req, res) => {

    return res.status(201).json({
      message: "Curso cadastrado com sucesso"
    });

  }
);

// ADMIN e PROFESSOR podem editar cursos
router.put(
  "/:id",
  authMiddleware,
  roleMiddleware(Role.ADMIN, Role.PROFESSOR),
  (req, res) => {

    return res.json({
      message: `Curso ${req.params.id} atualizado`
    });

  }
);

// Apenas ADMIN pode excluir cursos
router.delete(
  "/:id",
  authMiddleware,
  roleMiddleware(Role.ADMIN),
  (req, res) => {

    return res.json({
      message: `Curso ${req.params.id} removido`
    });

  }
);

export default router;