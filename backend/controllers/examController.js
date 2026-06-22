import Exam from "../models/Exam.js";

// GET ALL EXAMS
export const getExams = async (req, res) => {
  try {
    const exams = await Exam.find();

    res.json(exams);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// ADD EXAM
export const addExam = async (req, res) => {
  try {
    const exam = await Exam.create(req.body);

    res.status(201).json(exam);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// DELETE EXAM
export const deleteExam = async (req, res) => {
  try {
    await Exam.findByIdAndDelete(req.params.id);

    res.json({
      message: "Exam Deleted",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};