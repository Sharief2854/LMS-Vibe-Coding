import {
    Box,
    Paper,
    TextField,
    Typography,
    Button,
} from "@mui/material";

import {
    useParams,
    useNavigate,
} from "react-router-dom";

import {
    useEffect,
    useState,
} from "react";

import API from "../../api/API";

function EditCourse() {
    const { id } = useParams();

    const navigate = useNavigate();

    const [formData, setFormData] =
        useState({
            title: "",
            description: "",
        });

    useEffect(() => {
        getCourse();
    }, []);

    const getCourse =
        async () => {
            const response =
                await API.get(
                    `/trainer/course/${id}`
                );

            setFormData(
                response.data.course
            );
        };

    const handleSubmit = async (
        e
    ) => {
        e.preventDefault();

        await API.put(
            `/trainer/course/${id}`,
            formData
        );

        navigate(
            "/trainer/dashboard/courses"
        );
    };

    return (
        <Paper sx={{ p: 4 }}>
            <Typography
                variant="h4"
                mb={3}
            >
                Edit Course
            </Typography>

            <form onSubmit={handleSubmit}>
                <TextField
                    fullWidth
                    label="Course Title"
                    margin="normal"
                    value={formData.title}
                    onChange={(e) =>
                        setFormData({
                            ...formData,
                            title:
                                e.target.value,
                        })
                    }
                />

                <TextField
                    fullWidth
                    multiline
                    rows={4}
                    label="Description"
                    margin="normal"
                    value={
                        formData.description
                    }
                    onChange={(e) =>
                        setFormData({
                            ...formData,
                            description:
                                e.target.value,
                        })
                    }
                />

                <Button
                    type="submit"
                    variant="contained"
                    sx={{ mt: 2 }}
                >
                    Update Course
                </Button>
            </form>
        </Paper>
    );
}

export default EditCourse;