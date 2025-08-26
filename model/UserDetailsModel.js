import mongoose from "mongoose";

const userDetailsSchema = new mongoose.Schema(
  {
    photo: {
      type: String, // store image URL or base64 string
      default: null,
    },
    firstName: {
      type: String,
      required: true,
      trim: true,
    },
    lastName: {
      type: String,
      required: true,
      trim: true,
    },
    contact: {
      phone: {
        type: String,
        required: true,
        match: [/^\+91\s?[0-9]{5}-?[0-9]{5}$/, "Invalid Indian phone number"],
      },
      email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        match: [/^\S+@\S+\.\S+$/, "Invalid email format"],
      },
    },
    address: {
      line1: {
        type: String,
        required: false,
        trim: true,
      },
      line2: {
        type: String,
        required: false,
        trim: true,
      },
      state: {
        type: String,
        required: true,
        trim: true,
      },
      city: {
        type: String,
        required: true,
        trim: true,
      },
    },
  },
  { timestamps: true }
);

const UserDetails = mongoose.model("UserDetails", userDetailsSchema);
export default UserDetails;
