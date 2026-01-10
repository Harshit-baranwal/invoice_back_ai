// const Invoice = require("../models/Invoice");

// // @desc    Create new invoice
// // @route   POST /api/invoices
// // @access  Private
// exports.createInvoice = async (req, res) => {
//   try {
//     const user = req.user;
//     const {
//       invoiceNumber,
//       invoiceDate,
//       dueDate,
//       billFrom,
//       billTo,
//       items,
//       notes,
//       paymentTerms,
//     } = req.body;
    

//     // subtotal calculation
//     let subtotal = 0;
//     let taxTotal = 0;
//     items.forEach((item) => {
//       subtotal += item.unitPrice * item.quantity;
//       taxTotal += ((item.unitPrice * item.quantity) * (item.taxPercent || 0)) / 100;
//     });

//     const total = subtotal + taxTotal;

//     const invoice = new Invoice({
//       user,
//       invoiceNumber,
//       invoiceDate,
//       dueDate,
//       billFrom,
//       billTo,
//       items,
//       notes,
//       paymentTerms,
//       subtotal,
//       taxTotal,
//       total,
//     });

//     await invoice.save();
//     res.status(201).json(invoice);
//   } catch (error) {
//     res
//       .status(500)
//       .json({ message: "Error creating invoice", error: error.message });
//   }
// };

// // @desc    Get all invoices of logged-in user
// // @route   GET /api/invoices
// // @access  Private
// exports.getInvoices = async (req, res) => {
//   try {
//     const invoices = await Invoice.find({user: req.user.id}).populate("user", "name email");
//     res.json(invoices);
//   } catch (error) {
//     res
//       .status(500)
//       .json({ message: "Error fetching invoice", error: error.message });
//   }
// };

// // @desc    Get single invoice by ID
// // @route   GET /api/invoices/:id
// // @access  Private
// exports.getInvoiceById = async (req, res) => {
//   try {
//     const invoice = await Invoice.findById(req.params.id).populate("user", "name email");
//     if (!invoice) return res.status(404).json({ message: "Invoice not found" });

//     // Check if the invoice belongs to the user
//     if (invoice.user._id.toString() !== req.user.id) {
//       return res.status(401).json({ message: "Not authorized" });
//     }

//     res.json(invoice);
//   } catch (error) {
//     res
//       .status(500)
//       .json({ message: "Error fetching invoice", error: error.message });
//   }
// };

// // @desc    Update invoice
// // @route   PUT /api/invoices/:id
// // @access  Private
// exports.updateInvoice = async (req, res) => {
//   try {
//     const {
//       invoiceNumber,
//       invoiceDate,
//       dueDate,
//       billFrom,
//       billTo,
//       items,
//       notes,
//       paymentTerms,
//       status,
//     } = req.body;

//     // recalculate totals if items changed
//     let subtotal = 0;
//     let taxTotal = 0;
//     if (items && items.length > 0) {
//       items.forEach((item) => {
//         subtotal += item.unitPrice * item.quantity;
//         taxTotal += ((item.unitPrice * item.quantity) * (item.taxPercent || 0)) / 100;
//       });
//     }

//     const total = subtotal + taxTotal;

//     const updatedInvoice = await Invoice.findByIdAndUpdate(
//       req.params.id,
//       {
//         invoiceNumber,
//         invoiceDate,
//         dueDate,
//         billFrom,
//         billTo,
//         items,
//         notes,
//         paymentTerms,
//         status,
//         subtotal,
//         taxTotal,
//         total,
//       },
//       { new: true }
//     );

//     if (!updatedInvoice) return res.status(404).json({ message: "Invoice not found" });

//     res.json(updatedInvoice);
//   } catch (error) {
//     res
//       .status(500)
//       .json({ message: "Error updating invoice", error: error.message });
//   }
// };

// // // @desc    Delete invoice
// // // @route   DELETE /api/invoices/:id
// // // @access  Private
// // exports.deleteInvoice = async (req, res) => {
// //   try {
// //     const invoice = await Invoice.findByIdAndDelete(req.params.id);
// //     if (!invoice) return res.status(404).json({ message: "Invoice not found" });
// //     res.json({ message: "Invoice deleted successfully" });
// //   } catch (error) {
// //     res
// //       .status(500)
// //       .json({ message: "Error deleting invoice", error: error.message });
// // ================= CREATE INVOICE =================
// exports.createInvoice = async (req, res) => {
//   try {
//     console.log("CREATE INVOICE CALLED");
//     console.log("REQ BODY:", req.body);
//     console.log("REQ USER:", req.user);

