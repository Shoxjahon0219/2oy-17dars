const { Router } = require("express");
const {
  Getcustomers,
  Postcustomer,
  Patchcustomer,
  Deletecustomer,
} = require("../controllers/customer.controller");

const CustomerRouter = Router();

CustomerRouter.get("/", Getcustomers);
CustomerRouter.post("/", Postcustomer);
CustomerRouter.patch("/:id", Patchcustomer);
CustomerRouter.delete("/:id", Deletecustomer);

module.exports = CustomerRouter;
