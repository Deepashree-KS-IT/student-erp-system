const Course = require("../models/Course");

exports.getCourses = async (req, res) => {
  try {
    const courses = await Course.find();
    res.json(courses);
  } catch (error) {
    res.status(500).json(error);
  }
};

exports.addCourse = async (req, res) => {
  try {
    const course = await Course.create(req.body);
    res.status(201).json(course);
  } catch (error) {
    res.status(500).json(error);
  }
};

exports.deleteCourse = async (req, res) => {
  try {
    await Course.findByIdAndDelete(
      req.params.id
    );

    res.json({
      message: "Course Deleted",
    });
  } catch (error) {
    res.status(500).json(error);
  }
};