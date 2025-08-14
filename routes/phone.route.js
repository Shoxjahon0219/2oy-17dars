const { Router } = require("express");
const {
  Getphones,
  Postphone,
  Patchphone,
  Deletephone,
} = require("../controllers/phone.controller");

const PhoneRouter = Router();

PhoneRouter.get("/", Getphones);
PhoneRouter.post("/", Postphone);
PhoneRouter.patch("/:id", Patchphone);
PhoneRouter.delete("/:id", Deletephone);

module.exports = PhoneRouter;
