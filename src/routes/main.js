// import ... from ... -> default: export default
//import {...} from ...

import { Router } from "express";

const mainRouter = Router();

mainRouter.get("/info", (request, response) => {
  response.send("<h1>Project Control Server<h1>");
});

mainRouter.get("/status", (request, response) => {
  response.json({
    code: 200,
    message: "API server is running.",
  });
});

mainRouter.get("/", (request, response) => {
  response.status(401).send("<h1>TRUE UNAUTHORIZED.<h1>");
});

export { mainRouter };
