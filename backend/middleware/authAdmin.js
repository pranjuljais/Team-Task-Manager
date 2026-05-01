import jwt from "jsonwebtoken";

const auth = (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "No token",
      });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.userId = decoded.id;
    req.isAdmin = decoded.isAdmin || false; // ✅ SAFE DEFAULT

    next();
  } catch (error) {
    console.log("Auth Error:", error.message); // 🔥 debug
    return res.status(401).json({
      success: false,
      message: "Invalid token",
    });
  }
};

export default auth;
