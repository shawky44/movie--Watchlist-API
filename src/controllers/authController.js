import { prisma } from "../config/db.js";
import bcrypt from "bcryptjs";
import { generateToken } from "../utils/genetateToken.js";
import jwt from "jsonwebtoken";

const register = async (req, res) => {
  const { name, email, password } = req.body;

  //check if the user already exists
  const userExists = await prisma.user.findUnique({
    where: { email: email },
  });

  if (userExists) {
    return res.status(400).json({ message: "User already exists" });
  }

  // Hash the password
  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash(password, salt);

  // Create the user
  const user = await prisma.user.create({
    data: {
      name,
      email,
      password: hashedPassword,
    },
  });
  // Generate a JWT token
  const token = generateToken(user.id, res);
  res
    .status(201)
    .json({ message: "User registered successfully", user, token });
};

const login = async (req, res) => {
  const { email, password } = req.body;
  //check the Login
  const user = await prisma.user.findUnique({
    where: { email: email },
  });
  if (!user) {
    return res.status(401).json({ message: " Invalid email or password" });
  }

  // verify the password
  const isPasswordValid = await bcrypt.compare(password, user.password);
  if (!isPasswordValid) {
    return res.status(401).json({ message: " Invalid email or password" });
  }

  // Generate a JWT token
  const token = generateToken(user.id, res);

  res.status(201).json({ message: "User logged in successfully", user, token });
};

const logout = async (req, res) => {
  try {
    let token;

    // Get token from Authorization header or cookies
    if (
      req.headers.authorization &&
      req.headers.authorization.startsWith("Bearer")
    ) {
      token = req.headers.authorization.split(" ")[1];
    } else if (req.cookies?.JWT) {
      token = req.cookies.JWT;
    }

    // If token exists, add it to blacklist
    if (token) {
      try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // Add token to blacklist
        await prisma.tokenBlacklist.create({
          data: {
            token: token,
            userId: decoded.id,
            expiresAt: new Date(decoded.exp * 1000), // Convert exp to milliseconds
          },
        });
      } catch (error) {
        console.log("Token verification failed during logout:", error.message);
      }
    }

    // Clear the JWT cookie
    res.clearCookie("JWT", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
    });

    return res.status(200).json({ message: "User logged out successfully" });
  } catch (error) {
    console.error("Logout error:", error);
    return res.status(500).json({ message: "Error during logout" });
  }
};

export { register, login, logout };
