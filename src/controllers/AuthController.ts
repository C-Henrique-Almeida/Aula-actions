import type { Request, Response } from "express";
import { AuthService } from "../services/AuthService";

export class AuthController {

  async cadastrar(req: Request, res: Response) {

    try {

      const { nome, email, senha } = req.body;

      if (!nome || !email || !senha) {
        return res.status(400).json({
          message: "Todos os campos são obrigatórios"
        });
      }

      if (typeof senha !== "string" || senha.length < 8) {
        return res.status(400).json({
          message: "A senha deve possuir pelo menos 8 caracteres"
        });
      }

      const authService = new AuthService();

      const usuario = await authService.cadastrar(
        nome,
        email,
        senha
      );

      return res.status(201).json({
        message: "Usuário cadastrado com sucesso",
        usuario
      });

    } catch (error) {

      const message = error instanceof Error
        ? error.message
        : "Erro interno";

      const status = message === "E-mail já cadastrado"
        ? 409
        : 500;

      return res.status(status).json({
        message
      });
    }
  }
  
  async login(req: Request, res: Response) {

    try {

      const { email, senha } = req.body;

      if (!email || !senha) {
        return res.status(400).json({
          message: "E-mail e senha são obrigatórios"
        });
      }

      const authService = new AuthService();

      const resultado = await authService.login(
        email,
        senha
      );

      return res.status(200).json({
        message: "Login realizado com sucesso",
        ...resultado
      });

    } catch (error) {

      const message = error instanceof Error
        ? error.message
        : "Erro interno";

      return res.status(401).json({
        message
      });

    }
  }
}