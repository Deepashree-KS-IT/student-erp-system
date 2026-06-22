import mongoose from "mongoose";

const examSchema = new mongoose.Schema(
  {
    subject: {
      type: String,
      required: true,
    },

    examDate: {
      type: String,
      required: true,
    },

    totalMarks: {
      type: Number,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model(
  "Exam",
  examSchema
);