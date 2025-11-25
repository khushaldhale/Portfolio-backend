const userModel = require("../models/user");
const asyncHandler = require("../utils/asyncHandler");
const ErrorHandler = require("../utils/errorHandler");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
require("dotenv").config();


exports.login = asyncHandler(async (req, res, next) => {
	const { email, password } = req.body;

	const isExistingUser = await userModel.findOne({ email });
	if (!isExistingUser) {
		return next(new ErrorHandler(400, "User does not exists."))
	}

	if (await bcrypt.compare(password, isExistingUser.password)) {
		const payload = {
			_id: isExistingUser._id
		}

		const token = jwt.sign(payload, process.env.JWT_SECRET, {
			expiresIn: "30d"
		})

		return res.cookie("token", token, {
			httpOnly: true,
			sameSite: "Lax",
			secure: false,
			expires: new Date(Date.now() + 1000 * 60 * 60 * 24 * 30)
		})
			.status(200)
			.json({
				success: true,
				message: "User is logged in successfully.",

			})
	} else {
		return next(new ErrorHandler(400, "Password is incorrect."))
	}

})