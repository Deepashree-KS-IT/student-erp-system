const express = require("express");

const router = express.Router();

const {
  getFees,
  addFee,
  deleteFee,
} = require("../controllers/feeController");

router.get("/", getFees);

router.post("/", addFee);

router.delete("/:id", deleteFee);

module.exports = router;