const jwt = require("jsonwebtoken");

//User authentication middleware

const authDoctor = async (req, res, next) => {
  try {
    console.log(req.headers);

    const dtoken = req.headers.dtoken;
    if (!dtoken) {
      return res.json({
        success: false,
        message: "Not Authorized, Token Missing",
      });
    }
    const decoded = jwt.verify(dtoken, process.env.JWT_SECRET);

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

module.exports = { authDoctor };
