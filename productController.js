const Product = require("../models/Product");

// Utility to escape regex characters for safe string matching
const escapeRegex = (string) => string.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, "\\$&");

// ================= ADD NEW PRODUCT TO INVENTORY RECORD =================
exports.addProduct = async (req, res) => {
  try {
    const { productName, price } = req.body;

    // 1. Structural Field Presence Validation
    if (!productName || price === undefined) {
      return res.status(400).json({
        message: "Please provide both Product Name and Price."
      });
    }

    // 2. Data Type & Pricing Integrity Validation Guard
    const numericPrice = Number(price);
    if (isNaN(numericPrice) || numericPrice < 0) {
      return res.status(400).json({
        message: "Invalid pricing metric. Valuation cannot be negative."
      });
    }

    // 3. Logical Duplicate Check
    // We use a regex to ensure the product name is unique (case-insensitive)
    const normalizedProductName = productName.toString().trim();
    const safeRegexName = escapeRegex(normalizedProductName);

    const existingProductRecord = await Product.findOne({
      productName: { $regex: new RegExp(`^${safeRegexName}$`, "i") }
    });

    if (existingProductRecord) {
      return res.status(400).json({
        message: "This product already exists in your inventory catalog."
      });
    }

    // 4. Commit to Data Store
    // We are no longer saving billId or customerName as per your requirements
    const product = await Product.create({
      productName: normalizedProductName,
      price: numericPrice
    });

    return res.status(201).json({
      message: "Product record added successfully",
      product
    });

  } catch (error) {
    console.error("Product Creation Error:", error);
    return res.status(500).json({
      message: "An internal database error occurred while saving the product."
    });
  }
};

// ================= RETRIEVE COMPLETE MASTER CATALOGUE INDEX =================
exports.getProducts = async (req, res) => {
  try {
    // Lean performance boost: returns plain JS objects instead of Mongoose documents
    const products = await Product.find()
      .sort({ createdAt: -1 })
      .lean();

    return res.status(200).json(products);
  } catch (error) {
    console.error("Fetch Catalog Error:", error);
    return res.status(500).json({
      message: "Error fetching inventory records."
    });
  }
};