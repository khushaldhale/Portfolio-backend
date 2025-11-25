const express = require("express");
const { authentication } = require("../middlewares/authentication");
const { createSkill, getSkills } = require("../controllers/skills");
const router = express.Router();


router.post("/", authentication, createSkill);
router.get("/", authentication, getSkills);

module.exports = router; 