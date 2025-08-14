const Order = require("../models/order.model");

const Getorders = async (req, res) => {
  const data = await Order.find().populate("customer_id", "name phone_number");
  res.json(data);
};

const Postorder = async (req, res) => {
  const data = req.body;

  try {
    const newOrder = new Order(data);
    await newOrder.save();
    res.status(201).send(newOrder);
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
};

const Patchorder = async (req, res) => {
  const { id } = req.params;
  const data = req.body;

  try {
    const updatedOrder = await Order.findByIdAndUpdate(id, data, {
      new: true,
    });

    res.json(updatedOrder);
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
};

const Deleteorder = async (req, res) => {
  const { id } = req.params;
  const data = req.body;

  try {
    const updatedOrder = await Order.findByIdAndDelete(id);

    res.json(updatedOrder);
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
};

module.exports = { Getorders, Postorder, Patchorder, Deleteorder };
