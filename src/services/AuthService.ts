import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import { Role } from "../types/Role";

interface User {
  id: number;
  nome: string;
  email: string;
  senha: string;
  role: Role;
}

const usuarios: User[] = [
  {
    id: 1,
    nome: "Carlos",
    email: "admin@email.com",
    senha: "$2b$12$JhyqkF/EaKeU341UwC./6.PlWK.l3Nww7MxMk1s/scfsXxKHzj2aC",
    role: Role.ADMIN
  },
  {
    id: 2,
    nome: "Maria",
    email: "professor@email.com",
    senha: "$2b$12$HASH_EXEMPLO_PROFESSOR",
    role: Role.PROFESSOR
  },
  {
    id: 3,
    nome: "João",
    email: "aluno@email.com",
    senha: "$2b$12$HASH_EXEMPLO_ALUNO",
    role: Role.ALUNO
  }
];

export class AuthService {

  async cadastrar(
    nome: string,
    email: string,
    senha: string
  ) {

    // Verifica se o usuário já existe
    const usuarioExistente = usuarios.find(
      (user) => user.email === email
    );

    if (usuarioExistente) {
      throw new Error("E-mail já cadastrado");
    }

    // Gera o hash da senha
    const senhaHash = await bcrypt.hash(senha, 12);

    // Cria o usuário
    const novoUsuario: User = {
      id: usuarios.length + 1,
      nome,
      email,
      senha: senhaHash,
      role: Role.ALUNO
    };

    usuarios.push(novoUsuario);

    return {
      id: novoUsuario.id,
      nome: novoUsuario.nome,
      email: novoUsuario.email
    };
  }
  
  async buscarPorEmail(email: string) {

  const usuario = usuarios.find(
    user => user.email === email
  );

  return usuario ?? null;
}

async buscarPorId(id: number) {

  const usuario = usuarios.find(
    user => user.id === id
  );

  return usuario ?? null;
}

  async login(email: string, senha: string) {

    const usuario = usuarios.find(
      (user) => user.email === email
    );

    if (!usuario) {
      throw new Error("E-mail ou senha inválidos");
    }

    // Compara a senha informada com o hash
    const senhaValida = await bcrypt.compare(
      senha,
      usuario.senha
    );

    if (!senhaValida) {
      throw new Error("E-mail ou senha inválidos");
    }

    const secret = process.env.JWT_SECRET;

    if (!secret) {
      throw new Error("JWT_SECRET não configurado");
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

    return {
      usuario: {
        id: usuario.id,
        nome: usuario.nome,
        email: usuario.email
      },
      token
    };
  }
}