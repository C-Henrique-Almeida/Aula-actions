
import passport from "passport";

import { Strategy as LocalStrategy } from "passport-local";
import { Strategy as JwtStrategy, ExtractJwt } from "passport-jwt";

import bcrypt from "bcrypt";

import { AuthService } from "../services/AuthService";

// ======================================
// ESTRATÉGIA LOCAL - LOGIN
// ======================================

passport.use(
  new LocalStrategy(
    {
      usernameField: "email",
      passwordField: "senha"
    },

    async (email, senha, done) => {
      try {
        const authService = new AuthService();

        const usuario = await authService.buscarPorEmail(email);

        if (!usuario) {
          return done(null, false, {
            message: "E-mail ou senha inválidos"
          });
        }

        const senhaValida = await bcrypt.compare(
          senha,
          usuario.senha
        );

        if (!senhaValida) {
          return done(null, false, {
            message: "E-mail ou senha inválidos"
          });
        }

        return done(null, usuario);

      } catch (error) {
        return done(error);
      }
    }
  )
);

// ======================================
// ESTRATÉGIA JWT - AUTENTICAÇÃO
// ======================================

const secret = process.env.JWT_SECRET;

if (!secret) {
  throw new Error("JWT_SECRET não configurado");
}

passport.use(
  new JwtStrategy(
    {
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      secretOrKey: secret
    },

    async (payload, done) => {
      try {
        const authService = new AuthService();

        const usuario = await authService.buscarPorId(
          payload.id
        );

        if (!usuario) {
          return done(null, false);
        }

        return done(null, usuario);

      } catch (error) {
        return done(error);
      }
    }
  )
);
