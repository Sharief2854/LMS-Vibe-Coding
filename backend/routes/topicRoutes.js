const express = require("express");

const {
    createTopic,
    getTopicsByCourse,
    getTopicById,
    updateTopic,
    deleteTopic,
} = require("../controllers/topicController");
const isTrainer = require("../middleware/isTrainer");



const router = express.Router();

router.post("/", isTrainer, createTopic);

router.get("/course/:courseId", isTrainer, getTopicsByCourse);

router.get("/:id", isTrainer, getTopicById);

router.put("/:id", isTrainer, updateTopic);

router.delete("/:id", isTrainer, deleteTopic);

module.exports = router;