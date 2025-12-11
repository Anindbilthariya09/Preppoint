import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import cors from "cors";

// Import models
import User from "./src/models/User.js";
import Course from "./src/models/Course.js";
import CourseProgress from "./src/models/CourseProgress.js";

// Import routes
import { enrollWithoutPayment } from "./src/controllers/payment.js"; // your backend enroll logic
import isLoggedIn from "./src/middleware/isLoggedIn.js"; // authentication middleware

dotenv.config();

const app = express();
app.use(express.json());
app.use(cors());

const PORT = process.env.PORT || 5000;
const mongoURI = process.env.MONGODB_URL;

// ----------------- MongoDB Connection -----------------
mongoose.set("strictQuery", false);
mongoose
  .connect(mongoURI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("✅ MongoDB connected successfully!"))
  .catch((err) => {
    console.error("❌ MongoDB connection failed:", err);
    process.exit(1);
  });

// ----------------- Test route -----------------
app.get("/", (req, res) => {
  res.send("Preppoint backend is running!");
});

// ----------------- Test DB user insertion -----------------
app.get("/testdb", async (req, res) => {
  try {
    const newUser = new User({
      name: "Test User",
      email: "test@example.com",
    });

    await newUser.save();
    res.json({ success: true, message: "Test user saved successfully!" });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// ----------------- Student Enrollment Route -----------------
app.post(
  "/student/enroll-without-payment",
  isLoggedIn, // middleware to verify token
  enrollWithoutPayment
);

// ----------------- Additional Test Route: List Courses -----------------
app.get("/courses", async (req, res) => {
  try {
    const courses = await Course.find();
    res.json({ success: true, courses });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// ----------------- Start Server -----------------
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
