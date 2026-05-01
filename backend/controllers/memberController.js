import memberModel from "../models/memberModel.js";
import { generateTokenForMember } from "../utils/generateToken.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import adminModel from "../models/adminModel.js";
export const adminSignup = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const exists = await adminModel.findOne({ email });
    if (exists) {
      return res.json({ success: false, message: "Admin already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const admin = await adminModel.create({
      name,
      email,
      password: hashedPassword,
    });

    const token = jwt.sign({ id: admin._id }, process.env.JWT_SECRET);

    res.json({ success: true, token });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

export const memberSignup = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.json({ success: false, message: "All fields required" });
    }

    const exists = await memberModel.findOne({ email });
    if (exists) {
      return res.json({ success: false, message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await memberModel.create({
      name,
      email,
      password: hashedPassword,
    });

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);

    res.json({ success: true, token });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

const adminLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    const admin = await adminModel.findOne({ email });

    if (!admin) {
      return res.status(404).json({
        success: false,
        message: "Admin not found",
      });
    }

    const isMatch = await bcrypt.compare(password, admin.password);

    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid credentials",
      });
    }

    const token = jwt.sign(
      {
        id: admin._id, // if you use DB admin
        isAdmin: true, // ✅ MUST
      },
      process.env.JWT_SECRET,
      { expiresIn: "7d" },
    );

    return res.json({
      success: true,
      message: "Admin login successful",
      role: "admin",
      token,
    });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};
const memberLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Missing details",
      });
    }

    const member = await memberModel.findOne({ email });

    if (!member) {
      return res.status(404).json({
        success: false,
        message: "Member does not exist",
      });
    }

    const isMatch = await bcrypt.compare(password, member.password);

    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid credentials",
      });
    }

    const token = jwt.sign(
      {
        id: member._id,
        isAdmin: false, // ✅ MUST
      },
      process.env.JWT_SECRET,
      { expiresIn: "7d" },
    );

    return res.status(200).json({
      success: true,
      message: "Login successful",
      role: "member",
      token,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const newMember = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "Missing details",
      });
    }

    const memberExists = await memberModel.findOne({ email });

    if (memberExists) {
      return res.status(409).json({
        success: false,
        message: "Member already exists",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await memberModel.create({
      name,
      email,
      password: hashedPassword,
    });

    return res.status(201).json({
      success: true,
      message: "Registered successfully",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const memberList = async (req, res) => {
  try {
    console.log("User:", req.userId, "isAdmin:", req.isAdmin); // 🔥 DEBUG

    let members;

    if (req.isAdmin) {
      members = await memberModel.find();
    } else {
      const member = await memberModel.findById(req.userId);

      if (!member) {
        return res.json({
          success: false,
          members: [],
        });
      }

      members = [member];
    }

    res.json({
      success: true,
      members,
    });
  } catch (error) {
    console.log("Member Route Error:", error); // 🔥 IMPORTANT
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export { adminLogin, memberLogin, newMember, memberList };
