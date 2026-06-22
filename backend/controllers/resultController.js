import Result from "../models/Result.js";

export const getResults = async (
  req,
  res
) => {
  try {
    const results = await Result.find();

    res.json(results);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const addResult = async (
  req,
  res
) => {
  try {
    const {
      studentName,
      subject,
      marksObtained,
      totalMarks,
    } = req.body;

    const percentage =
      (marksObtained / totalMarks) * 100;

    let grade = "F";

    if (percentage >= 90) grade = "A+";
    else if (percentage >= 80)
      grade = "A";
    else if (percentage >= 70)
      grade = "B";
    else if (percentage >= 60)
      grade = "C";

    const result =
      await Result.create({
        studentName,
        subject,
        marksObtained,
        totalMarks,
        grade,
      });

    res.status(201).json(result);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const deleteResult = async (
  req,
  res
) => {
  try {
    await Result.findByIdAndDelete(
      req.params.id
    );

    res.json({
      message: "Result Deleted",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};