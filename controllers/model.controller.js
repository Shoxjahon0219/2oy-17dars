const Model = require("../models/model.model");

const Getmodels = async (req, res) => {
  const data = await Model.find().populate("brand_id", "name");
  res.json(data);
};

const Postmodel = async (req, res) => {
  const data = req.body;

  try {
    const newModel = new Model(data);
    await newModel.save();
    res.status(201).send(newModel);
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
};

const Patchmodel = async (req, res) => {
  const { id } = req.params;
  const data = req.body;

  try {
    const updatedModel = await Model.findByIdAndUpdate(id, data, {
      new: true,
    });

    res.json(updatedModel);
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
};

const Deletemodel = async (req, res) => {
  const { id } = req.params;
  const data = req.body;

  try {
    const updatedModel = await Model.findByIdAndDelete(id);

    res.json(updatedModel);
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
};

module.exports = { Getmodels, Postmodel, Patchmodel, Deletemodel };
