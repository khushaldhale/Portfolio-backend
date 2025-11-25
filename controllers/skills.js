const skillsModel = require("../models/skills");
const asyncHandler = require("../utils/asyncHandler");
const ErrorHandler = require("../utils/errorHandler");


exports.createSkill = asyncHandler(async (req, res, next) => {
	const { skill_name, profiency } = req.body;
	const admin_id = req.decode._id;

	const isExistingSkill = await skillsModel.findOne({ skill_name });
	if (isExistingSkill) {
		return next(new ErrorHandler(400, "Skill already exists."))
	}
	const skill = await skillsModel.create({ skill_name, profiency, added_by: admin_id });
	return res.status(200)
		.json({
			success: true,
			message: "Skill is  created successfully.",
			data: skill
		})
})

exports.getSkills = asyncHandler(async (req, res, next) => {
	const skills = await skillsModel.find({});

	return res.status(200)
		.json({
			success: true,
			message: "Skills are fetched successfully.",
			data: skills
		})
})