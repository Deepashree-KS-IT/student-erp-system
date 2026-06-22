import mongoose from "mongoose";

const resultSchema = new mongoose.Schema(
  {
    studentName: {
      type: String,
      required: true,
    },

    subject: {
      type: String,
      required: true,
    },

    marksObtained: {
      type: Number,
      required: true,
    },

    totalMarks: {
      type: Number,
      required: true,
    },

    grade: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model(
  "Result",
  resultSchema
);