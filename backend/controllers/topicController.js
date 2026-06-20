const Topic = require("../models/Topic");
const Course = require("../models/Course");

const createTopic = async (req, res) => {
    try {
        
        const {
            course,
            topicName,
            description,
            videoUrl,
            order,
        } = req.body;
        console.log(req.body);
        const existingCourse =
            await Course.findOne({
                _id: course,
                trainer: req.user.id,
            });

        if (!existingCourse) {
            return res.status(404).json({
                success: false,
                message: "Course not found",
            });
        }

        const topic = await Topic.create({
            course,
            topicName,
            description,
            videoUrl,
            order,
            trainer: req.user.id,
        });

        return res.status(201).json({
            success: true,
            message:
                "Topic created successfully",
            topic,
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};


const getTopicsByCourse = async (
    req,
    res
) => {
    try {
        const { courseId } = req.params;
        console.log(courseId);
        const course =
            await Course.findOne({
                _id: courseId,
                trainer: req.user.id,
            });

        if (!course) {
            return res.status(404).json({
                success: false,
                message: "Course not found",
            });
        }

        const topics = await Topic.find({
            course: courseId,
        }).sort({ order: 1 });

        return res.status(200).json({
            success: true,
            count: topics.length,
            topics,
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

const getTopicById = async (
    req,
    res
) => {
    try {
        const topic =
            await Topic.findById(
                req.params.id
            );

        if (!topic) {
            return res.status(404).json({
                success: false,
                message: "Topic not found",
            });
        }

        return res.status(200).json({
            success: true,
            topic,
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

const updateTopic = async (
    req,
    res
) => {
    try {
        const {
            topicName,
            description,
            videoUrl,
            order,
        } = req.body;

        const topic =
            await Topic.findByIdAndUpdate(
                req.params.id,
                {
                    topicName,
                    description,
                    videoUrl,
                    order,
                },
                {
                    new: true,
                }
            );

        if (!topic) {
            return res.status(404).json({
                success: false,
                message: "Topic not found",
            });
        }

        return res.status(200).json({
            success: true,
            message:
                "Topic updated successfully",
            topic,
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

const deleteTopic = async (
    req,
    res
) => {
    try {
        const topic =
            await Topic.findByIdAndDelete(
                req.params.id
            );

        if (!topic) {
            return res.status(404).json({
                success: false,
                message: "Topic not found",
            });
        }

        return res.status(200).json({
            success: true,
            message:
                "Topic deleted successfully",
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

module.exports = {
    createTopic,
    getTopicsByCourse,
    getTopicById,
    updateTopic,
    deleteTopic,
};