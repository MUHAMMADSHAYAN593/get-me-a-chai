import mongoose from "mongoose";

const { Schema, model, models } = mongoose;

const PaymentSchema = new Schema(
  {
    // Name of the person who donated
    name: {
      type: String,
      required: true,
      trim: true,
    },

    // The user who will receive the payment (reference to User model)
    to_user: {
      type: String,
      required: true,
    },

    // Order ID or Payment ID from Stripe/Razorpay/XPay
    oid: {
      type: String,
      required: true,
      unique: true,
    },

    // Optional message from the donor
    message: {
      type: String,
      default: "",
      trim: true,
    },

    // Donation amount
    amount: {
      type: Number,
      required: true,
      min: 1,
    },
    done: {
        type: Boolean,
        default: false
    }
  },
  { timestamps: true } // Automatically creates createdAt & updatedAt
);

// Prevent model overwrite in Next.js
const Payment = models.Payment || model("Payment", PaymentSchema);

export default Payment;
