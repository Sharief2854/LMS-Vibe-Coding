const Course = require("../models/Course");
const Topic = require("../models/Topic");

const getPublishedCourses =
    async (req, res) => {
        try {
            const courses = await Course.find({
                isPublished: true,
            }).populate("trainer", "name email") 
            .sort({ createdAt: -1 });
            console.log(courses)
            return res.status(200).json({
                success: true,
                count: courses.length,
                courses,
            });
        } catch (error) {
            return res.status(500).json({
                success: false,
                message:
                    error.message,
            });
        }
    };

const getCourseTopics = async (req, res) => {
    try {
        const topics = await Topic.find({
            course: req.params.courseId,
        }).sort({ order: 1 });

        return res.status(200).json({
            success: true,
            topics,
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

module.exports = {
    getPublishedCourses,
    getCourseTopics
};