import {
  Request,
  Response,
  NextFunction
} from "express";

export function requestLogger(
  req: Request,
  res: Response,
  next: NextFunction
) {

  const inicio = Date.now();

  res.on("finish", () => {

    const duracao = Date.now() - inicio;

    console.log({
      metodo: req.method,
      url: req.originalUrl,
      status: res.statusCode,
      duracao: `${duracao}ms`
    });

  });

  next();

}