const mongoose = require("mongoose");

const PhoneSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  price: {
    type: Number,
    required: true
  },
  brand_id: {
    type: mongoose.Types.ObjectId,
    ref: "brand",
    required: true
  },
  model_id: {
    type: mongoose.Types.ObjectId,
    ref: "model",
    required: true
  },
  color: {
    type:String,
    enum: ["black", "white", "gray", "blue", "red"],
    required: true
  },
  display: {
    type: Number,
    required: true
  },
  ram: {
    type: String,
    required: true
  },
  memory: {
    type: String,
    required: true
  },
});

const Phone = mongoose.model("phone", PhoneSchema);

module.exports = Phone;
