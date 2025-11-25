const mongoose = require("mongoose");

const projectSchema = new mongoose.Schema({
	project_name: {
		type: String,
		required: [true, "Project name is required."]
	},
	project_desc: {
		type: String,
		required: [true, "Project desc is required."]
	},
	project_type: {
		type: String,
		enum: {
			values: ["personal", "client"],
			message: "Invalid project type."
		}
	},
	github_url: {
		type: String,
		required: function () {
			if (this.project_type === "personal") {
				return true;
			} else {
				return false;
			}
		}
	},
	project_img: {
		type: String,
		required: [true, "Project image is required."],
	},
	technologies_used: {
		type: [String],
		validate: {
			validator: function (value) {
				if (value.length > 0) {
					return true;
				} else {
					return false;
				}

			},
			message: "Technologies array is required."
		}
	},
	project_modules: {
		type: [String],
		validate: {
			validator: function (value) {
				if (value.length > 0) {
					return true;
				} else {
					return false;
				}

			},
			message: "Technologies array is required."
		}
	},
	live_url: {
		type: String,
	}
})

module.exports = mongoose.model("PROJECT", projectSchema); 