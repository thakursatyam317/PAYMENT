import mongoose from "mongoose";

const paymentSchema = new mongoose.Schema({
  razaorpay_order_id: {
    type: String,
    required: true,
  },
  razaorpay_payment_id: {
    type: String,
    required: true,
  },
  razaorpay_signature: {
    type: String,
    required: true,
  },
  date: {
    type: Date,
    default: Date.now,
  },
});

const Payment = mongoose.model("Payment", paymentSchema);

export default Payment;
