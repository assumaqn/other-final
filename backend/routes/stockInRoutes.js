const express = require("express");
const router = express.Router();
const { getStockin, updateQty } = require("../controllers/stockInController");
router.get("/", getStockin);
router.put("/update-qty/:id", updateQty);
module.exports = router;
