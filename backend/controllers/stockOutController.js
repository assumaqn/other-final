const mongoose = require("mongoose");
const Book = require("../models/bookModel");
const Transaction = require("../models/transactionModel");
const StockOut = require("../models/stockOutModel");

exports.getStockOut = async (req, res) => {
  try {
    const stockOut = await StockOut.find()
      .populate({
        path: "book_id",
        select: "book_name price category_id",
        populate: {
          path: "category_id",
          select: "name",
        },
      })
      .populate("user_id", "name")
      .sort({ created_at: -1 });

    res.status(200).json({
      success: true,
      data: stockOut,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch stock out data",
    });
  }
};

////Remove from stock

exports.removeStock = async (req, res) => {
  try {
    const { id } = req.params;
    const { newQty, previous_qty, qty_removed, reason, userId } = req.body;

    // 1. Reduce book quantity
    const book = await Book.findByIdAndUpdate(
      id,
      { qty: newQty },
      { new: true },
    );

    if (!book) {
      return res
        .status(404)
        .json({ success: false, message: "Book not found" });
    }

    // 2. Transaction log
    await Transaction.create({
      book_id: id,
      type: "stock-Out",
      qty: qty_removed,
      action_by: userId,
      created_at: new Date(),
    });

    // 3. StockOut log
    await StockOut.create({
      book_id: id,
      user_id: userId,
      qty_removed,
      previous_qty,
      new_qty: newQty,
      reason,
    });

    res.status(200).json({ success: true, data: book });
  } catch (error) {
    console.log("removeStock error:", error.message);
    res.status(500).json({ success: false, message: error.message });
  }
};
