const asyncHandler = require("../utils/asyncHandler");
const ErrorHandler = require("../utils/errorHandler");
const jwt = require("jsonwebtoken")
require("dotenv").config();

exports.authentication = asyncHandler(async (req, res, next) => {
	const token = req.cookies.token;

	if (!token) {
		return next(new ErrorHandler(401, "User is not logged in yet."))
	}
	try {
		const decode = jwt.verify(token, process.env.JWT_SECRET);
		req.decode = decode;
		return next();
	} catch (error) {
		return next(new ErrorHandler(500, "Internal error occured."))
	}
})