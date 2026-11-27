import passport from "passport";

export function passportJwtMiddleware(
  req: any,
  res: any,
  next: any
) {

  return passport.authenticate(
    "jwt",
    { session: false },
    (err: any, usuario: any) => {

      if (err) {
        return next(err);
      }

      if (!usuario) {
        return res.status(401).json({
          message: "Token inválido ou não informado"
        });
      }

      req.user = usuario;

      return next();
    }
  )(req, res, next);
}