const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const { User, Category, Book } = require("./models");
const StockIn = require("./models/stockInModel");
const StockOut = require("./models/stockOutModel");
const Transaction = require("./models/transactionModel");

require("dotenv").config();

const MONGO_URI = "mongodb://localhost:27017/marufDb";

async function seed() {
  await mongoose.connect(MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  });

  console.log("✅ Connected to MongoDB");
  console.log("📌 Database:", mongoose.connection.name);

  // Clear existing data
  await User.deleteMany({});
  await Category.deleteMany({});
  await Book.deleteMany({});
  await StockIn.deleteMany({});
  await StockOut.deleteMany({});
  await Transaction.deleteMany({});
  console.log("🗑️  Cleared existing data");

  // ─── 1. USERS ───────────────────────────────────────────
  const hashedPassword = await bcrypt.hash("password123", 12);

  const userDocs = [
    {
      email: "admin@bookstore.com",
      role: "staff",
      name: "Solomon Tadesse",
      avatar: "https://i.pravatar.cc/150?img=1",
      is_new_user: false,
    },
    {
      email: "manager@bookstore.com",
      role: "manager",
      name: "Tigist Haile",
      avatar: "https://i.pravatar.cc/150?img=6",
      is_new_user: false,
    },
    {
      email: "staff1@bookstore.com",
      role: "staff",
      name: "Mekdes Alemu",
      avatar: "https://i.pravatar.cc/150?img=2",
      is_new_user: false,
    },
    {
      email: "staff2@bookstore.com",
      role: "staff",
      name: "Yonas Bekele",
      avatar: "https://i.pravatar.cc/150?img=3",
      is_new_user: true,
    },
    {
      email: "staff3@bookstore.com",
      role: "staff",
      name: "Hana Girma",
      avatar: "https://i.pravatar.cc/150?img=4",
      is_new_user: false,
    },
    {
      email: "staff4@bookstore.com",
      role: "staff",
      name: "Dawit Mengistu",
      avatar: "https://i.pravatar.cc/150?img=5",
      is_new_user: true,
    },
    {
      email: "staff5@bookstore.com",
      role: "staff",
      name: "Biruk Tesfaye",
      avatar: "https://i.pravatar.cc/150?img=7",
      is_new_user: false,
    },
  ].map((u) => {
    const _id = new mongoose.Types.ObjectId();
    return { ...u, _id, userId: _id, password: hashedPassword };
  });

  const users = await User.insertMany(userDocs);
  console.log("✅ Users seeded:", users.length);

  // ─── 2. CATEGORIES ──────────────────────────────────────
  const categories = await Category.insertMany([
    { name: "Fiction" }, // 0
    { name: "Non-Fiction" }, // 1
    { name: "Science" }, // 2
    { name: "Technology" }, // 3
    { name: "History" }, // 4
    { name: "Philosophy" }, // 5
    { name: "Biography" }, // 6
    { name: "Self-Help" }, // 7
    { name: "Economics" }, // 8
    { name: "Psychology" }, // 9
  ]);
  console.log("✅ Categories seeded:", categories.length);

  // ─── 3. BOOKS ───────────────────────────────────────────
  const books = await Book.insertMany([
    // Fiction [0,1,2]
    {
      book_name: "The Alchemist",
      isbn: "978-0062315007",
      category_id: categories[0]._id,
      qty: 25,
      price: 12.99,
      bookImage: "https://covers.openlibrary.org/b/isbn/9780062315007-M.jpg",
      userId: users[0]._id,
    },
    {
      book_name: "1984",
      isbn: "978-0451524935",
      category_id: categories[0]._id,
      qty: 35,
      price: 10.99,
      bookImage: "https://covers.openlibrary.org/b/isbn/9780451524935-M.jpg",
      userId: users[1]._id,
    },
    {
      book_name: "To Kill a Mockingbird",
      isbn: "978-0061935466",
      category_id: categories[0]._id,
      qty: 20,
      price: 13.49,
      bookImage: "https://covers.openlibrary.org/b/isbn/9780061935466-M.jpg",
      userId: users[2]._id,
    },
    // Non-Fiction [3,4]
    {
      book_name: "Atomic Habits",
      isbn: "978-0735211292",
      category_id: categories[1]._id,
      qty: 40,
      price: 16.99,
      bookImage: "https://covers.openlibrary.org/b/isbn/9780735211292-M.jpg",
      userId: users[1]._id,
    },
    {
      book_name: "Educated",
      isbn: "978-0399590504",
      category_id: categories[1]._id,
      qty: 18,
      price: 15.99,
      bookImage: "https://covers.openlibrary.org/b/isbn/9780399590504-M.jpg",
      userId: users[3]._id,
    },
    // Science [5,6]
    {
      book_name: "A Brief History of Time",
      isbn: "978-0553380163",
      category_id: categories[2]._id,
      qty: 15,
      price: 14.5,
      bookImage: "https://covers.openlibrary.org/b/isbn/9780553380163-M.jpg",
      userId: users[0]._id,
    },
    {
      book_name: "The Gene",
      isbn: "978-1476733524",
      category_id: categories[2]._id,
      qty: 12,
      price: 17.99,
      bookImage: "https://covers.openlibrary.org/b/isbn/9781476733524-M.jpg",
      userId: users[4]._id,
    },
    // Technology [7,8,9]
    {
      book_name: "Clean Code",
      isbn: "978-0132350884",
      category_id: categories[3]._id,
      qty: 30,
      price: 35.0,
      bookImage: "https://covers.openlibrary.org/b/isbn/9780132350884-M.jpg",
      userId: users[1]._id,
    },
    {
      book_name: "The Pragmatic Programmer",
      isbn: "978-0135957059",
      category_id: categories[3]._id,
      qty: 22,
      price: 49.99,
      bookImage: "https://covers.openlibrary.org/b/isbn/9780135957059-M.jpg",
      userId: users[5]._id,
    },
    {
      book_name: "You Don't Know JS",
      isbn: "978-1491924464",
      category_id: categories[3]._id,
      qty: 27,
      price: 29.99,
      bookImage: "https://covers.openlibrary.org/b/isbn/9781491924464-M.jpg",
      userId: users[6]._id,
    },
    // History [10,11]
    {
      book_name: "Sapiens",
      isbn: "978-0062316097",
      category_id: categories[4]._id,
      qty: 20,
      price: 18.99,
      bookImage: "https://covers.openlibrary.org/b/isbn/9780062316097-M.jpg",
      userId: users[2]._id,
    },
    {
      book_name: "Guns, Germs, and Steel",
      isbn: "978-0393354324",
      category_id: categories[4]._id,
      qty: 14,
      price: 17.5,
      bookImage: "https://covers.openlibrary.org/b/isbn/9780393354324-M.jpg",
      userId: users[0]._id,
    },
    // Philosophy [12,13]
    {
      book_name: "Meditations",
      isbn: "978-0140449334",
      category_id: categories[5]._id,
      qty: 30,
      price: 9.99,
      bookImage: "https://covers.openlibrary.org/b/isbn/9780140449334-M.jpg",
      userId: users[3]._id,
    },
    {
      book_name: "The Republic",
      isbn: "978-0140455113",
      category_id: categories[5]._id,
      qty: 10,
      price: 11.99,
      bookImage: "https://covers.openlibrary.org/b/isbn/9780140455113-M.jpg",
      userId: users[4]._id,
    },
    // Biography [14,15]
    {
      book_name: "Steve Jobs",
      isbn: "978-1451648539",
      category_id: categories[6]._id,
      qty: 16,
      price: 19.99,
      bookImage: "https://covers.openlibrary.org/b/isbn/9781451648539-M.jpg",
      userId: users[5]._id,
    },
    {
      book_name: "Long Walk to Freedom",
      isbn: "978-0316548182",
      category_id: categories[6]._id,
      qty: 13,
      price: 16.5,
      bookImage: "https://covers.openlibrary.org/b/isbn/9780316548182-M.jpg",
      userId: users[6]._id,
    },
    // Self-Help [16,17]
    {
      book_name: "The 7 Habits",
      isbn: "978-1982137274",
      category_id: categories[7]._id,
      qty: 45,
      price: 14.99,
      bookImage: "https://covers.openlibrary.org/b/isbn/9781982137274-M.jpg",
      userId: users[0]._id,
    },
    {
      book_name: "Think and Grow Rich",
      isbn: "978-1585424337",
      category_id: categories[7]._id,
      qty: 38,
      price: 12.49,
      bookImage: "https://covers.openlibrary.org/b/isbn/9781585424337-M.jpg",
      userId: users[1]._id,
    },
    // Economics [18,19]
    {
      book_name: "Freakonomics",
      isbn: "978-0060731335",
      category_id: categories[8]._id,
      qty: 22,
      price: 15.0,
      bookImage: "https://covers.openlibrary.org/b/isbn/9780060731335-M.jpg",
      userId: users[2]._id,
    },
    {
      book_name: "The Wealth of Nations",
      isbn: "978-0679783367",
      category_id: categories[8]._id,
      qty: 8,
      price: 22.99,
      bookImage: "https://covers.openlibrary.org/b/isbn/9780679783367-M.jpg",
      userId: users[3]._id,
    },
    // Psychology [20,21]
    {
      book_name: "Thinking, Fast and Slow",
      isbn: "978-0374533557",
      category_id: categories[9]._id,
      qty: 28,
      price: 17.0,
      bookImage: "https://covers.openlibrary.org/b/isbn/9780374533557-M.jpg",
      userId: users[4]._id,
    },
    {
      book_name: "The Power of Now",
      isbn: "978-1577314806",
      category_id: categories[9]._id,
      qty: 33,
      price: 13.99,
      bookImage: "https://covers.openlibrary.org/b/isbn/9781577314806-M.jpg",
      userId: users[5]._id,
    },
  ]);
  console.log("✅ Books seeded:", books.length);

  // ─── 4. STOCK IN ────────────────────────────────────────
  const stockInDocs = [
    {
      book_id: books[0]._id,
      user_id: users[0]._id,
      qty_added: 10,
      previous_qty: 15,
      new_qty: 25,
      created_at: new Date("2026-01-05"),
    },
    {
      book_id: books[1]._id,
      user_id: users[1]._id,
      qty_added: 15,
      previous_qty: 20,
      new_qty: 35,
      created_at: new Date("2026-01-10"),
    },
    {
      book_id: books[2]._id,
      user_id: users[2]._id,
      qty_added: 5,
      previous_qty: 15,
      new_qty: 20,
      created_at: new Date("2026-01-15"),
    },
    {
      book_id: books[3]._id,
      user_id: users[0]._id,
      qty_added: 20,
      previous_qty: 20,
      new_qty: 40,
      created_at: new Date("2026-02-01"),
    },
    {
      book_id: books[4]._id,
      user_id: users[1]._id,
      qty_added: 8,
      previous_qty: 10,
      new_qty: 18,
      created_at: new Date("2026-02-10"),
    },
    {
      book_id: books[5]._id,
      user_id: users[3]._id,
      qty_added: 5,
      previous_qty: 10,
      new_qty: 15,
      created_at: new Date("2026-02-15"),
    },
    {
      book_id: books[7]._id,
      user_id: users[0]._id,
      qty_added: 10,
      previous_qty: 20,
      new_qty: 30,
      created_at: new Date("2026-03-01"),
    },
    {
      book_id: books[8]._id,
      user_id: users[5]._id,
      qty_added: 12,
      previous_qty: 10,
      new_qty: 22,
      created_at: new Date("2026-03-10"),
    },
    {
      book_id: books[10]._id,
      user_id: users[2]._id,
      qty_added: 10,
      previous_qty: 10,
      new_qty: 20,
      created_at: new Date("2026-03-20"),
    },
    {
      book_id: books[16]._id,
      user_id: users[0]._id,
      qty_added: 15,
      previous_qty: 30,
      new_qty: 45,
      created_at: new Date("2026-04-01"),
    },
    {
      book_id: books[12]._id,
      user_id: users[3]._id,
      qty_added: 20,
      previous_qty: 10,
      new_qty: 30,
      created_at: new Date("2026-04-05"),
    },
    {
      book_id: books[14]._id,
      user_id: users[5]._id,
      qty_added: 10,
      previous_qty: 6,
      new_qty: 16,
      created_at: new Date("2026-05-01"),
    },
    {
      book_id: books[18]._id,
      user_id: users[2]._id,
      qty_added: 12,
      previous_qty: 10,
      new_qty: 22,
      created_at: new Date("2026-05-05"),
    },
    {
      book_id: books[20]._id,
      user_id: users[4]._id,
      qty_added: 10,
      previous_qty: 18,
      new_qty: 28,
      created_at: new Date("2026-05-10"),
    },
    {
      book_id: books[0]._id,
      user_id: users[1]._id,
      qty_added: 15,
      previous_qty: 10,
      new_qty: 25,
      created_at: new Date("2026-06-01"),
    },
    {
      book_id: books[9]._id,
      user_id: users[6]._id,
      qty_added: 10,
      previous_qty: 17,
      new_qty: 27,
      created_at: new Date("2026-06-05"),
    },
  ];

  const stockIns = await StockIn.insertMany(stockInDocs);
  console.log("✅ StockIn seeded:", stockIns.length);

  // ─── 5. STOCK OUT ───────────────────────────────────────
  const stockOutDocs = [
    // ── JANUARY ─────────────────────────────────────────
    // Fiction
    {
      book_id: books[0]._id,
      user_id: users[1]._id,
      qty_removed: 5,
      previous_qty: 25,
      new_qty: 20,
      reason: "sale",
      created_at: new Date("2026-01-08"),
    },
    {
      book_id: books[1]._id,
      user_id: users[2]._id,
      qty_removed: 3,
      previous_qty: 35,
      new_qty: 32,
      reason: "sale",
      created_at: new Date("2026-01-12"),
    },
    {
      book_id: books[2]._id,
      user_id: users[0]._id,
      qty_removed: 4,
      previous_qty: 20,
      new_qty: 16,
      reason: "sale",
      created_at: new Date("2026-01-18"),
    },
    // Non-Fiction
    {
      book_id: books[3]._id,
      user_id: users[3]._id,
      qty_removed: 3,
      previous_qty: 40,
      new_qty: 37,
      reason: "sale",
      created_at: new Date("2026-01-14"),
    },
    {
      book_id: books[4]._id,
      user_id: users[1]._id,
      qty_removed: 2,
      previous_qty: 18,
      new_qty: 16,
      reason: "sale",
      created_at: new Date("2026-01-22"),
    },
    // Science
    {
      book_id: books[5]._id,
      user_id: users[4]._id,
      qty_removed: 2,
      previous_qty: 15,
      new_qty: 13,
      reason: "sale",
      created_at: new Date("2026-01-16"),
    },
    // Technology
    {
      book_id: books[7]._id,
      user_id: users[0]._id,
      qty_removed: 2,
      previous_qty: 30,
      new_qty: 28,
      reason: "sale",
      created_at: new Date("2026-01-20"),
    },
    // History
    {
      book_id: books[10]._id,
      user_id: users[2]._id,
      qty_removed: 3,
      previous_qty: 20,
      new_qty: 17,
      reason: "sale",
      created_at: new Date("2026-01-24"),
    },
    // Self-Help
    {
      book_id: books[16]._id,
      user_id: users[5]._id,
      qty_removed: 4,
      previous_qty: 45,
      new_qty: 41,
      reason: "sale",
      created_at: new Date("2026-01-26"),
    },
    // Damaged/Lost
    {
      book_id: books[6]._id,
      user_id: users[3]._id,
      qty_removed: 1,
      previous_qty: 12,
      new_qty: 11,
      reason: "damaged",
      created_at: new Date("2026-01-28"),
    },

    // ── FEBRUARY ────────────────────────────────────────
    // Fiction
    {
      book_id: books[0]._id,
      user_id: users[1]._id,
      qty_removed: 4,
      previous_qty: 20,
      new_qty: 16,
      reason: "sale",
      created_at: new Date("2026-02-04"),
    },
    {
      book_id: books[2]._id,
      user_id: users[3]._id,
      qty_removed: 3,
      previous_qty: 16,
      new_qty: 13,
      reason: "sale",
      created_at: new Date("2026-02-12"),
    },
    // Non-Fiction
    {
      book_id: books[3]._id,
      user_id: users[2]._id,
      qty_removed: 4,
      previous_qty: 37,
      new_qty: 33,
      reason: "sale",
      created_at: new Date("2026-02-08"),
    },
    {
      book_id: books[4]._id,
      user_id: users[3]._id,
      qty_removed: 4,
      previous_qty: 16,
      new_qty: 12,
      reason: "sale",
      created_at: new Date("2026-02-20"),
    },
    // Science
    {
      book_id: books[5]._id,
      user_id: users[0]._id,
      qty_removed: 3,
      previous_qty: 13,
      new_qty: 10,
      reason: "sale",
      created_at: new Date("2026-02-15"),
    },
    {
      book_id: books[6]._id,
      user_id: users[4]._id,
      qty_removed: 2,
      previous_qty: 11,
      new_qty: 9,
      reason: "sale",
      created_at: new Date("2026-02-22"),
    },
    // Technology
    {
      book_id: books[8]._id,
      user_id: users[5]._id,
      qty_removed: 2,
      previous_qty: 22,
      new_qty: 20,
      reason: "sale",
      created_at: new Date("2026-02-10"),
    },
    // History
    {
      book_id: books[11]._id,
      user_id: users[1]._id,
      qty_removed: 3,
      previous_qty: 14,
      new_qty: 11,
      reason: "sale",
      created_at: new Date("2026-02-18"),
    },
    // Philosophy
    {
      book_id: books[12]._id,
      user_id: users[3]._id,
      qty_removed: 4,
      previous_qty: 30,
      new_qty: 26,
      reason: "sale",
      created_at: new Date("2026-02-25"),
    },
    // Damaged
    {
      book_id: books[16]._id,
      user_id: users[4]._id,
      qty_removed: 2,
      previous_qty: 41,
      new_qty: 39,
      reason: "damaged",
      created_at: new Date("2026-02-27"),
    },

    // ── MARCH ───────────────────────────────────────────
    // Fiction
    {
      book_id: books[1]._id,
      user_id: users[2]._id,
      qty_removed: 5,
      previous_qty: 32,
      new_qty: 27,
      reason: "sale",
      created_at: new Date("2026-03-03"),
    },
    {
      book_id: books[2]._id,
      user_id: users[0]._id,
      qty_removed: 3,
      previous_qty: 13,
      new_qty: 10,
      reason: "sale",
      created_at: new Date("2026-03-14"),
    },
    // Non-Fiction
    {
      book_id: books[3]._id,
      user_id: users[1]._id,
      qty_removed: 5,
      previous_qty: 33,
      new_qty: 28,
      reason: "sale",
      created_at: new Date("2026-03-07"),
    },
    // Science
    {
      book_id: books[5]._id,
      user_id: users[3]._id,
      qty_removed: 2,
      previous_qty: 10,
      new_qty: 8,
      reason: "sale",
      created_at: new Date("2026-03-10"),
    },
    // Technology
    {
      book_id: books[7]._id,
      user_id: users[0]._id,
      qty_removed: 1,
      previous_qty: 28,
      new_qty: 27,
      reason: "lost",
      created_at: new Date("2026-03-05"),
    },
    {
      book_id: books[9]._id,
      user_id: users[6]._id,
      qty_removed: 3,
      previous_qty: 27,
      new_qty: 24,
      reason: "sale",
      created_at: new Date("2026-03-18"),
    },
    // History
    {
      book_id: books[10]._id,
      user_id: users[2]._id,
      qty_removed: 6,
      previous_qty: 17,
      new_qty: 11,
      reason: "sale",
      created_at: new Date("2026-03-25"),
    },
    // Philosophy
    {
      book_id: books[13]._id,
      user_id: users[4]._id,
      qty_removed: 2,
      previous_qty: 10,
      new_qty: 8,
      reason: "sale",
      created_at: new Date("2026-03-20"),
    },
    // Biography
    {
      book_id: books[14]._id,
      user_id: users[5]._id,
      qty_removed: 3,
      previous_qty: 16,
      new_qty: 13,
      reason: "sale",
      created_at: new Date("2026-03-22"),
    },
    // Self-Help
    {
      book_id: books[17]._id,
      user_id: users[1]._id,
      qty_removed: 4,
      previous_qty: 38,
      new_qty: 34,
      reason: "sale",
      created_at: new Date("2026-03-28"),
    },

    // ── APRIL ───────────────────────────────────────────
    // Fiction
    {
      book_id: books[0]._id,
      user_id: users[0]._id,
      qty_removed: 6,
      previous_qty: 16,
      new_qty: 10,
      reason: "sale",
      created_at: new Date("2026-04-03"),
    },
    {
      book_id: books[1]._id,
      user_id: users[3]._id,
      qty_removed: 4,
      previous_qty: 27,
      new_qty: 23,
      reason: "sale",
      created_at: new Date("2026-04-12"),
    },
    // Non-Fiction
    {
      book_id: books[4]._id,
      user_id: users[2]._id,
      qty_removed: 3,
      previous_qty: 12,
      new_qty: 9,
      reason: "sale",
      created_at: new Date("2026-04-08"),
    },
    // Science
    {
      book_id: books[6]._id,
      user_id: users[4]._id,
      qty_removed: 3,
      previous_qty: 9,
      new_qty: 6,
      reason: "sale",
      created_at: new Date("2026-04-10"),
    },
    // Technology
    {
      book_id: books[8]._id,
      user_id: users[5]._id,
      qty_removed: 2,
      previous_qty: 20,
      new_qty: 18,
      reason: "sale",
      created_at: new Date("2026-04-06"),
    },
    {
      book_id: books[9]._id,
      user_id: users[6]._id,
      qty_removed: 3,
      previous_qty: 24,
      new_qty: 21,
      reason: "sale",
      created_at: new Date("2026-04-16"),
    },
    // History
    {
      book_id: books[11]._id,
      user_id: users[0]._id,
      qty_removed: 4,
      previous_qty: 11,
      new_qty: 7,
      reason: "sale",
      created_at: new Date("2026-04-14"),
    },
    // Philosophy
    {
      book_id: books[12]._id,
      user_id: users[3]._id,
      qty_removed: 2,
      previous_qty: 26,
      new_qty: 24,
      reason: "sale",
      created_at: new Date("2026-04-05"),
    },
    // Biography
    {
      book_id: books[15]._id,
      user_id: users[1]._id,
      qty_removed: 3,
      previous_qty: 13,
      new_qty: 10,
      reason: "sale",
      created_at: new Date("2026-04-18"),
    },
    // Self-Help
    {
      book_id: books[16]._id,
      user_id: users[4]._id,
      qty_removed: 3,
      previous_qty: 39,
      new_qty: 36,
      reason: "damaged",
      created_at: new Date("2026-04-10"),
    },
    {
      book_id: books[17]._id,
      user_id: users[1]._id,
      qty_removed: 4,
      previous_qty: 34,
      new_qty: 30,
      reason: "sale",
      created_at: new Date("2026-04-15"),
    },
    // Economics
    {
      book_id: books[18]._id,
      user_id: users[2]._id,
      qty_removed: 3,
      previous_qty: 22,
      new_qty: 19,
      reason: "sale",
      created_at: new Date("2026-04-20"),
    },
    // Psychology
    {
      book_id: books[20]._id,
      user_id: users[5]._id,
      qty_removed: 2,
      previous_qty: 28,
      new_qty: 26,
      reason: "lost",
      created_at: new Date("2026-04-20"),
    },

    // ── MAY ─────────────────────────────────────────────
    // Fiction
    {
      book_id: books[0]._id,
      user_id: users[1]._id,
      qty_removed: 5,
      previous_qty: 10,
      new_qty: 5,
      reason: "sale",
      created_at: new Date("2026-05-05"),
    },
    {
      book_id: books[2]._id,
      user_id: users[3]._id,
      qty_removed: 4,
      previous_qty: 10,
      new_qty: 6,
      reason: "sale",
      created_at: new Date("2026-05-14"),
    },
    // Non-Fiction
    {
      book_id: books[3]._id,
      user_id: users[0]._id,
      qty_removed: 5,
      previous_qty: 28,
      new_qty: 23,
      reason: "sale",
      created_at: new Date("2026-05-08"),
    },
    {
      book_id: books[4]._id,
      user_id: users[2]._id,
      qty_removed: 3,
      previous_qty: 9,
      new_qty: 6,
      reason: "sale",
      created_at: new Date("2026-05-18"),
    },
    // Science
    {
      book_id: books[5]._id,
      user_id: users[4]._id,
      qty_removed: 3,
      previous_qty: 8,
      new_qty: 5,
      reason: "sale",
      created_at: new Date("2026-05-10"),
    },
    // Technology
    {
      book_id: books[7]._id,
      user_id: users[6]._id,
      qty_removed: 4,
      previous_qty: 27,
      new_qty: 23,
      reason: "sale",
      created_at: new Date("2026-05-12"),
    },
    {
      book_id: books[8]._id,
      user_id: users[5]._id,
      qty_removed: 3,
      previous_qty: 18,
      new_qty: 15,
      reason: "sale",
      created_at: new Date("2026-05-20"),
    },
    // History
    {
      book_id: books[10]._id,
      user_id: users[1]._id,
      qty_removed: 4,
      previous_qty: 11,
      new_qty: 7,
      reason: "sale",
      created_at: new Date("2026-05-15"),
    },
    // Philosophy
    {
      book_id: books[12]._id,
      user_id: users[0]._id,
      qty_removed: 5,
      previous_qty: 24,
      new_qty: 19,
      reason: "sale",
      created_at: new Date("2026-05-07"),
    },
    {
      book_id: books[13]._id,
      user_id: users[3]._id,
      qty_removed: 2,
      previous_qty: 8,
      new_qty: 6,
      reason: "sale",
      created_at: new Date("2026-05-22"),
    },
    // Biography
    {
      book_id: books[14]._id,
      user_id: users[4]._id,
      qty_removed: 4,
      previous_qty: 13,
      new_qty: 9,
      reason: "sale",
      created_at: new Date("2026-05-17"),
    },
    // Self-Help
    {
      book_id: books[16]._id,
      user_id: users[2]._id,
      qty_removed: 5,
      previous_qty: 36,
      new_qty: 31,
      reason: "sale",
      created_at: new Date("2026-05-09"),
    },
    {
      book_id: books[17]._id,
      user_id: users[6]._id,
      qty_removed: 4,
      previous_qty: 30,
      new_qty: 26,
      reason: "sale",
      created_at: new Date("2026-05-23"),
    },
    // Economics
    {
      book_id: books[18]._id,
      user_id: users[0]._id,
      qty_removed: 4,
      previous_qty: 19,
      new_qty: 15,
      reason: "sale",
      created_at: new Date("2026-05-11"),
    },
    {
      book_id: books[19]._id,
      user_id: users[3]._id,
      qty_removed: 2,
      previous_qty: 8,
      new_qty: 6,
      reason: "sale",
      created_at: new Date("2026-05-25"),
    },
    // Psychology
    {
      book_id: books[20]._id,
      user_id: users[5]._id,
      qty_removed: 3,
      previous_qty: 26,
      new_qty: 23,
      reason: "sale",
      created_at: new Date("2026-05-13"),
    },
    {
      book_id: books[21]._id,
      user_id: users[1]._id,
      qty_removed: 4,
      previous_qty: 33,
      new_qty: 29,
      reason: "sale",
      created_at: new Date("2026-05-26"),
    },
    // Damaged/Lost
    {
      book_id: books[9]._id,
      user_id: users[2]._id,
      qty_removed: 1,
      previous_qty: 21,
      new_qty: 20,
      reason: "damaged",
      created_at: new Date("2026-05-28"),
    },

    // ── JUNE ────────────────────────────────────────────
    // Fiction
    {
      book_id: books[1]._id,
      user_id: users[0]._id,
      qty_removed: 6,
      previous_qty: 23,
      new_qty: 17,
      reason: "sale",
      created_at: new Date("2026-06-04"),
    },
    {
      book_id: books[2]._id,
      user_id: users[3]._id,
      qty_removed: 3,
      previous_qty: 6,
      new_qty: 3,
      reason: "sale",
      created_at: new Date("2026-06-15"),
    },
    // Non-Fiction
    {
      book_id: books[3]._id,
      user_id: users[2]._id,
      qty_removed: 6,
      previous_qty: 23,
      new_qty: 17,
      reason: "sale",
      created_at: new Date("2026-06-06"),
    },
    // Science
    {
      book_id: books[6]._id,
      user_id: users[4]._id,
      qty_removed: 3,
      previous_qty: 6,
      new_qty: 3,
      reason: "sale",
      created_at: new Date("2026-06-10"),
    },
    // Technology
    {
      book_id: books[9]._id,
      user_id: users[6]._id,
      qty_removed: 4,
      previous_qty: 20,
      new_qty: 16,
      reason: "sale",
      created_at: new Date("2026-06-08"),
    },
    // History
    {
      book_id: books[11]._id,
      user_id: users[1]._id,
      qty_removed: 3,
      previous_qty: 7,
      new_qty: 4,
      reason: "sale",
      created_at: new Date("2026-06-12"),
    },
    // Philosophy
    {
      book_id: books[12]._id,
      user_id: users[0]._id,
      qty_removed: 4,
      previous_qty: 19,
      new_qty: 15,
      reason: "sale",
      created_at: new Date("2026-06-09"),
    },
    // Biography
    {
      book_id: books[15]._id,
      user_id: users[5]._id,
      qty_removed: 4,
      previous_qty: 10,
      new_qty: 6,
      reason: "sale",
      created_at: new Date("2026-06-14"),
    },
    // Self-Help
    {
      book_id: books[16]._id,
      user_id: users[3]._id,
      qty_removed: 5,
      previous_qty: 31,
      new_qty: 26,
      reason: "sale",
      created_at: new Date("2026-06-07"),
    },
    // Economics
    {
      book_id: books[18]._id,
      user_id: users[2]._id,
      qty_removed: 3,
      previous_qty: 15,
      new_qty: 12,
      reason: "sale",
      created_at: new Date("2026-06-16"),
    },
    // Psychology
    {
      book_id: books[21]._id,
      user_id: users[4]._id,
      qty_removed: 5,
      previous_qty: 29,
      new_qty: 24,
      reason: "sale",
      created_at: new Date("2026-06-18"),
    },
    // Lost
    {
      book_id: books[13]._id,
      user_id: users[6]._id,
      qty_removed: 1,
      previous_qty: 6,
      new_qty: 5,
      reason: "lost",
      created_at: new Date("2026-06-20"),
    },
  ];

  const stockOuts = await StockOut.insertMany(stockOutDocs);
  console.log("✅ StockOut seeded:", stockOuts.length);

  // ─── 6. TRANSACTIONS ────────────────────────────────────
  const transactionDocs = [
    ...stockInDocs.map((s) => ({
      book_id: s.book_id,
      type: "stock-In",
      qty: s.qty_added,
      action_by: s.user_id,
      created_at: s.created_at,
    })),
    ...stockOutDocs.map((s) => ({
      book_id: s.book_id,
      type: "stock-Out",
      qty: s.qty_removed,
      action_by: s.user_id,
      created_at: s.created_at,
    })),
  ];

  const transactions = await Transaction.insertMany(transactionDocs);
  console.log("✅ Transactions seeded:", transactions.length);

  console.log("\n🎉 Seed complete!");
  console.log("   DB name     :", mongoose.connection.name);
  console.log(
    "   Users       :",
    users.map((u) => u.name),
  );
  console.log(
    "   Categories  :",
    categories.map((c) => c.name),
  );
  console.log("   Books       :", books.length);
  console.log("   StockIn     :", stockIns.length);
  console.log("   StockOut    :", stockOuts.length);
  console.log("   Transactions:", transactions.length);

  await mongoose.disconnect();
}

seed().catch((err) => {
  console.error("❌ Seed failed:", err.message);
  mongoose.disconnect();
});
