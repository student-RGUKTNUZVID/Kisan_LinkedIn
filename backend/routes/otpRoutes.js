const express = require("express");
const router = express.Router();
const twilio = require("twilio");
const { ACCOUNT_SID, AUTH_TOKEN, TWILIO_NUMBER } = require("../config");

// Twilio credentials (Use env vars in production!)
const accountSid = ACCOUNT_SID;
const authToken = AUTH_TOKEN;
const twilioNumber = TWILIO_NUMBER;
const client = twilio(accountSid, authToken);

// Store OTPs in memory (use a database in production)
const otpStore = {};

// Send OTP endpoint
router.post('/send', async (req, res) => {
  const { phone } = req.body;
  const fullPhone = "+91" + phone;

  // Generate random 4-digit OTP
  const otp = Math.floor(1000 + Math.random() * 9000).toString();
  otpStore[fullPhone] = otp;

  console.log(`Sending OTP ${otp} to ${fullPhone}`);

  try {
    await client.messages.create({
      body: `Welcome to Kisan LinkedIn! Your OTP for verification is: ${otp}. Please enter it to complete your login. Do not share this code with anyone`,
      from: twilioNumber,
      to: fullPhone
    });

    res.json({ status: "OTP sent!" });
  } catch (error) {
    console.error('Error sending OTP:', error);
    res.status(500).json({ status: `Failed to send OTP: ${error.message}` });
  }
});

// Verify OTP endpoint
router.post('/verify', (req, res) => {
  const { phone, otp } = req.body;
  const fullPhone = "+91" + phone;

  if (otpStore[fullPhone] === otp) {
    res.json({ status: "Verified!" });
  } else {
    res.status(400).json({ status: "Invalid OTP" });
  }
});

module.exports = router;