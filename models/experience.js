const mongoose = require("mongoose");

const experienceSchema = new mongoose.Schema(
	{
		company: {
			type: String,
			required: [true, "Company is required."]
		},
		position: {
			type: String,
			required: [true, "Position is required,"]
		},
		duration: {
			type: Number,
			required: [true, "Duration is required."]
		},
		location: {
			type: String,
			required: [true, "Location is required."]
		},
		desc: {
			type: String,
			required: [true, "Description is required."]
		},
		achievements: {
			type: [String],
			validate: {
				validator: function (value) {
					if (Array.isArray(value) && value.length > 0) {
						return true;
					} else {
						return false;
					}
				},
				message: "At least one achievement is required."
			}
		},
		added_by: {
			type: mongoose.Schema.Types.ObjectId,
			ref: "USER",
			required: [true, "Admin id is required."]
		}
	}
)

module.exports = mongoose.model("EXPERIENCE", experienceSchema); 