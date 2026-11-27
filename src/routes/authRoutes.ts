import { Router } from "express";
import passport from "passport";

import jwt from "jsonwebtoken";
import { limiter } from "../middlewares/rateLimiter";

const router = Router();

router.post(
  "/login",
  limiter,

  passport.authenticate("local", {
    session: false
  }),

  (req, res) => {

    const usuario = req.user as {
      id: number;
      nome: string;
      email: string;
      role: string;
    };

    const secret = process.env.JWT_SECRET;

    if (!secret) {
      return res.status(500).json({
        message: "Configuração de autenticação indisponível"
      });
    }

    const token = jwt.sign(
      {
        id: usuario.id,
        nome: usuario.nome,
        email: usuario.email,
        role: usuario.role
      },
      secret,
      {
        expiresIn: "1h"
      }
    );

    return res.json({
      message: "Login realizado com sucesso",

      usuario: {
        id: usuario.id,
        nome: usuario.nome,
        email: usuario.email,
        role: usuario.role
      },

      token
    });
  }
);

export default router;