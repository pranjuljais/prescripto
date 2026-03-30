const jwt = require("jsonwebtoken");

//admin authentication middleware

const authAdmin = async (req, res, next) => {
  try {
    console.log(req.headers);

    const atoken = req.headers.atoken;
    if (!atoken) {
      return res.json({
        success: false,
        message: "Not Authorized, Token Missing",
      });
    }
    const decoded = jwt.verify(atoken, process.env.JWT_SECRET);

    if (decoded.email !== process.env.ADMIN_EMAIL) {
      return res.status(403).json({
        success: false,
        message: "Not Authorized",
      });
    }
    next();
  } catch (error) {
    console.log(error);
    res.json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = { authAdmin };