//     const userId = req.user._id; // ✅ FIX 1

//     const {
//       invoiceNumber,
//       invoiceDate,
//       dueDate,
//       billFrom,
//       billTo,
//       items,
//       notes,
//       paymentTerms,
//     } = req.body;

//     let subtotal = 0;
//     let taxTotal = 0;

//     // ✅ FIX 2: calculate item.total
//     const updatedItems = items.map((item) => {
//       const itemTotal = item.unitPrice * item.quantity;

//       subtotal += itemTotal;
//       taxTotal += (itemTotal * (item.taxPercent || 0)) / 100;

//       return {
//         ...item,
//         total: itemTotal, // 🔴 REQUIRED FIELD
//       };
//     });

//     const total = subtotal + taxTotal;

//     const invoice = new Invoice({
//       user: userId, // ✅ ObjectId ONLY
//       invoiceNumber,
//       invoiceDate,
//       dueDate,
//       billFrom,
//       billTo,
//       items: updatedItems,
//       notes,
//       paymentTerms,
//       subtotal,
//       taxTotal,
//       total,
//     });

//     console.log("SAVING INVOICE:", invoice);
//     await invoice.save(); // ✅ NOW IT SAVES
//     console.log("INVOICE SAVED");

//     res.status(201).json(invoice);
//   } catch (error) {
//     console.error("INVOICE SAVE ERROR:", error.message);
//     res.status(500).json({
//       message: "Error creating invoice",
//       error: error.message,
//     });
//   }
// };

// // ================= GET ALL INVOICES =================
// exports.getInvoices = async (req, res) => {
//   try {
//     const invoices = await Invoice.find({
//       user: req.user._id, // ✅ FIX
//     }).populate("user", "name email");

//     res.json(invoices);
//   } catch (error) {
//     res.status(500).json({
//       message: "Error fetching invoices",
//       error: error.message,
//     });
//   }
// };

// // ================= GET SINGLE INVOICE =================
// exports.getInvoiceById = async (req, res) => {
//   try {
//     const invoice = await Invoice.findById(req.params.id).populate(
//       "user",
//       "name email"
//     );

//     if (!invoice)
//       return res.status(404).json({ message: "Invoice not found" });

//     if (invoice.user._id.toString() !== req.user._id.toString()) {
//       return res.status(401).json({ message: "Not authorized" });
//     }

//     res.json(invoice);
//   } catch (error) {
//     res.status(500).json({
//       message: "Error fetching invoice",
//       error: error.message,
//     });
//   }
// };

// // ================= UPDATE INVOICE =================
// exports.updateInvoice = async (req, res) => {
//   try {
//     const {
//       invoiceNumber,
//       invoiceDate,
//       dueDate,
//       billFrom,
//       billTo,
//       items,
//       notes,
//       paymentTerms,
//       status,
//     } = req.body;

//     let subtotal = 0;
//     let taxTotal = 0;

//     let updatedItems = items;

//     if (items && items.length > 0) {
//       updatedItems = items.map((item) => {
//         const itemTotal = item.unitPrice * item.quantity;
//         subtotal += itemTotal;
//         taxTotal += (itemTotal * (item.taxPercent || 0)) / 100;

//         return {
//           ...item,
//           total: itemTotal, // ✅ REQUIRED
//         };
//       });
//     }

//     const total = subtotal + taxTotal;

//     const updatedInvoice = await Invoice.findByIdAndUpdate(
//       req.params.id,
//       {
//         invoiceNumber,
//         invoiceDate,
//         dueDate,
//         billFrom,
//         billTo,
//         items: updatedItems,
//         notes,
//         paymentTerms,
//         status,
//         subtotal,
//         taxTotal,
//         total,
//       },
//       { new: true }
//     );

//     if (!updatedInvoice)
//       return res.status(404).json({ message: "Invoice not found" });

//     res.json(updatedInvoice);
//   } catch (error) {
//     res.status(500).json({
//       message: "Error updating invoice",
//       error: error.message,
//     });
//   }
// };

// // ================= DELETE INVOICE =================
// exports.deleteInvoice = async (req, res) => {
//   try {
//     const invoice = await Invoice.findByIdAndDelete(req.params.id);

