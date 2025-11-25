const projectModel = require("../models/projects");
const asyncHandler = require("../utils/asyncHandler");
const ErrorHandler = require("../utils/errorHandler");
const fileUpload = require("../utils/fileUpload");


exports.createProject = asyncHandler(async (req, res, next) => {
	let { project_name, project_desc, project_type, github_url, technologies_used, project_modules, live_url } = req.body;
	const project_img = req.files.project_img;

	technologies_used = JSON.parse(technologies_used);
	project_modules = JSON.parse(project_modules);

	const isExistingProject = await projectModel.findOne({ project_name });
	if (isExistingProject) {
		return next(new ErrorHandler(400, "Project already exists."))
	}

	const img_url = await fileUpload(project_img, "portfolio");
	const project = await projectModel.create({ project_name, project_desc, project_type, github_url, technologies_used, project_modules, project_img: img_url, live_url });
	return res.status(200)
		.json({
			success: true,
			message: "Project is created successfully.",
			data: project
		})
})

exports.getAllProjects = asyncHandler(async (req, res, next) => {
	const projects = await projectModel.find({});

	return res.status(200)
		.json({
			success: true,
			message: "Projects are fetched successfully.",
			data: projects
		})
})