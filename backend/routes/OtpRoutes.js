const express = require("express");
const { sendOtp, verifyOtpController } = require("../controllers/OtpController");


const router = express.Router();

router.post("/send-otp", sendOtp);
router.post("/verify-otp", verifyOtpController);


module.exports = router;