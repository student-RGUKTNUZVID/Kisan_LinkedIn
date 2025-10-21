import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import "./signin.css";

const OtpVerification = () => {
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [result, setResult] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();
  const { login, isAuthenticated } = useAuth();

  // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated) {
      navigate("/");
    }
  }, [isAuthenticated, navigate]);

  const sendOTP = async () => {
    if (!phone || phone.length !== 10) {
      setResult("Please enter a valid 10-digit phone number");
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch("http://localhost:8080/api/otp/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone }),
      });

      const data = await res.json();
      setResult(data.status || "OTP Sent");
    } catch (err) {
      console.error(err);
      setResult("Error sending OTP. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const verifyOTP = async () => {
    if (!otp || otp.length !== 4) {
      setResult("Please enter a valid 4-digit OTP");
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch("http://localhost:8080/api/otp/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone, otp }),
      });

      const data = await res.json();

      if (res.ok) {
        // Store phone number as user identifier
        localStorage.setItem("userPhone", phone);
        localStorage.setItem("otpVerified", "true");

        // Login with 'farmer' role - adjust as needed
        login("farmer");

        setResult("OTP verified successfully!");
        navigate("/");
      } else {
        setResult(data.status || "Invalid OTP. Please try again.");
      }
    } catch (err) {
      console.error(err);
      setResult("Error verifying OTP. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-title">OTP Verification</div>

        <div className="phone-container">
          <input
            type="text"
            value={phone}
            onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))}
            placeholder="Enter phone number"
            className="auth-input"
            disabled={isSubmitting}
          />
          <button
            onClick={sendOTP}
            className="send-otp-button"
            disabled={isSubmitting || !phone || phone.length !== 10}
          >
            {isSubmitting ? "Sending..." : "Send OTP"}
          </button>
        </div>

        <input
          type="text"
          value={otp}
          onChange={(e) => setOtp(e.target.value.replace(/\D/g, "").slice(0, 4))}
          placeholder="Enter OTP"
          className="otp-input"
          disabled={isSubmitting}
        />
        <button
          onClick={verifyOTP}
          className="auth-button"
          disabled={isSubmitting || !otp || otp.length !== 4}
        >
          {isSubmitting ? "Verifying..." : "Verify OTP"}
        </button>

        {result && (
          <p
            className={
              result.toLowerCase().includes("error") || result.toLowerCase().includes("invalid")
                ? "loginError"
                : "loginSuccess"
            }
            style={{ marginTop: "1rem" }}
          >
            {result}
          </p>
        )}
      </div>
    </div>
  );
};

export default OtpVerification;