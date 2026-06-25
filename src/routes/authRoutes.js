import { Router } from "express";
import {
  signup,
  verifyOtp,
  signin,
  signout,
  refreshToken,
  sendOtp,
  resendOtp,
  resetPassword,
  changePassword,
  getProfile,
  updateProfile,
  avatarUpdate,
  upload,
} from "../controllers/authController.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = Router();

router.post("/signup/", signup);
router.post("/verify-otp/", verifyOtp);
router.post("/signin/", signin);
router.post("/signout/", authMiddleware, signout);
router.post("/token/refresh/", refreshToken);
router.post("/send-otp/", sendOtp);
router.post("/resend-otp/", resendOtp);
router.post("/reset-password/", resetPassword);
router.post("/change-password/", authMiddleware, changePassword);
router.get("/profile-get/", authMiddleware, getProfile);
router.put("/profile-update/", authMiddleware, updateProfile);
router.post("/avatar-update/", authMiddleware, upload.single("avatar"), avatarUpdate);

export default router;