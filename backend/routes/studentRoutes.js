
const express = require("express");
const { getPublishedCourses, getCourseTopics } = require("../controllers/studentController");
const router = express.Router();

router.get("/", getPublishedCourses);
router.get("/:courseId/topics", getCourseTopics);

module.exports = router;