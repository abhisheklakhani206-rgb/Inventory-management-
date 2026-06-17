const mongoose = require("mongoose");

const invoiceSchema = new mongoose.Schema(
  {
    invoiceNo: {
      type: String,
      required: [true, "Unique invoice number sequencing trackers are required."],
      unique: true,
      trim: true,
      index: true
    },

    customerName: {
      type: String,
      trim: true,
      default: "Counter Sales",
      index: true // Added index for rapid customer history lookups
    },

    customerPhone: {
      type: String,
      trim: true,
      default: "-"
    },

    items: [
      {
        productId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Product",
          default: null
        },
        productName: {
          type: String,
          required: [true, "Line product identification item name labels are required."],
          trim: true
        },
        price: {
          type: Number,
          required: [true, "Unit asset cost pricing valuation fields are required."],
          min: [0, "Item unit values cannot record below zero points."]
        },
        quantity: {
          type: Number,
          required: [true, "Line distribution volume quantities are required."],
          min: [1, "Order items must encapsulate at least 1 unit."]
        },
        total: {
          type: Number,
          required: [true, "Aggregate line item cost totals are required."]
        }
      }
    ],

    grandTotal: {
      type: Number,
      required: [true, "Invoice overarching summary grand total valuations are required."],
      min: [0, "Grand total financial statements cannot scale beneath zero levels."]
    }
  },
  {
    // Automatically generates system precision tracking fields (createdAt, updatedAt)
    timestamps: true
  }
);

module.exports = mongoose.model("Invoice", invoiceSchema);