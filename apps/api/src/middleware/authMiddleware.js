import JWT from "jsonwebtoken";
import userModel from "../models/authModel.js";

export const requireSignIn = async (req, res, next) => {
  try {
    const [scheme, token] = (req.headers.authorization || "").split(" ");
    if (scheme !== "Bearer" || !token) {
      throw new Error("Missing token");
    }

    req.z = JWT.verify(token, process.env.JWT_SECRET);
    next();
  } catch (error) {
    res.status(401).json({
      success: false,
      message: "Unauthorized access",
    });
  }
};

export const isAdmin = async (req, res, next) => {
  try {
    const user = await userModel.findById(req.z?._id).select("role");
    if (!user || user.role !== 1) {
      return res.status(403).json({
        success: false,
        message: "Unauthorized access",
      });
    }
    next();
  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};
