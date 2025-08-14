const { Router } = require("express");
const {
  Getmodels,
  Postmodel,
  Patchmodel,
  Deletemodel,
} = require("../controllers/model.controller");

const ModelRouter = Router();

ModelRouter.get("/", Getmodels);
ModelRouter.post("/", Postmodel);
ModelRouter.patch("/:id", Patchmodel);
ModelRouter.delete("/:id", Deletemodel);

module.exports = ModelRouter;