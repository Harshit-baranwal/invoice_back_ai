// const mongoose = require("mongoose");

// const connectDB = async () => {
//   try {
//     await mongoose.connect(process.env.MONGO_URI, {});
//     console.log("MongoDB connected");
//   } catch (err) {
//     console.error("Error connecting to MongoDB", err);
//     process.exit(1);
//   }
// };

// module.exports = connectDB;

const mongoose = require("mongoose");

const connectDB = async () => {
  try {
const connect = await mongoose.connect(`${process.env.MONGO_URI}/harshitInvoice`);

    console.log("MongoDB connected");
    console.log("Connected tojj DB:", mongoose.connection.name);

  } catch (err) {
    console.error("Error connecting to MongoDB:", err.message);
    process.exit(1);
  }
};

module.exports = connectDB;

