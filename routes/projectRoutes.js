const express = require('express');
const { authentication } = require('../middlewares/authentication');
const { createProject, getAllProjects } = require('../controllers/project');
const router = express.Router();


router.post("/", authentication, createProject);
router.get("/", authentication, getAllProjects);


module.exports = router; 