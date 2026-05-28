const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema(
  {
    book_name: { type: String, required: true, trim: true },
    isbn: { type: String, trim: true, default: null, unique: true },
    category_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
      required: true,
    },
    qty: { type: Number, default: 0 },
    price: { type: Number, default: null },
    date_added: { type: Date, default: Date.now },
    bookImage: { type: String, default: null },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: false,
      default: null,
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Book", bookSchema);
