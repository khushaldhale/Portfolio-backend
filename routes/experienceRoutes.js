const express = require("express");
const { authentication } = require("../middlewares/authentication");
const { createExperience } = require("../controllers/experience");
const router = express.Router();

router.post("/", authentication, createExperience);


module.exports = router; 