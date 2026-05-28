const express = require("express");
const router = express.Router();
const {
  getStockOut,
  removeStock,
} = require("../controllers/stockOutController");
router.get("/", getStockOut);
router.put("/remove-stock/:id", removeStock);
module.exports = router;
