const { Router } = require("express");
const {
  Getorder_details,
  Postorder_detail,
  Patchorder_detail,
  Deleteorder_detail,
} = require("../controllers/order_detail.controller");

const Order_detailRouter = Router();

Order_detailRouter.get("/", Getorder_details);
Order_detailRouter.post("/", Postorder_detail);
Order_detailRouter.patch("/:id", Patchorder_detail);
Order_detailRouter.delete("/:id", Deleteorder_detail);

module.exports = Order_detailRouter;