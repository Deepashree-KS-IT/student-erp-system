exports.login = async (req, res) => {
  try {
    console.log(req.body);

    const { email, password } = req.body;

    if (
      email === "admin@gmail.com" &&
      password === "admin123"
    ) {
      return res.json({
        success: true,
        token: "admin-token",
      });
    }

    return res.status(401).json({
      success: false,
      message: "Invalid Credentials",
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
};