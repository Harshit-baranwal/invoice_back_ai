// require("dotenv").config();
// const express = require("express");
// const cors = require("cors");
// const path = require("path");
// const connectDB = require("./config/db");

// const authRoutes = require('./routes/authRoutes')
// const invoiceRoutes = require('./routes/invoiceRoutes')
// const aiRoutes = require('./routes/aiRoutes')

// const app = express();

// // Middleware to handle CORS
// app.use(
//   cors({
//     origin: "*",
//     methods: ["GET", "POST", "PUT", "DELETE"],
//     allowedHeaders: ["Content-Type", "Authorization"],
//   })
// );

// // Connect Database
// connectDB();

// // Middleware
// app.use(express.json());

// // Routes Here
// app.use("/api/auth", authRoutes);
// app.use("/api/invoices", invoiceRoutes);
// app.use("/api/ai", aiRoutes);

// // Start Server
// const PORT = process.env.PORT || 5000;
// if (process.env.NODE_ENV !== "test") {
//   app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
// }
// app.get("/",(req , res)=>{
//   res.send("yes now ")
// })
// module.exports = app;


// /////////////////////////
require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const authRoutes = require("./routes/authRoutes");
const invoiceRoutes = require("./routes/invoiceRoutes");
const aiRoutes = require("./routes/aiRoutes");

const app = express();

/* -------------------- CORS -------------------- */
app.use(
  cors({
    origin: "*",
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

/* -------------------- BODY PARSERS (CRITICAL) -------------------- */
app.use(express.json()); // for JSON
app.use(express.urlencoded({ extended: true })); 

/* -------------------- DATABASE -------------------- */
connectDB();

/* -------------------- ROUTES -------------------- */
app.use("/api/auth", authRoutes);
app.use("/api/invoices", invoiceRoutes);
app.use("/api/ai", aiRoutes);

/* -------------------- TEST ROUTE -------------------- */
app.get("/", (req, res) => {
  res.send("Backend working");
});

/* -------------------- SERVER -------------------- */
const PORT = process.env.PORT || 5000;
if (process.env.NODE_ENV !== "test") {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

module.exports = app;
