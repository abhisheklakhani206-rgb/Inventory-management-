const Invoice = require("../models/Invoice");

// ================= CREATE INVOICE =================
exports.createInvoice = async (req, res) => {
  try {
    const { customerName, customerPhone, items, grandTotal } = req.body;

    // 1. Structural Validation Checks
    if (!items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({
        message: "No bill items found or input structure is malformed."
      });
    }

    // 2. SERVER-SIDE FINANCIAL INTEGRITY CHECKS
    // Recalculates lines manually on the backend to prevent malicious client request value tampering
    let backendCalculatedGrandTotal = 0;
    
    const validatedItems = items.map((item) => {
      const unitPrice = Number(item.price || 0);
      const quantity = Math.floor(Number(item.quantity || 0));
      const lineTotal = unitPrice * quantity;
      
      backendCalculatedGrandTotal += lineTotal;

      return {
        productId: item.productId || null,
        productName: (item.productName || "Unknown Item").toString().trim(),
        price: unitPrice,
        quantity: quantity,
        total: lineTotal
      };
    });

    // Handle verification checks against client parameters mapping arrays
    const clientProvidedTotal = Number(grandTotal || 0);
    if (Math.abs(backendCalculatedGrandTotal - clientProvidedTotal) > 0.01) {
      console.warn(`SECURITY WARNING: Invoice total mismatch detected! Client requested: ${clientProvidedTotal}, Server calculated: ${backendCalculatedGrandTotal}`);
      // Fallback relies on backend verified values for absolute record safety
    }

    // 3. AUTO-SEQUENTIAL INVOICE IDENTIFIER GENERATION
    const now = new Date();
    const todayString = now.toISOString().split("T")[0].replace(/-/g, ""); // Returns "YYYYMMDD"
    
    // Create safe start/end of day boundaries using server time
    const startOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const endOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 23, 59, 59, 999);

    // Count how many invoice logs exist created under today's calendar window
    const dailyInvoiceIndexCount = await Invoice.countDocuments({
      createdAt: {
        $gte: startOfDay,
        $lt: endOfDay
      }
    });

    // Formats padding sequence markers natively, e.g. "INV-20260519-001"
    const nextSequentialNumber = (dailyInvoiceIndexCount + 1).toString().padStart(3, "0");
    const generatedInvoiceNumber = `INV-${todayString}-${nextSequentialNumber}`;

    // 4. CREATE DATABASE INVOICE DOCUMENT
    const invoice = await Invoice.create({
      invoiceNo: generatedInvoiceNumber,
      customerName: customerName?.toString().trim() || "Counter Sales",
      customerPhone: customerPhone?.toString().trim() || "-",
      items: validatedItems,
      grandTotal: backendCalculatedGrandTotal // Safely uses verified server math calculation output
    });

    return res.status(201).json({
      message: "Invoice Saved and Processed Successfully",
      invoice
    });

  } catch (error) {
    console.error("Critical Exception running invoice saving systems:", error);
    return res.status(500).json({
      message: "Error executing invoice calculation pipeline channels."
    });
  }
};

// ================= GET INVOICES =================
exports.getInvoices = async (req, res) => {
  try {
    // Lean optimization returns plain JSON arrays instantly without Mongoose class validation layers
    const invoices = await Invoice.find()
      .sort({ createdAt: -1 })
      .lean();

    return res.status(200).json(invoices);
  } catch (error) {
    console.error("Fetch Invoices List Error Block:", error);
    return res.status(500).json({
      message: "Error Fetching Active Database Invoices Log Registers"
    });
  }
};