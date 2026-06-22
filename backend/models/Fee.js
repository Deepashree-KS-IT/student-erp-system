const mongoose = require("mongoose");

const feeSchema = new mongoose.Schema(
  {
    student: {
      type: String,
      required: true,
    },

    amount: {
      type: Number,
      required: true,
    },

    status: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model(
  "Fee",
  feeSchema
);