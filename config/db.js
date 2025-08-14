const mongoose = require("mongoose");

const ConnectDb = () => {
  mongoose
    .connect("mongodb://127.0.0.1:27017/myapp")
    .then(() => console.log("Connected to DB"))
    .catch((e) => console.log(e));
};

module.exports = ConnectDb;
