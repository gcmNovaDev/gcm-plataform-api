import { Router, Request, Response } from "express";

const router = Router();

router.get("/", (_req: Request, res: Response) => {
  res.json({
    ok: true,
    message: "PROCESS API está corriendo",
    timestamp: new Date().toISOString(),
  });
});

// Descomentar cuando usemos JWT
// router.use(validarJWT);


export default router;
