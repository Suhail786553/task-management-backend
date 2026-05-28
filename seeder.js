const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const dotenv = require("dotenv");

const User = require("./models/User");

dotenv.config();

mongoose.connect(process.env.MONGO_URI);

const seedUser = async () => {
  try {
    await User.deleteMany();

    const hashedPassword = await bcrypt.hash("Ms809041@", 10);

    await User.create({
      email: "admin@gmail.com",
      password: hashedPassword,
      role: "admin",
    });

    console.log("Admin Created");

    process.exit();
  } catch (error) {
    console.log(error);
    process.exit(1);
  }
};

seedUser();