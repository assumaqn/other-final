const mongoose = require("mongoose");

const REASON_TYPES = ["sale", "damaged", "lost"];

const stockOutSchema = new mongoose.Schema(
  {
    book_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Book",
      required: true,
    },
    user_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    qty_removed: {
      type: Number,
      required: true,
      default: 0,
    },
    previous_qty: {
      type: Number,
      required: true,
      default: 0,
    },
    new_qty: {
      type: Number,
      required: true,
      default: 0,
    },
    reason: {
      type: String,
      enum: REASON_TYPES,
      required: true,
    },
    created_at: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  },
);

const StockOut = mongoose.model("StockOut", stockOutSchema);
module.exports = StockOut;
