import express from "express";

import { LoginUser, VerifyUser, myProfile } from "../controller/user.js";
import { Auth } from "../middleware/auth.js";

const router = express.Router();

router.post("/user/login", LoginUser);
router.post("/user/verify", VerifyUser);
router.get("/user/profile", Auth, myProfile);

export default router;
