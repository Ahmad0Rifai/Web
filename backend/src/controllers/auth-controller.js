import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { User } from "../models/user-model.js";

const INVALID_CREDENTIALS = "Invalid email or password";

// POST /auth/register
export async function register(req, res, next) {
    try {
        const { name, email, password } = req.body ?? {};

        if (!name || !email || !password) {
            return res.status(400).json({
                error: { message: "name, email and password are required" }
            });
        }

        if (typeof password !== "string" || password.length < 6) {
            return res.status(400).json({
                error: { message: "Password must be at least 6 characters" }
            });
        }

        const normalizedEmail = String(email).toLowerCase().trim();
        const existing = await User.findOne({ email: normalizedEmail });
        if (existing) {
            return res.status(409).json({
                error: { message: "Email already in use" }
            });
        }

        const passwordHash = await bcrypt.hash(password, 10);
        const user = await User.create({
            name: String(name).trim(),
            email: normalizedEmail,
            passwordHash
        });

        res.status(201).json(user);
    } catch (err) {
        if (err.code === 11000) {
            return res.status(409).json({
                error: { message: "Email already in use" }
            });
        }
        if (err.name === "ValidationError") {
            return res.status(400).json({ error: { message: err.message } });
        }
        next(err);
    }
}

// POST /auth/login
export async function login(req, res, next) {
    try {
        const { email, password } = req.body ?? {};

        if (!email || !password) {
            return res.status(401).json({ error: { message: INVALID_CREDENTIALS } });
        }

        const normalizedEmail = String(email).toLowerCase().trim();
        const user = await User.findOne({ email: normalizedEmail });
        if (!user) {
            return res.status(401).json({ error: { message: INVALID_CREDENTIALS } });
        }

        const ok = await bcrypt.compare(password, user.passwordHash);
        if (!ok) {
            return res.status(401).json({ error: { message: INVALID_CREDENTIALS } });
        }

        const token = jwt.sign(
            { sub: user._id.toString() },
            process.env.JWT_SECRET,
            { expiresIn: process.env.JWT_EXPIRES_IN || "1h" }
        );

        res.json({ token, user });
    } catch (err) {
        next(err);
    }
}

// GET /auth/me
export async function me(req, res, next) {
    try {
        const user = await User.findById(req.user.id);
        if (!user) {
            return res.status(401).json({ error: { message: "User not found" } });
        }
        res.json(user);
    } catch (err) {
        next(err);
    }
}