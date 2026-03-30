const jwt = require("jsonwebtoken");

//User authentication middleware

const authUser = async (req, res, next) => {
  try {
    console.log(req.headers);

    const token = req.headers.token;
    if (!token) {
      return res.json({
        success: false,
        message: "Not Authorized, Token Missing",
      });
    }
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.userId = decoded.id;

    next();
  } catch (error) {
    console.log(error);
    res.json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = { authUser };
