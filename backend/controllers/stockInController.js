const StockIn = require("../models/stockInModel");
const Book = require("../models/bookModel");
const Transaction = require("../models/transactionModel");

exports.getStockin = async (req, res) => {
  try {
    const stock = await StockIn.find()
      .populate("book_id", "book_name")
      .populate("user_id", "name")
      .sort({ created_at: -1 });

    res.status(200).json({
      success: true,
      data: stock,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "There was an Error in getting the Stock in",
    });
  }
};

////This to update the quantity
exports.updateQty = async (req, res) => {
  try {
    const { id } = req.params;
    const { qty_added, previous_qty, newQty, userId } = req.body;

    // 1. Update book quantity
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

    // 2. Insert transaction log
    await Transaction.create({
      book_id: id,
      type: "stock-In",
      qty: qty_added,
      action_by: userId,
      created_at: new Date(),
    });

    // 3. Insert stock-in log
    await StockIn.create({
      book_id: id,
      user_id: userId,
      qty_added,
      previous_qty,
      new_qty: newQty,
    });

    res.status(200).json({ success: true, data: book });
  } catch (error) {
    console.log("updateQty error:", error.message);
    res.status(500).json({ success: false, message: error.message });
  }
};
