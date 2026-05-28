
const jwt = require("jsonwebtoken");
const User = require("../models/userModel"); 
const JWT_SECRET = process.env.JWT_SECRET || "your_secret_key";

exports.protect = async (req, res, next) => {  
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res
      .status(401)
      .json({ success: false, message: "Not authenticated" });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, JWT_SECRET);

    // Check if user still exists and is not deleted
    const user = await User.findById(decoded.id).select("-password");
    if (!user || user.isDeleted) {
      return res
        .status(401)
        .json({ success: false, message: "Account no longer exists" });
    }

    req.user = user; // now req.user has full user object instead of just decoded token
    next();
  } catch (error) {
    return res
      .status(401)
      .json({ success: false, message: "Invalid or expired token" });
  }
};

// const jwt = require("jsonwebtoken");
// const JWT_SECRET = process.env.JWT_SECRET || "your_secret_key";

// exports.protect = (req, res, next) => {
//   const authHeader = req.headers.authorization;

//   if (!authHeader || !authHeader.startsWith("Bearer ")) {
//     return res
//       .status(401)
//       .json({ success: false, message: "Not authenticated" });
//   }

//   const token = authHeader.split(" ")[1];

//   try {
//     const decoded = jwt.verify(token, JWT_SECRET);
//     req.user = decoded;
//     next();
//   } catch (error) {
//     return res
//       .status(401)
//       .json({ success: false, message: "Invalid or expired token" });
//   }
// };