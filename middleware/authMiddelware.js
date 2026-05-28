const jwt = require("jsonwebtoken");
const User = require("../models/User");

const protect = (req, res, next) => {
  let token = req.headers.authorization;

  if (token && token.startsWith("Bearer")) {
    token = token.split(" ")[1];

    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      req.user = decoded;

      next();
    } catch (error) {
      res.status(401).json({
        message: "Not Authorized",
      });
    }
  } else {
    res.status(401).json({
      message: "No Token",
    });
  }
};

const admin = async (req, res, next) => {
  const user = await User.findById(req.user.id);

  if (user && user.role === "admin") {
    next();
  } else {
    res.status(403).json({
      message: "Not authorized as admin",
    });
  }
};

module.exports = { protect, admin };