import "dotenv/config";
import bcrypt from "bcryptjs";
import mongoose from "mongoose";
import { Event } from "./models/event-model.js";
import { User } from "./models/user-model.js";
import { seedEvents } from "./data/seed-events.js";

async function seed() {
    try {
        await mongoose.connect(process.env.MONGODB_URI);

        await Event.deleteMany({});
        await User.deleteMany({});

        const passwordHash = await bcrypt.hash("seed-password-123", 10);
        const seedUser = await User.create({
            name: "Seed User",
            email: "seed@kampus.local",
            passwordHash
        });

        const eventsWithOwner = seedEvents.map((ev) => ({
            ...ev,
            owner: seedUser._id
        }));

        const inserted = await Event.insertMany(eventsWithOwner);
        console.log(`${inserted.length} etkinlik eklendi`);
    } catch (err) {
        console.error("Seed hatası:", err.message);
        process.exitCode = 1;
    } finally {
        await mongoose.disconnect();
    }
}

seed();