const { Router } = require("express");
const {
  Getorders,
  Postorder,
  Patchorder,
  Deleteorder,
} = require("../controllers/order.controller");

const OrderRouter = Router();

OrderRouter.get("/", Getorders);
OrderRouter.post("/", Postorder);
OrderRouter.patch("/:id", Patchorder);
OrderRouter.delete("/:id", Deleteorder);

module.exports = OrderRouter;