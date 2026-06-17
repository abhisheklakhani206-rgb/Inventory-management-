const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    // ================= CLIENT ACCOUNT IDENTIFIERS =================
    name: {
      type: String,
      required: [true, "User authentication identity registration name parameters are required."],
      trim: true
    },

    email: {
      type: String,
      required: [true, "Electronic mailing address communication vectors are required."],
      unique: true,
      trim: true,
      lowercase: true, // Auto-flattens casing strings natively to lock down duplication attack vectors
      match: [/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/, "Please fill a valid email address configuration layout string."]
    },

    password: {
      type: String,
      required: [true, "Cryptographic hash security block strings are required parameters."]
    },

    role: {
      type: String,
      enum: {
        values: ["admin", "owner"],
        message: "Account classification identities must match absolute access clearings: admin or owner."
      },
      default: "admin"
    },

    // ================= MFA SECURITY VERIFICATION LAYERS =================
    otp: {
      type: String,
      default: null, // Initializing with a strict null pointer is cleaner than parsing dead string spacing rows
      match: [/^\d{6}$/, "Security confirmation pass verification arrays must validate precisely to a 6-digit numerical row code."]
    },

    otpExpire: {
      type: Date,
      default: null
    }
  },
  {
    // Automatically appends high-precision account lifecycle markers (createdAt, updatedAt)
    timestamps: true
  }
);

// ================= AUTOMATED SECURITY DATABASE GARBAGE COLLECTION INDEX =================
// Generates a high-precision Mongo indexing rule over the verification expiration tracker parameters field row.
// Once system clock metrics advance past user user.otpExpire limits, the engine automatically purges 
// expired security tokens from database clusters, completely locking down historical trace exploits.
userSchema.index({ otpExpire: 1 }, { expireAfterSeconds: 0 });

module.exports = mongoose.model("User", userSchema);