import authModel from "../models/authModel.js";
import { comparePassword, hashPassword } from "../utils/authHelper.js";
import JWT from "jsonwebtoken";

const publicUser = (user) => ({
  _id: user._id,
  name: user.name,
  email: user.email,
  address: user.address,
  phone: user.phone,
  role: user.role,
});

// register controller
export const registerController = async (req, res) => {
  try {
    const { name, email, password, address, phone } = req.body;

    if (!name || !email || !password || !address || !phone) {
      return res.status(400).send({
        success: false,
        message: "All fields are required",
      });
    }

    if (password.length < 6) {
      return res.status(400).send({
        success: false,
        message: "Password must be at least 6 characters",
      });
    }

    const normalizedEmail = String(email).trim().toLowerCase();

    const existingUser = await authModel.findOne({ email: normalizedEmail });
    if (existingUser) {
      return res.status(409).send({
        success: false,
        message: "Email is already registered",
      });
    }

    const hashedPassword = await hashPassword(password);

    const user = await authModel({
      name,
      email: normalizedEmail,
      password: hashedPassword,
      address,
      phone,
    }).save();

    res.status(201).send({
      success: true,
      message: "User registered successfully",
      user: publicUser(user),
    });
  } catch (error) {
    console.error(error);
    res.status(500).send({
      success: false,
      message: "Error in registration",
    });
  }
};

// login controller
export const loginController = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).send({
        success: false,
        message: "All fields are required",
      });
    }

    const normalizedEmail = String(email).trim().toLowerCase();
    const user = await authModel.findOne({ email: normalizedEmail });

    if (!user) {
      return res.status(401).send({
        success: false,
        message: "Invalid email or password",
      });
    }

    const match = await comparePassword(password, user.password);

    if (!match) {
      return res.status(401).send({
        success: false,
        message: "Invalid email or password",
      });
    }

    const token = JWT.sign(
      { _id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.status(200).send({
      success: true,
      message: "Login successful",
      user: publicUser(user),
      token,
    });
  } catch (error) {
    console.error(error);
    res.status(500).send({
      success: false,
      message: "Error in login",
    });
  }
};

// test controller
export const testController = async (req, res) => {
  res.send({
    message: "protected route",
  });
};

// get all users controller
export const getAllUserController = async (req, res) => {
  try {
    const users = await authModel
      .find({})
      .select("-password")
      .sort({ createdAt: -1 });
    return res.send({
      success: true,
      users,
    });
  } catch (error) {
    console.error(error);
    res.status(500).send({
      success: false,
      message: "Error in all user controller",
    });
  }
};

// delete user controller
export const deleteUsersController = async (req, res) => {
  try {
    const user = await authModel.findByIdAndDelete(req.params.id);

    if (!user) {
      return res.status(404).send({
        success: false,
        message: "User not found",
      });
    }

    res.status(200).send({
      success: true,
      message: "User deleted successfully",
    });
  } catch (error) {
    console.error(error);
    res.status(500).send({
      success: false,
      message: "Error while deleting user",
    });
  }
};

// update user controller
export const updateUserController = async (req, res) => {
  try {
    const { name, email, phone, role } = req.body;
    const user = await authModel
      .findByIdAndUpdate(
        req.params.id,
        { name, email, phone, role },
        { new: true, runValidators: true }
      )
      .select("-password");

    if (!user) {
      return res.status(404).send({
        success: false,
        message: "User not found",
      });
    }

    res.status(200).send({
      success: true,
      message: "User updated successfully",
      user,
    });
  } catch (error) {
    console.error(error);
    res.status(500).send({
      success: false,
      message: "Error while updating user",
    });
  }
};
