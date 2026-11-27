import express from "express";
import passport from "passport";

import "./config/passport";
import authRoutes from "./routes/authRoutes";
import userRoutes from "./routes/userRoutes";
import courseRoutes from "./routes/courseRoutes";
import { errorHandler } from "./middlewares/erorHandler";
import { limiter } from "./middlewares/rateLimiter";
import helmet from "helmet";
import cors from "cors";
import healthRoutes from "./routes/healthRoutes";

const app = express();


app.use(cors({
  origin: "http://localhost:5173",
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true
}));

app.use(helmet());

app.use(express.json());

app.use(limiter);

// Inicializa o Passport
app.use(passport.initialize());

// Registra as rotas de autenticação
app.use("/auth", authRoutes);

app.use("/usuarios", userRoutes);

app.use("/cursos", courseRoutes);

app.use("/health", healthRoutes);

app.use(errorHandler);
export default app;