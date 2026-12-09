import userModel from "../model/user.model.js";
import jwt from "jsonwebtoken";
import { sendEmail } from "../services/mail.service.js";

export const registerUser = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    const existingUser = await userModel.findOne({
      $or: [{ email }, { username }]
    });

    if (existingUser) {
      return res.status(400).json({
        message: "User or email already exists",
        status: false,
        error: "Email or username already exists"
      });
    }

    const user = await userModel.create({ username, email, password });

    const token = jwt.sign({ email: user.email }, process.env.JWT_SECRET);

    await sendEmail({
      to: email,
      subject: "Welcome to Perplexity!",
      html:
        `<p>Hello ${username},</p><p>Thank you for registering at Perplexity. We're excited to have you on board!</p>
        
          <p>Please verify your email address by clicking the link below:</p>
          <p><a href="http://localhost:3000/api/auth/verify-email?token=${token}">Verify Email</a></p>
          <p>If you did not create an account, please ignore this email.</p>  
          
          <p>Best regards,<br>The Perplexity Team</p>`
    });

    res.status(201).json({
      message: "User registered successfully",
      user: {
        id: user._id,
        username: user.username,
        email: user.email
      },
      token,
    });

  } catch (error) {
    res.status(400).json({
      message: "Error registering user",
      error: error.message,
      stack: error.stack
    });
  }
};



export const verifyEmail = async (req, res) => {
  try {
    const { token } = req.query;

    console.log("Received Token:", token);
    console.log("Query Params:", req.query);

    // 1. Check token
    if (!token) {
      return res.status(400).send("Verification token is missing");
    }

    // 2. Verify JWT token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    ``
    // 3. Find user
    const user = await userModel.findOne({
      email: decoded.email
    });

    if (!user) {
      return res.status(404).send("User not found");
    }

    // 4. Check if already verified
    if (user.verified) {
      return res.status(200).send("Email already verified");
    }

    // 5. Update verification status
    user.verified = true;
    await user.save();

    // 6. Send success HTML
    const htmlContent = `
      <h1>Email Verified Successfully!</h1>
      <p>
        Thank you for verifying your email address.
        You can now log in to your account.
      </p>

      <a href="http://localhost:5173/login">
        Go to Login
      </a>
    `;

    return res.status(200).send(htmlContent);

  } catch (error) {
    return res.status(400).send(`
      <h1>Email Verification Failed</h1>
      <p>${error.message}</p>
    `);
  }
};



export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await userModel.findOne({ email });

    if (!user) {
      return res.status(404).json({
        message: "User not found",
        status: false
      });
    }

    const isMatch = await user.comparePassword(password);

    if (!isMatch) {
      return res.status(401).json({
        message: "Invalid credentials",
        status: false
      });
    }

    if (!user.verified) {
      return res.status(403).json({ 
        message: "Please verify your email first",
        status: false
      });
    }

    const token = jwt.sign({
      id: user._id, email: user.email
    }, process.env.JWT_SECRET, {
      expiresIn: "1d"
    });

    res.cookie("token", token, { httpOnly: true });

    res.status(200).json({
      message: "Login successful",
      user: {
        id: user._id,
        username: user.username,
        email: user.email
      },
      token,
    });

  } catch (error) {
    res.status(400).json({
      message: "Error logging in",
      error: error.message
    });
  }
};

export const getMe = async (req, res) => {
  const userId = req.user.id;

  try {
    const user = await userModel.findById(userId).select("-password");
    if (!user) {
      return res.status(404).json({
        message: "User not found",
        status: false
      });
    }

    res.status(200).json({
      message: "User details fetched successfully",
      user,
      status: true
    });

  } catch (error) {
    res.status(400).json({
      message: "Error fetching user details",
      error: error.message
    });
  }
};


