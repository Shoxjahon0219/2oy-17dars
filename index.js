const express = require("express");
const ConnectDb = require("./config/db");
const PhoneRouter = require("./routes/phone.route");
const OrderRouter = require("./routes/order.route");
const Order_detailRouter = require("./routes/order_detail.route");
const ModelRouter = require("./routes/model.route");
const CustomerRouter = require("./routes/customer.route");
const BrandRouter = require("./routes/brand.route");

const app = express();
ConnectDb();

app.use(express.json());
app.use("/phones", PhoneRouter);
app.use("/orders", OrderRouter);
app.use("/order_details", Order_detailRouter);
app.use("/models", ModelRouter);
app.use("/customers", CustomerRouter);
app.use("/brands", BrandRouter);

app.listen(3000, () => console.log("Server started on 3000port"));
