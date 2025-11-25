const mongoose = require("mongoose");


const skillSchema = new mongoose.Schema({
	skill_name: {
		type: String,
		required: [true, "Skill name is required."]
	},
	profiency: {
		type: Number,
		required: [true, "Profiency is required."],
		min: [1, "Minimum profiency must be 1."],
		max: [5, "Maximum profiency must be 5."]
	},
	added_by: {
		type: mongoose.Schema.Types.ObjectId,
		ref: "USER"
	}
})

module.exports = mongoose.model("SKILL", skillSchema); 