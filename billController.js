const Bill = require("../models/Bill");
const xlsx = require("xlsx");
const fs = require("fs");

// ================= SPEED-OPTIMIZED BULK EXCEL UPLOADER =================
exports.uploadBills = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: "No file uploaded" });

    // 1. Validate File
    const allowedTypes = [".xlsx", ".xls"];
    const isValid = allowedTypes.some((t) => req.file.originalname.toLowerCase().endsWith(t));

    if (!isValid) {
      if (fs.existsSync(req.file.path)) fs.unlinkSync(req.file.path);
      return res.status(400).json({ message: "Invalid file format. Please upload an Excel sheet." });
    }

    // 2. Read Workbook
    let workbook;
    try {
      workbook = xlsx.readFile(req.file.path);
    } catch (e) {
      if (fs.existsSync(req.file.path)) fs.unlinkSync(req.file.path);
      return res.status(500).json({ message: "Failed to parse Excel file." });
    }

    const sheetName = workbook.SheetNames[0];
    const rawData = xlsx.utils.sheet_to_json(workbook.Sheets[sheetName]);

    const validRows = rawData.filter((row) => row.billId && row.amount);
    if (validRows.length === 0) {
      if (fs.existsSync(req.file.path)) fs.unlinkSync(req.file.path);
      return res.status(400).json({ message: "No valid rows found in file." });
    }

    // 3. Optimized Duplicate Interceptor
    const incomingBillIds = validRows.map((r) => String(r.billId).trim());
    const existingBills = await Bill.find({ billId: { $in: incomingBillIds } }).select("billId");
    const existingBillIdSet = new Set(existingBills.map((b) => String(b.billId)));

    const recordsToInsert = validRows
      .filter((row) => !existingBillIdSet.has(String(row.billId).trim()))
      .map((row) => ({
        billId: String(row.billId).trim(),
        customerName: String(row.customerName || "Counter Sales").trim(),
        amount: Number(row.amount || 0),
        date: row.date || "-",
        deliveryStatus: row.deliveryStatus || "Pending",
        paymentStatus: row.paymentStatus || "Pending",
        paymentType: row.paymentType || "Cash",
        amountReceived: Number(row.amountReceived || 0),
        pendingAmount: Number(row.pendingAmount || row.amount || 0),
        isInvalidPayment: !!row.isInvalidPayment
      }));

    // 4. Atomic Commit
    if (recordsToInsert.length > 0) {
      await Bill.insertMany(recordsToInsert, { ordered: false });
    }

    if (fs.existsSync(req.file.path)) fs.unlinkSync(req.file.path);

    return res.status(200).json({
      message: "Sync complete",
      uploadedCount: recordsToInsert.length,
      skippedCount: incomingBillIds.length - recordsToInsert.length
    });

  } catch (error) {
    if (req.file && fs.existsSync(req.file.path)) fs.unlinkSync(req.file.path);
    console.error("Bulk Upload Error:", error);
    return res.status(500).json({ message: "Processing failed." });
  }
};

// ================= AGGREGATION DASHBOARD STATS =================
exports.getDashboardStats = async (req, res) => {
  try {
    const stats = await Bill.aggregate([
      {
        $group: {
          _id: null,
          totalBills: { $sum: 1 },
          totalRevenue: { $sum: { $toDouble: "$amount" } },
          // Add these if you want to pull directly from DB
          pendingPayments: { $sum: { $cond: [{ $eq: ["$paymentStatus", "Pending"] }, 1, 0] } },
          deliveredOrders: { $sum: { $cond: [{ $eq: ["$deliveryStatus", "Delivered"] }, 1, 0] } }
        }
      }
    ]);

    const result = stats[0] || { totalBills: 0, totalRevenue: 0, pendingPayments: 0, deliveredOrders: 0 };
    return res.status(200).json(result);
  } catch (error) {
    return res.status(500).json({ message: "Dashboard stats error" });
  }
};

exports.getBills = async (req, res) => {
  const bills = await Bill.find().sort({ createdAt: -1 }).lean();
  res.status(200).json(bills);
};