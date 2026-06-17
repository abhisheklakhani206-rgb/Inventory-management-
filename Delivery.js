const mongoose = require("mongoose");

const deliverySchema = new mongoose.Schema(
  {
    billId: {
      type: String,
      required: [true, "Bill target identifier reference linking parameters are required."],
      unique: true,
      trim: true,
      index: true // Generates lightning-fast database optimization lookups for O(1) correlation matching loops
    },

    driverName: { // Refactored from deliveryPerson to map directly with upload controller parameters lines
      type: String,
      trim: true,
      default: "Unassigned Logistics Driver"
    },

    status: {
      type: String,
      required: [true, "Logistics shipment fulfillment tracking status context is required."],
      enum: {
        values: ["Delivered", "Pending", "Cancelled"],
        message: "Fulfillment indicators must match exact catalog states: Delivered, Pending, or Cancelled."
      },
      default: "Pending"
    },

    paymentStatus: {
      type: String,
      enum: {
        values: ["Paid", "Pending", "Partial"], // Appended Partial state parameters to allow flexible ledger matching profiles
        message: "Payment states must validate exactly against: Paid, Pending, or Partial parameters."
      },
      default: "Pending"
    },

    paymentType: {
      type: String,
      trim: true,
      default: "Cash" // Sets clean functional defaults instead of generic empty strings hyphens
    },

    amountReceived: {
      type: Number,
      default: 0,
      min: [0, "Financial collection entry points cannot evaluate to a negative monetary balance."]
    },

    deliveryDate: {
      type: Date, // Refactored to native Date type for high-performance dashboard pipeline trend queries
      default: Date.now
    }
  },
  {
    // Automatically appends high-precision pipeline tracking variables (createdAt, updatedAt)
    timestamps: true
  }
);

module.exports = mongoose.model("Delivery", deliverySchema);