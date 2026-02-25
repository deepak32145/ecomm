import jwt from "jsonwebtoken";
import { User } from "../models/User.js";

export const Auth = async (req, res, next) => {
  try {
    const { token } = req.headers;
    if (!token) {
      return res.status(403).json({
        message: "please login",
      });
    }
    const decodedToken = jwt.verify(token, process.env.JWT);
    console.log('decoded token' , decodedToken);
    req.user = await User.findById(decodedToken._id);
    next();
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};


