const mongoose = require("mongoose");

const OrderSchema = new mongoose.Schema(
  {
    customer_id: {
      type: mongoose.Types.ObjectId,
      ref: "customer",
      required: true
    },
    total_price: {
      type: Number,
      required: true
    },
    order_status: {
      type: String,
      enum: ["confirmed", "delivered", "cancelled"],
      default: "confirmed",
      required: true
    },
  },
  {
    timestamps: {
      updatedAt: false,
    },
  }
);

const Order = mongoose.model("order", OrderSchema);

module.exports = Order;
