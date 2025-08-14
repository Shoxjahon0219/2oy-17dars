const Phone = require("../models/phone.model");

const Getphones = async (req, res) => {
  const data = await Phone.find().populate("brand_id", "name").populate("model_id", "name");
  res.json(data);
};

const Postphone = async (req, res) => {
  const data = req.body;

  try {
    const newPhone = new Phone(data);
    await newPhone.save();
    res.status(201).send(newPhone);
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
};

const Patchphone = async (req, res) => {
  const { id } = req.params;
  const data = req.body;

  try {
    const updatedPhone = await Phone.findByIdAndUpdate(id, data, {
      new: true,
    });

    res.json(updatedPhone);
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
};

const Deletephone = async (req, res) => {
  const { id } = req.params;
  const data = req.body;

  try {
    const updatedPhone = await Phone.findByIdAndDelete(id);

    res.json(updatedPhone);
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
};

module.exports = { Getphones, Postphone, Patchphone, Deletephone };
