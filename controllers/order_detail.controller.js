const Order_detail = require("../models/order_detail.model");

const Getorder_details = async (req, res) => {
  const data = await Order_detail.find()
    .populate("phone_id", "name")
    .populate("order_id", "order_status total_price");
  res.json(data);
};

const Postorder_detail = async (req, res) => {
  const data = req.body;

  try {
    const newOrder_detail = new Order_detail(data);
    await newOrder_detail.save();
    res.status(201).send(newOrder_detail);
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
};

const Patchorder_detail = async (req, res) => {
  const { id } = req.params;
  const data = req.body;

  try {
    const updatedOrder_detail = await Order_detail.findByIdAndUpdate(id, data, {
      new: true,
    });

    res.json(updatedOrder_detail);
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
};

const Deleteorder_detail = async (req, res) => {
  const { id } = req.params;
  const data = req.body;

  try {
    const updatedOrder_detail = await Order_detail.findByIdAndDelete(id);

    res.json(updatedOrder_detail);
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
};

module.exports = {
  Getorder_details,
  Postorder_detail,
  Patchorder_detail,
  Deleteorder_detail,
};
