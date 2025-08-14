const { Router } = require("express");
const {
  Getbrands,
  Postbrand,
  Patchbrand,
  Deletebrand,
} = require("../controllers/brand.controller");

const BrandRouter = Router();

BrandRouter.get("/", Getbrands);
BrandRouter.post("/", Postbrand);
BrandRouter.patch("/:id", Patchbrand);
BrandRouter.delete("/:id", Deletebrand);

module.exports = BrandRouter;
