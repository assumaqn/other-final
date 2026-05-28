const mongoose = require("mongoose");

const stockInSchema = new mongoose.Schema(
  {
    created_at: {
      type: Date,
      default: Date.now,
    },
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
    qty_added: {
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
  },
  {
    timestamps: true,
  },
);

const StockIn = mongoose.model("StockIn", stockInSchema);
module.exports = StockIn;
