import {
  Request,
  Response,
  NextFunction
} from "express";

export function loadAuthenticatedUser(
  req: Request,
  res: Response,
  next: NextFunction
) {

  res.locals.usuario = req.user;

  next();
}