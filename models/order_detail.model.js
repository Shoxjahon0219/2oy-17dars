const mongoose = require("mongoose");

const Order_DetailSchema = new mongoose.Schema({
  order_id: {
    type: mongoose.Types.ObjectId,
    ref: "order",
    required: true
  },
  phone_id: {
    type: mongoose.Types.ObjectId,
    ref: "phone",
    required: true
  },
  quantity: {
    type: Number,
    required: true
  },
});

const Order_detail = mongoose.model("order_detail", Order_DetailSchema);

module.exports = Order_detail;
