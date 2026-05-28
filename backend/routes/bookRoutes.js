const express = require("express");
const router = express.Router();
const upload = require("../middleware/upload");
const {
  getBooks,
  AddNewBook,
  getBookByName,
  getBook,
  editBook,
  deleteBook,
} = require("../controllers/bookController.js");

router.get("/", getBooks);
router.get("/search", getBookByName);
router.get("/:id", getBook);
router.post("/", upload.single("image"), AddNewBook);
router.put("/:id", upload.single("image"), editBook);
router.delete("/:id", deleteBook);

module.exports = router;
