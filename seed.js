// admin  creation.
const userModel = require("./models/user");
const bcrypt = require("bcrypt");
const mongoose = require("mongoose");
require("dotenv").config();
const seedAdmin = async () => {
	try {
		const adminData = {
			email: "khushaldhale999@gmail.com",
			password: "Khushal123@456",
		}
		await mongoose.connect(process.env.DATABASE_URL);
		console.log("db connected.")
		const hashedPassword = await bcrypt.hash(adminData.password, 10);
		adminData.password = hashedPassword;
		const admin = await userModel.create(adminData);
		console.log("admin is created successfully : ", admin);
		process.exit(0);
	} catch (error) {
		console.log("error occured : ", error);
		process.exit(1);
	}
}

seedAdmin(); 