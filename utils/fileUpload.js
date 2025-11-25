const ErrorHandler = require("./errorHandler");
const cloudinary = require("cloudinary").v2;


const fileUpload = async (file, folder) => {
	try {
		const options = {
			folder,
			resource_type: "auto"
		}
		const response = await cloudinary.uploader.upload(file.tempFilePath, options);
		return response.secure_url;
	} catch (error) {
		throw new ErrorHandler(400, "File Upload failed.")
	}
}

module.exports = fileUpload;