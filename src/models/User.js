import mongoose, { Schema } from "mongoose";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export const userSchema = new Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, "Please provide a valid email address"],
    },
    password: {
      type: String,
       required: [true, "Password is required"],
    },
    phoneNumber: {
      type: String,
      trim: true,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

userSchema.pre("save", async function () {
  if(!this.isModified("password")) return;
  this.password = await bcrypt.hash(this.password, 10);
});

//compare passwords
userSchema.methods.comparePasswords = async function (userPassword) {
  return await bcrypt.compare(userPassword, this.password);
}

//create token
userSchema.methods.createToken = function () {
  return jwt.sign(
    {id: this.id },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || "7d" }
  );
};

export const User = mongoose.model("User", userSchema);

