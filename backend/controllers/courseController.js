const Course = require("../models/Course");

const createCourse = async (req, res) => {
    try {
        const { title, description } = req.body;

        const course = await Course.create({
            title,
            description,
            trainer: req.user.id,
        });

        return res.status(201).json({
            success: true,
            message: "Course created successfully",
            course,
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

const getAllCourses = async (req, res) => {
    try {
        const courses = await Course.find({
            trainer: req.user.id,
        }).sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            count: courses.length,
            courses,
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

const getCourseById = async (req, res) => {
    try {
        const course = await Course.findOne({
            _id: req.params.id,
            trainer: req.user.id,
        });

        if (!course) {
            return res.status(404).json({
                success: false,
                message: "Course not found",
            });
        }

        return res.status(200).json({
            success: true,
            course,
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

const updateCourse = async (req, res) => {
    try {
        const { title, description } = req.body;

        const course = await Course.findOneAndUpdate(
            {
                _id: req.params.id,
                trainer: req.user.id,
            },
            {
                title,
                description,
            },
            {
                new: true,
            }
        );

        if (!course) {
            return res.status(404).json({
                success: false,
                message: "Course not found",
            });
        }

        return res.status(200).json({
            success: true,
            message: "Course updated successfully",
            course,
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};


const deleteCourse = async (req, res) => {
    try {
        const course = await Course.findOneAndDelete({
            _id: req.params.id,
            trainer: req.user.id,
        });

        if (!course) {
            return res.status(404).json({
                success: false,
                message: "Course not found",
            });
        }

        return res.status(200).json({
            success: true,
            message: "Course deleted successfully",
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};


const publishCourse = async (
    req,
    res
) => {
    try {
        const { isPublished } =
            req.body;

        const course =
            await Course.findOneAndUpdate(
                {
                    _id: req.params.id,
                    trainer: req.user.id,
                },
                {
                    isPublished,
                },
                {
                    new: true,
                }
            );

        if (!course) {
            return res.status(404).json({
                success: false,
                message: "Course not found",
            });
        }

        return res.status(200).json({
            success: true,
            message: isPublished
                ? "Course published successfully"
                : "Course unpublished successfully",
            course,
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};


module.exports={
    createCourse,
    getAllCourses,
    getCourseById,
    updateCourse,
    deleteCourse,
    publishCourse
}