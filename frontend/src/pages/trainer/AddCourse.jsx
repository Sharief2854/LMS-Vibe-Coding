import {
    Box,
    Paper,
    TextField,
    Typography,
    Button,
} from "@mui/material";

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../../api/API";

function AddCourse() {
    const navigate = useNavigate();

    const [formData, setFormData] =
        useState({
            title: "",
            description: "",
        });

    const handleSubmit = async (
        e
    ) => {
        e.preventDefault();

        await API.post(
            "/trainer/course",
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
                Add Course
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
                    Save Course
                </Button>
            </form>
        </Paper>
    );
}

export default AddCourse;