import { OTP } from "../models/Otp.js";
import { User } from "../models/User.js";
import jwt from "jsonwebtoken";
import TryCatch from "../utills/TryCatch.js";
import sendOtp from "../utills/sendOtp.js";

export const LoginUser = TryCatch(async (req, res) => {
  const { email } = req.body;
  const subject = "Ecommerce Application";
  const otp = Math.floor(Math.random() * 1000000);
  const prevOtp = await OTP.findOne({
    email,
  });
  if (prevOtp) {
    await prevOtp.deleteOne();
  }
  await sendOtp({ email, subject, otp });
  await OTP.create({ email, otp });
  res.json({ message: "otp is send to your mail" });
});

export const VerifyUser = TryCatch(async (req, res) => {
  const { email, otp , role } = req.body;
  console.log(email, otp);
  const actualOtp = await OTP.findOne({
    email,
    otp,
  });
  console.log(actualOtp);
  if (!actualOtp) {
    return res.status(400).json({
      message: "Incorrect Otp entered",
    });
  }
  let user = await User.findOne({
    email,
  });

  console.log("user", user);
  if (user) {
    const token = jwt.sign({ _id: user._id }, process.env.JWT, {
      expiresIn: "15d",
    });
    await actualOtp.deleteOne();
    res.json({
      message: "user loggedin",
      token,
      user,
    });
  } else {
    const newUser = await User.create({
      email: email,
      role : role || 'user'
    });
    console.log('new user')
    const token = jwt.sign({ _id: newUser._id }, process.env.JWT, {
      expiresIn: "15d",
    });
    await actualOtp.deleteOne();
    res.json({
      message: "user loggedin",
      token,
      newUser,
    });
  }
});

export const myProfile = TryCatch(async (req, res) => {
  res.json(req.user);
});
