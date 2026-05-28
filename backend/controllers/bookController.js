const Book = require("../models/bookModel");
const Category = require("../models/categoryModel"); // ← assign it
const User = require("../models/userModel");
const Transaction = require("../models/transactionModel");
const StockOut = require("../models/stockOutModel");
const StockIn = require("../models/stockInModel");
// Helper to format book object
const formatBook = (book) => ({
  ...book.toObject(),
  id: book._id,
  _id: undefined,
  __v: undefined,
});

/////Get All Book

exports.getBooks = async (req, res) => {
  try {
    const books = await Book.find()
      .populate("category_id", "name")
      .populate("userId", "name email")
      .sort({ created_at: -1 });

    res.status(200).json({
      success: true,
      data: books.map(formatBook),
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

///for adding new book

exports.AddNewBook = async (req, res) => {
  try {
    const { book_name, isbn, qty, price, category, date_added } = req.body;

    let categoryDoc = await Category.findOne({ name: category });
    if (!categoryDoc) {
      categoryDoc = await Category.create({ name: category });
    }

    const bookImage = req.file
      ? `${req.protocol}://${req.get("host")}/uploads/${req.file.filename}`
      : null;

    const newBook = await Book.create({
      book_name,
      isbn: String(isbn).trim(),
      qty: Number(qty),
      price: Number(price),
      category_id: categoryDoc._id,
      bookImage,
      date_added: date_added || new Date(),
    });

    const populated = await newBook.populate([
      { path: "category_id", select: "name" },
    ]);

    res.status(201).json({ success: true, data: formatBook(populated) });
  } catch (error) {
    if (error.code === 11000) {
      const field = Object.keys(error.keyValue)[0];
      return res.status(409).json({
        success: false,
        message: `A book with this ${field} already exists`,
      });
    }
    res.status(500).json({ success: false, message: error.message });
  }
};

/////for delete book
exports.deleteBook = async (req, res) => {
  try {
    const { id } = req.params;

    // delete related records first
    await StockOut.deleteMany({ book_id: id });
    await StockIn.deleteMany({ book_id: id });
    await Transaction.deleteMany({ book_id: id });

    // delete book itself
    const deletedBook = await Book.findByIdAndDelete(id);

    if (!deletedBook) {
      return res
        .status(404)
        .json({ success: false, message: "Book not found" });
    }

    res
      .status(200)
      .json({ success: true, message: "Book deleted successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

//////get book by name
exports.getBookByName = async (req, res) => {
  try {
    const { search } = req.query;

    const books = await Book.find({
      book_name: {
        $regex: search,
        $options: "i",
      },
    });

    res.status(200).json({
      success: true,
      data: books.map(formatBook),
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

///////get book
exports.getBook = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({
        success: false,
        message: "Book id is required",
      });
    }

    const book = await Book.findById(id)
      .populate("category_id", "name")
      .populate("userId", "name email");

    if (!book) {
      return res.status(404).json({
        success: false,
        message: "Book not found",
      });
    }

    res.status(200).json({
      success: true,
      data: formatBook(book),
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.editBook = async (req, res) => {
  try {
    const { id } = req.params;
    const { bookname } = req.body;

    let book = await Book.findById(id);

    if (!book) {
      return res.status(404).json({
        success: false,
        message: "Book not found",
      });
    }

    if (req.file) {
      const imageUrl = `http://localhost:5000/uploads/${req.file.filename}`;
      book.bookImage = imageUrl;
    }

    if (bookname) {
      book.book_name = bookname;
    }

    const updatedBook = await book.save();

    res.status(200).json({
      success: true,
      data: formatBook(updatedBook),
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
