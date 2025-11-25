const contactModel = require("../models/contact");
const asyncHandler = require("../utils/asyncHandler");


exports.createContact = asyncHandler(async (req, res, next) => {
	const { name, email, message } = req.body;

	const contact = await contactModel.create({ name, email, message });
	return res.status(200)
		.json({
			success: true,
			message: "Form is submitted successfully.",
			data: contact
		})
})