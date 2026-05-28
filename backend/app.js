const express = require("express");
const cors = require("cors");

const app = express();
const path = require("path");

app.use(cors());
app.use(express.json());

// routes
app.use("/uploads", express.static(path.join(__dirname, "uploads")));
app.use("/api/books", require("./routes/bookRoutes"));
app.use("/api/categories", require("./routes/categoryRoutes"));
app.use("/api/stockin", require("./routes/stockInRoutes"));
app.use("/api/stockout", require("./routes/stockOutRoutes"));
app.use("/api/transactions", require("./routes/transactionRoutes"));
app.use("/api/auth", require("./routes/authRoutes"));


module.exports = app;
