const skillsModel = require("../models/skills");
const projectsModel = require("../models/projects");
const asyncHandler = require("../utils/asyncHandler");
const experienceModel = require("../models/experience");


exports.getHomeData = asyncHandler(async (req, res, next) => {
	const skills = await skillsModel.find({});
	const projects = await projectsModel.find({});
	const experience = await experienceModel.find({});

	return res.status(200)
		.json({
			success: true,
			message: "Data is retrieved successfully.",
			data: { skills, projects, experience }
		})

})


