const Faculty = require("../models/Faculty");

exports.getFaculty = async (req, res) => {
  try {
    const faculty = await Faculty.find();
    res.json(faculty);
  } catch (error) {
    res.status(500).json(error);
  }
};

exports.addFaculty = async (req, res) => {
  try {
    const faculty = await Faculty.create(req.body);
    res.status(201).json(faculty);
  } catch (error) {
    res.status(500).json(error);
  }
};

exports.deleteFaculty = async (req, res) => {
  try {
    await Faculty.findByIdAndDelete(req.params.id);

    res.json({
      message: "Faculty Deleted",
    });
  } catch (error) {
    res.status(500).json(error);
  }
};