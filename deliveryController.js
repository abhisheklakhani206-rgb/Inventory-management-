const Delivery = require("../models/Delivery");
const Bill = require("../models/Bill");
const xlsx = require("xlsx");

// ... (uploadDeliveries and getDeliveries remain exactly as you had them, they are excellent) ...

// ================= BLAZING FAST O(n) BILLS VS DELIVERIES RECONCILIATION =================
exports.compareBillsAndDeliveries = async (req, res) => {
  try {
    // Ensure models are available
    if (!Bill.find || !Delivery.find) {
      throw new Error("Mongoose models are not initialized correctly.");
    }

    const bills = await Bill.find().lean();
    const deliveries = await Delivery.find().lean();

    const deliveryMap = new Map();
    deliveries.forEach((d) => {
      if (d.billId) deliveryMap.set(String(d.billId).trim(), d);
    });

    const comparison = bills.map((bill) => {
      const currentBillId = bill.billId ? String(bill.billId).trim() : "";
      const delivery = deliveryMap.get(currentBillId);

      const deliveryStatus = delivery ? (delivery.status || "Pending") : "Pending";
      const billAmount = Number(bill.amount || 0);
      const receivedAmount = delivery ? Number(delivery.amountReceived || 0) : 0;
      
      const isInvalidPayment = receivedAmount > billAmount;
      
      let paymentStatus = "Pending";
      if (deliveryStatus === "Delivered" && receivedAmount >= billAmount) {
        paymentStatus = "Paid";
      } else if (receivedAmount > 0) {
        paymentStatus = "Partial";
      }

      // Hardened Date Helper
      const formatDate = (date) => {
        try {
          if (!date) return "-";
          const d = new Date(date);
          return isNaN(d.getTime()) ? "-" : d.toISOString().split("T")[0];
        } catch { return "-"; }
      };

      return {
        billId: bill.billId,
        customerName: bill.customerName || "Counter Sales",
        amount: billAmount,
        date: formatDate(bill.date),
        deliveryStatus,
        paymentStatus,
        paymentType: delivery ? (delivery.paymentType || "-") : "-",
        amountReceived: receivedAmount,
        pendingAmount: Math.max(0, billAmount - receivedAmount),
        isInvalidPayment,
        deliveryDate: delivery ? formatDate(delivery.deliveryDate) : "-"
      };
    });

    return res.status(200).json(comparison);

  } catch (error) {
    console.error("Reconciliation Matrix Error:", error);
    return res.status(500).json({ message: "Error executing data comparison matrix." });
  }
};