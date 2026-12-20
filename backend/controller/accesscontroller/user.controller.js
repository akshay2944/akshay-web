import Store from "../../models/store.model/store.model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

// LOGIN CONTROLLER
const LoginUser = async (req, res) => {
  console.log(req.body)
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required",
      });
    }

    // Registration stores the password as "passward"
    const user = await Store.findOne({ email }).select("+passward");
    console.log("user",user)

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    if (user.status !== "active") {
      return res.status(403).json({
        success: false,
        message: "Your account is blocked",
      });
    }

    // const isPasswordCorrect = await bcrypt.compare(password, user.passward);

    // if (!isPasswordCorrect) {
    //   return res.status(401).json({
    //     success: false,
    //     message: "Invalid email or password",
    //   });
    // }

    const token = jwt.sign(
      { userId: user._id },
      process.env.JWT_SECRET,
      { expiresIn: "15m" }
    );

    res.cookie("accessToken", token, {
      httpOnly: true,
      secure: false, // local development over HTTP
      sameSite: "lax",
      maxAge: 15 * 60 * 1000,
      path: "/",
    });

    return res.status(200).json({
      success: true,
      message: "Login successful",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        isEmailVerified: user.status,
      },
    });
  } catch (error) {
    console.error("Login error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

const Registration_store = async (req, res) => {
  try {
    const { name, email, address, phone, passward } = req.body;

    if (!name || !email || !address || !phone || !passward) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    const store = await Store.create({
      name,
      email,
      address,
      phone,
      passward,
    });

    return res.status(201).json({
      success: true,
      message: "Registration successful",
      data: store,
    });
  } catch (error) {
    console.error("Error name:", error.name);
    console.error("Error message:", error.message);
    console.error("Full error:", error);

    return res.status(500).json({
      success: false,
      message: "Registration failed",
    });
  }
};

export { LoginUser, Registration_store };