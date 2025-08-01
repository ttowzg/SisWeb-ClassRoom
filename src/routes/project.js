import { Router } from "express";
import ProjectController from "../controllers/projectController.js";

const projectRouter = Router();

const projectController = new ProjectController();

//endpoints
projectRouter.get("/api/projects", projectController.getAll);
projectRouter.post("/api/projects", projectController.create);
projectRouter.get("/api/projects/:id", projectController.getById);
projectRouter.get("/api/projects/:name/name", projectController.getByName);

projectRouter.patch("/api/projects", projectController.update);
projectRouter.put("/api/projects", projectController.update);

projectRouter.delete("/api/projects", projectController.delete);

export { projectRouter };
