import { Router } from "express";

const router = Router();

router.get("/", (req, res) => {

  return res.status(200).json({
    status: "OK",
    mensagem: "API funcionando",
    timestamp: new Date()
  });

});

export default router;