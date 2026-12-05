
import mongoose from "mongoose";
import USER from "./models/users/user.model.js";
import bcrypt from "bcryptjs";
import dotenv from "dotenv";

dotenv.config();

const seedUsers = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected");

    // Generate 20 dummy users
    const users = Array.from({ length: 20 }, (_, index) => ({
      name: `Test User ${index + 1}`,

      email: `testuser${index + 1}@example.com`,

      password: "Test@12345",

      phone: `90000000${String(index + 1).padStart(2, "0")}`,

      isEmailVerified: true,

      status: "active"
    }));

    // Hash passwords before inserting
    const hashedUsers = await Promise.all(
      users.map(async (user) => ({
        ...user,
        password: await bcrypt.hash(user.password, 12)
      }))
    );

    const result = await USER.insertMany(hashedUsers);

    console.log(`${result.length} users created successfully`);

  } catch (error) {
    console.error("Seeding failed:", error.message);
  } finally {
    await mongoose.disconnect();
  }
};

seedUsers();
