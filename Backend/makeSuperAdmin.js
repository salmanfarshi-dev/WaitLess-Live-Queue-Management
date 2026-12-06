
require("dotenv").config();

const mongoose = require("mongoose");
const User = require("./modules/auth/User");

const makeSuperAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("MongoDB connected successfully.");

    const email = "sfarshi222@gmail.com";

    const user = await User.findOne({ email });

    if (!user) {
      console.log("User not found:", email);
      return;
    }

    user.role = "super_admin";
    await user.save();

    console.log("Super Admin role assigned successfully!");
    console.log({
      name: user.name,
      email: user.email,
      role: user.role,
    });
  } catch (error) {
    console.error("Error:", error.message);
  } finally {
    await mongoose.disconnect();
    console.log("MongoDB connection closed.");
  }
};

makeSuperAdmin();
