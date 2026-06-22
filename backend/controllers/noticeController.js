import Notice from "../models/Notice.js";

// GET ALL
export const getNotices = async (
  req,
  res
) => {
  try {
    const notices =
      await Notice.find();

    res.json(notices);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// ADD
export const addNotice = async (
  req,
  res
) => {
  try {
    const notice =
      await Notice.create(req.body);

    res.status(201).json(notice);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// DELETE
export const deleteNotice = async (
  req,
  res
) => {
  try {
    await Notice.findByIdAndDelete(
      req.params.id
    );

    res.json({
      message: "Notice Deleted",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};