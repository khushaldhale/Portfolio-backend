const experienceModel = require("../models/experience");
const asyncHandler = require("../utils/asyncHandler");
const ErrorHandler = require("../utils/errorHandler");



exports.createExperience = asyncHandler(async (req, res, next) => {
	const { company, position, duration, location, desc, achievements } = req.body;
	const admin_id = req.decode._id;
	const isExistingExperience = await experienceModel.findOne({ company, position });
	if (isExistingExperience) {
		return next(new ErrorHandler(400, "Experience already exixts."))
	}

	const experience = await experienceModel.create({ company, position, duration, location, desc, achievements, added_by: admin_id });
	return res.status(200)
		.json({
			success: true,
			message: "Experience is created successfully.",
			data: experience
		})
})