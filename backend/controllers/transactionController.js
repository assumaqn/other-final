const Transaction = require("../models/transactionModel");

exports.getTransaction = async (req, res) => {
  try {
    const transactions = await Transaction.find()
      .populate("book_id", "book_name")
      .populate("action_by", "name")
      .sort({ created_at: -1 });

    res.status(200).json({
      success: true,
      data: transactions,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "there was an error on getting transaction",
    });
  }
};
