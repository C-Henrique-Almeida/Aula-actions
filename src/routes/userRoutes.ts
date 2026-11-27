
import { Router } from "express";
import { passportJwtMiddleware } from "../middlewares/passportMiddleware";

const router = Router();

// Rota protegida pelo JWT
router.get(
  "/perfil",
  (req, res) => {
    const usuario = req.user as {
      id: number;
      nome: string;
      email: string;
      role: string;
    };

    return res.json({
      message: "Perfil consultado com sucesso",
      usuario: {
        id: usuario.id,
        nome: usuario.nome,
        email: usuario.email,
        role: usuario.role
      }
    });
  }
);

export default router;
