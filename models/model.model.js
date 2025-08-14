const mongoose = require("mongoose");

const ModelSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  brand_id: {
    type: mongoose.Types.ObjectId,
    ref: "brand",
    required: true
  }
});

const Model = mongoose.model("model", ModelSchema);

module.exports = Model;
