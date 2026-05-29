const mongoose = require("mongoose");

const connectDB = async () => {
  try {
   // await mongoose.connect('mongodb+srv://shoaibkhan1980610_db_user:qcNMvRQgnzSwMBMj@cluster0.gcsxbcq.mongodb.net/test');
    await mongoose.connect('mongodb://localhost:27017/tododb');
    console.log("MongoDB connected");
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

module.exports = connectDB;

localhost:27017