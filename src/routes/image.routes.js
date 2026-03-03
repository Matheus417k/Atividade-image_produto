import { Router } from "express";
import produtoController from "../controllers/image.controller.js";
import uploadImage from "../middlewares/uploadImage.middleware.js";

const produtoRoutes = Router();

produtoRoutes.post("/produtos", uploadImage, produtoController.cadastrar);
produtoRoutes.get("/produtos", produtoController.listarTodos);
produtoRoutes.get("/produtos/:id", produtoController.listarPorId);
produtoRoutes.put("/produtos/:id", uploadImage, produtoController.atualizar);
produtoRoutes.delete("/produtos/:id", produtoController.excluir);

export default produtoRoutes;