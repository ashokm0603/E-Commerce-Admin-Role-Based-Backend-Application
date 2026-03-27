const mongoose = require("mongoose");

const connection = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URL);
    console.log("Db Connected Successfully");
  } catch (error) {
    console.log("failed to connect DB");
  }
};

module.exports=connection