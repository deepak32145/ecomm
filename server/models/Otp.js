import mongoose from "mongoose";

const otpScehma = mongoose.Schema({
  email: {
    type: String,
    required: true,
    unique: true,
  },
  otp: {
    type: Number,
    required: true,
  },
  expiresAt: {
    type: Date,
    default: () => new Date(Date.now() + 2 * 60 * 1000),
    index: { expires: "5m" },
  },
});


export const OTP = mongoose.model("OTP" , otpScehma);