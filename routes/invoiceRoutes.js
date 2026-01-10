// const express = require("express");
// const {
//   createInvoice,
//   getInvoices,
//   getInvoiceById,
//   updateInvoice,
//   deleteInvoice,
// } = require("../controllers/invoiceController.js");
// const { protect } = require("../middlewares/authMiddleware.js");

// const router = express.Router();

// router.route("/").post(protect, createInvoice).get(protect, getInvoices);

// router
//   .route("/:id")
//   .get(protect, getInvoiceById)
//   .put(protect, updateInvoice)
//   .delete(protect, deleteInvoice)

// router.post("/invoice", async (req,res)=>{
//    console.log("BODY:", req.body)

//    const invoice = await Invoice.create(req.body)

//    console.log("SAVED:", invoice)
// })


// module.exports = router;

const express = require("express");
const {
  createInvoice,
  getInvoices,
  getInvoiceById,
  updateInvoice,
  deleteInvoice,
} = require("../controllers/invoiceController");

const { protect } = require("../middlewares/authMiddleware");
const Invoice = require("../models/Invoice"); // ✅ REQUIRED

const router = express.Router();

router.route("/")
  .post(protect, createInvoice)
  .get(protect, getInvoices);

router.route("/:id")
  .get(protect, getInvoiceById)
  .put(protect, updateInvoice)
  .delete(protect, deleteInvoice);

// ❗ TEST ROUTE (OPTIONAL – FOR DEBUG ONLY)
// router.post("/invoice", async (req, res) => {
//   console.log("BODY:", req.body);

//   const invoice = await Invoice.create(req.body);

//   console.log("SAVED:", invoice);
//   res.status(201).json(invoice);
// });

module.exports = router;



