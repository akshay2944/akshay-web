import jwt from "jsonwebtoken";
import Store from "../models/store.model/store.model.js";

const authmiddleware = async (req, res, next) => {
  try {
    console.log("[authmiddleware] Checking authentication");

    const usertoken = req.cookies?.accessToken;

    if (!usertoken) {
      return res.status(401).json({
        success: false,
        message: "Please log in",
      });
    }

    const decodeduser = jwt.verify(usertoken, process.env.JWT_SECRET);
    console.log("[authmiddleware] Token verified");

    const isactiveuser = await Store.findById(decodeduser.userId);

    if (!isactiveuser) {
      return res.status(401).json({
        success: false,
        message: "Store not found",
      });
    }

    if (isactiveuser.status !== "active") {
      return res.status(403).json({
        success: false,
        message: "Your account is blocked",
      });
    }

    req.user = decodeduser;
    req.store = isactiveuser;

    console.log("[authmiddleware] Store authenticated");
    next();
  } catch (error) {
    console.error("[authmiddleware] Error:", error.message);

    return res.status(401).json({
      success: false,
      message: "Please log in with a valid token",
    });
  }
};

export { authmiddleware };