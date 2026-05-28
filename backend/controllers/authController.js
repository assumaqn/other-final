const mongoose = require("mongoose");
const User = require("../models/userModel");
const Book = require("../models/bookModel");
const StockIn = require("../models/stockInModel");
const StockOut = require("../models/stockOutModel");
const Transaction = require("../models/transactionModel");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

// ... rest of your controller code
const JWT_SECRET = process.env.JWT_SECRET || "your_secret_key";

// ─── SIGN UP ────────────────────────────────────────────
exports.signUp = async (req, res) => {
  try {
    const { email, password, fullName, role } = req.body;

    const avatar = req.file
      ? `${req.protocol}://${req.get("host")}/uploads/${req.file.filename}`
      : null;

    const existing = await User.findOne({ email });
    if (existing) {
      return res
        .status(400)
        .json({ success: false, message: "Email already in use" });
    }

    const hashedPassword = await bcrypt.hash(password, 12);
    const _id = new mongoose.Types.ObjectId();

    const user = await User.create({
      _id,
      userId: _id,
      email,
      password: hashedPassword,
      name: fullName,
      role: role || "staff",
      avatar,
      is_new_user: true,
    });

    const token = jwt.sign({ id: user._id, role: user.role }, JWT_SECRET, {
      expiresIn: "1h",
    });

    res.status(201).json({
      success: true,
      token,
      user: {
        id: user._id,
        email: user.email,
        name: user.name,
        role: user.role,
        avatar: user.avatar,
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// ─── SIGN IN ────────────────────────────────────────────
exports.signIn = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res
        .status(401)
        .json({ success: false, message: "Invalid email or password" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res
        .status(401)
        .json({ success: false, message: "Invalid email or password" });
    }

    const token = jwt.sign({ id: user._id, role: user.role }, JWT_SECRET, {
      expiresIn: "1h",
    });

    res.status(200).json({
      success: true,
      token,
      user: {
        id: user._id,
        email: user.email,
        name: user.name,
        role: user.role,
        avatar: user.avatar,
        is_new_user: user.is_new_user,
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// ─── GET ME ─────────────────────────────────────────────
exports.getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");
    if (!user) {
      return res
        .status(404)
        .json({ success: false, message: "User not found" });
    }

    res.status(200).json({
      success: true,
      user: {
        id: user._id,
        email: user.email,
        name: user.name,
        role: user.role,
        avatar: user.avatar,
        is_new_user: user.is_new_user,
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

////// Update
exports.updateUserPass = async (req, res) => {
  try {
    const { id } = req.params;
    const { password, is_new_user } = req.body;

    const user = await User.findById(id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    // update password
    if (password) {
      user.password = await bcrypt.hash(password, 12);
    }

    // update avatar
    if (req.file) {
      user.avatar = `http://localhost:5000/uploads/${req.file.filename}`;
    }

    // update onboarding flag
    user.is_new_user = is_new_user;

    await user.save();

    res.status(200).json({
      success: true,
      data: user,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/////get all users
exports.getUsers = async (req, res) => {
  try {
    const users = await User.find().select("name email role avatar userId");
    //                                                              ↑ add userId if you need it
    res.status(200).json({ success: true, data: users });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
////delete user
// exports.deleteUser = async (req, res) => {
//   try {
//     const { id } = req.params;

//     const user = await User.findById(id);
//     if (!user) {
//       return res
//         .status(404)
//         .json({ success: false, message: "User not found" });
//     }

//     // 1. find all books added by this user
//     const books = await Book.find({ userId: id });
//     const bookIds = books.map((book) => book._id);

//     // 2. delete stock in/out and transactions for those books
//     await StockIn.deleteMany({ book_id: { $in: bookIds } });
//     await StockOut.deleteMany({ book_id: { $in: bookIds } });
//     await Transaction.deleteMany({ book_id: { $in: bookIds } });

//     // // 3. delete the books themselves
//     await Book.deleteMany({ userId: id });

//     // // 4. delete transactions and stock logs where user was the actor
//     await Transaction.deleteMany({ action_by: id });
//     await StockIn.deleteMany({ user_id: id });
//     await StockOut.deleteMany({ user_id: id });

//     // 5. finally delete the user
//     await User.findByIdAndDelete(id);

//     res
//       .status(200)
//       .json({ success: true, message: "User and all related data deleted" });
//   } catch (error) {
//     res.status(500).json({ success: false, message: error.message });
//   }
// };

exports.deleteUser = async (req, res) => {
  try {
    const { id } = req.params;

    const user = await User.findById(id);
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    if (user.isDeleted) {
      return res.status(400).json({ success: false, message: "User is already deleted" });
    }

    await User.findByIdAndUpdate(id, {
      isDeleted: true,
      name: `${user.name}(deleted accc)`,   // preserved in all logs automatically
      email: `deleted_${id}@deleted.com`,    // frees up the unique email constraint
      password: "DELETED",                   // blocks login
      avatar: null,
    });

    res.status(200).json({
      success: true,
      message: `User "${user.name}" soft-deleted successfully.`,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};