//     if (!invoice)
//       return res.status(404).json({ message: "Invoice not found" });

//     res.json({ message: "Invoice deleted successfully" });
//   } catch (error) {
//     res.status(500).json({
//       message: "Error deleting invoice",
//       error: error.message,
//     });
//   }
// };


const Invoice = require("../models/Invoice");

// ================= CREATE INVOICE =================
exports.createInvoice = async (req, res) => {
  try {
    console.log("CREATE INVOICE CALLED");

    const userId = req.user._id;

    const {
      invoiceNumber,
      invoiceDate,
      dueDate,
      billFrom,
      billTo,
      items,
      notes,
      paymentTerms,
    } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({ message: "Invoice items are required" });
    }

    let subtotal = 0;
    let taxTotal = 0;

    const updatedItems = items.map((item) => {
      const itemTotal = item.unitPrice * item.quantity;
      subtotal += itemTotal;
      taxTotal += (itemTotal * (item.taxPercent || 0)) / 100;

      return {
        ...item,
        total: itemTotal, // ✅ REQUIRED BY SCHEMA
      };
    });

    const total = subtotal + taxTotal;

    const invoice = new Invoice({
      user: userId,
      invoiceNumber,
      invoiceDate,
      dueDate,
      billFrom,
      billTo,
      items: updatedItems,
      notes,
      paymentTerms,
      subtotal,
      taxTotal,
      total,
    });

    await invoice.save();

    res.status(201).json(invoice);
  } catch (error) {
    console.error("CREATE INVOICE ERROR:", error.message);
    res.status(500).json({
      message: "Error creating invoice",
      error: error.message,
    });
  }
};

// ================= GET ALL INVOICES =================
exports.getInvoices = async (req, res) => {
  try {
    const invoices = await Invoice.find({
      user: req.user._id,
    }).populate("user", "name email");

    res.json(invoices);
  } catch (error) {
    res.status(500).json({
      message: "Error fetching invoices",
      error: error.message,
    });
  }
};

// ================= GET SINGLE INVOICE =================
exports.getInvoiceById = async (req, res) => {
  try {
    const invoice = await Invoice.findById(req.params.id).populate(
      "user",
      "name email"
    );

    if (!invoice) {
      return res.status(404).json({ message: "Invoice not found" });
    }

    if (invoice.user._id.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: "Not authorized" });
    }

    res.json(invoice);
  } catch (error) {
    res.status(500).json({
      message: "Error fetching invoice",
      error: error.message,
    });
  }
};

// ================= UPDATE INVOICE =================
exports.updateInvoice = async (req, res) => {
  try {
    const {
      invoiceNumber,
      invoiceDate,
      dueDate,
      billFrom,
      billTo,
      items,
      notes,
      paymentTerms,
      status,
    } = req.body;

    let subtotal = 0;
    let taxTotal = 0;

    let updatedItems = items;

    if (items && items.length > 0) {
      updatedItems = items.map((item) => {
        const itemTotal = item.unitPrice * item.quantity;
        subtotal += itemTotal;
        taxTotal += (itemTotal * (item.taxPercent || 0)) / 100;

        return {
          ...item,
          total: itemTotal,
        };
      });
    }

    const total = subtotal + taxTotal;

    const updatedInvoice = await Invoice.findByIdAndUpdate(
      req.params.id,
      {
        invoiceNumber,
        invoiceDate,
        dueDate,
        billFrom,
        billTo,
        items: updatedItems,
        notes,
        paymentTerms,
        status,
        subtotal,
        taxTotal,
        total,
      },
      { new: true }
    );

    if (!updatedInvoice) {
      return res.status(404).json({ message: "Invoice not found" });
    }

    res.json(updatedInvoice);
  } catch (error) {
    res.status(500).json({
      message: "Error updating invoice",
      error: error.message,
    });
  }
};

// ================= DELETE INVOICE =================
exports.deleteInvoice = async (req, res) => {
  try {
    const invoice = await Invoice.findByIdAndDelete(req.params.id);

    if (!invoice) {
      return res.status(404).json({ message: "Invoice not found" });
    }

    res.json({ message: "Invoice deleted successfully" });
  } catch (error) {
    res.status(500).json({
      message: "Error deleting invoice",
      error: error.message,
    });
  }
};
