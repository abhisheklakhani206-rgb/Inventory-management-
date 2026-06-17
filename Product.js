const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    // These fields are now optional to allow independent product catalog management
    billId: {
      type: String,
      required: false,
      trim: true,
      index: true
    },
    customerName: {
      type: String,
      default: "Counter Sales",
      trim: true
    },
    // Required fields for your inventory catalog
    productName: {
      type: String,
      required: [true, "Product name is required."],
      trim: true
    },
    price: {
      type: Number,
      required: [true, "Product price is required."],
      min: [0, "Price cannot be negative."]
    }
  },
  {
    timestamps: true // Automatically manages createdAt and updatedAt
  }
);

// Create a unique index for product names to prevent duplicates in the catalog
productSchema.index({ productName: 1 }, { unique: true });

module.exports = mongoose.model("Product", productSchema);