const express = require("express");
const app = express();
require("dotenv").config();
const dbConnect = require("./config/database");
const cookies = require("cookie-parser");
const fileUpload = require("express-fileupload");
const cloudinaryConnect = require("./config/cloudinary");
const { getHomeData } = require("./controllers/home");
const helmet = require("helmet");
const cors = require("cors");
const { createContact } = require("./controllers/contact");


app.use(express.json());
app.use(cookies());
app.use(fileUpload({
	useTempFiles: true,
	tempFileDir: "/temp/"
}))
app.use(helmet());
app.use(cors({
	origin: "http://localhost:5173"
}))
app.get("/", (req, res, next) => {
	return res.status(200)
		.json({
			success: true,
			message: "server is up and running."
		})
})
app.get("/home/data", getHomeData);
app.post("/contact", createContact);

dbConnect();
cloudinaryConnect();


const authRoutes = require("./routes/authRoutes");
app.use("/api/v1/auth", authRoutes);

const skillRoutes = require("./routes/skillRoutes");
app.use("/api/v1/skills", skillRoutes);

const projectRoutes = require("./routes/projectRoutes");
app.use("/api/v1/projects", projectRoutes);

const experienceRoutes = require("./routes/experienceRoutes");
app.use("/api/v1/experience", experienceRoutes);


const PORT = process.env.PORT || 4001;
const server = app.listen(PORT, () => {
	console.log("server is listening at : ", PORT)
})