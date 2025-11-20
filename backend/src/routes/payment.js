import express from "express";
import Razorpay from "razorpay";
import dotenv from "dotenv";

dotenv.config();

const router = express.Router();

const razorpayInstance = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_SECRET,
});


router.post("/order", async (req, res) => {
     console.log(req.body);
  const { amount } = req.body;
  console.log(req.body);

  try {
    if (!amount) {
      return res.status(400).json({ error: "Amount is required" });
    }
    console.log("Razorpay instance created with key_id:", process.env.RAZORPAY_KEY_ID);
    console.log(process.env.RAZORPAY_SECRET);

    console.log("Creating Razorpay order for amount:", amount);

    const options = {
      amount: amount * 100, // INR to paise
      currency: "INR",
      receipt: "receipt_" + Date.now(),
    };

    const order = await razorpayInstance.orders.create(options);

    return res.status(200).json({
      success: true,
      order,
    });

  } catch (error) {
    console.error("Error creating Razorpay order:", error);
    res.status(500).json({
      success: false,
      message: "Failed to create Razorpay order",
      error: error.message,
    });
  }
});
export default router;