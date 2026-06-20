import {
    Box,
    Button,
    Card,
    CardContent,
    Typography,
    TextField,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Paper,
    IconButton,
    CircularProgress,
    Chip,
} from "@mui/material";

import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../../api/API";

function ManageCourses() {
    const navigate = useNavigate();

    const [courses, setCourses] = useState([]);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(false);

    const getCourses = async () => {
        try {
            setLoading(true);

            const response = await API.get("/trainer/course");

            setCourses(response.data.courses);
        } catch (error) {
            console.log(error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        getCourses();
    }, []);

    const handleDelete = async (id) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this course?"
        );

        if (!confirmDelete) return;

        try {
            await API.delete(`/trainer/course/${id}`);

            getCourses();
        } catch (error) {
            console.log(error);
        }
    };

    const togglePublish = async (
        id,
        currentStatus
    ) => {
        try {
            await API.patch(
                `/trainer/course/${id}/publish`,
                {
                    isPublished: !currentStatus,
                }
            );

            getCourses();
        } catch (error) {
            console.log(error);
        }
    };

    const filteredCourses = courses.filter(
        (course) =>
            course.title
                .toLowerCase()
                .includes(search.toLowerCase())
    );

    return (
        <Box>
            <Box
                display="flex"
                justifyContent="space-between"
                mb={3}
            >
                <Typography
                    variant="h4"
                    fontWeight="bold"
                >
                    Manage Courses
                </Typography>

                <Button
                    variant="contained"
                    onClick={() =>
                        navigate(
                            "/trainer/dashboard/courses/add"
                        )
                    }
                >
                    Add Course
                </Button>
            </Box>

            <Card sx={{ mb: 3 }}>
                <CardContent>
                    <TextField
                        fullWidth
                        label="Search Course"
                        value={search}
                        onChange={(e) =>
                            setSearch(
                                e.target.value
                            )
                        }
                    />
                </CardContent>
            </Card>

            <TableContainer
                component={Paper}
            >
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell>
                                Title
                            </TableCell>

                            <TableCell>
                                Description
                            </TableCell>

                            <TableCell>
                                Status
                            </TableCell>

                            <TableCell>
                                Actions
                            </TableCell>
                        </TableRow>
                    </TableHead>

                    <TableBody>
                        {loading ? (
                            <TableRow>
                                <TableCell
                                    colSpan={4}
                                    align="center"
                                >
                                    <CircularProgress />
                                </TableCell>
                            </TableRow>
                        ) : filteredCourses.length ===
                            0 ? (
                            <TableRow>
                                <TableCell
                                    colSpan={4}
                                    align="center"
                                >
                                    No Courses Found
                                </TableCell>
                            </TableRow>
                        ) : (
                            filteredCourses.map(
                                (course) => (
                                    <TableRow
                                        key={
                                            course._id
                                        }
                                    >
                                        <TableCell>
                                            {
                                                course.title
                                            }
                                        </TableCell>

                                        <TableCell>
                                            {
                                                course.description
                                            }
                                        </TableCell>

                                        <TableCell>
                                            {course.isPublished ? (
                                                <Chip
                                                    label="Published"
                                                    color="success"
                                                />
                                            ) : (
                                                <Chip
                                                    label="Draft"
                                                    color="warning"
                                                />
                                            )}
                                        </TableCell>

                                        <TableCell>
                                            <Button
                                                size="small"
                                                variant="contained"
                                                sx={{
                                                    mr: 1,
                                                }}
                                                onClick={() =>
                                                    navigate(
                                                        `/trainer/dashboard/courses/topic/${course._id}`
                                                    )
                                                }
                                            >
                                                Topics
                                            </Button>

                                            <Button
                                                size="small"
                                                variant="outlined"
                                                color={
                                                    course.isPublished
                                                        ? "error"
                                                        : "success"
                                                }
                                                sx={{
                                                    mr: 1,
                                                }}
                                                onClick={() =>
                                                    togglePublish(
                                                        course._id,
                                                        course.isPublished
                                                    )
                                                }
                                            >
                                                {course.isPublished
                                                    ? "Unpublish"
                                                    : "Publish"}
                                            </Button>

                                            <IconButton
                                                onClick={() =>
                                                    navigate(
                                                        `/trainer/dashboard/courses/edit/${course._id}`
                                                    )
                                                }
                                            >
                                                <EditIcon />
                                            </IconButton>

                                            <IconButton
                                                color="error"
                                                onClick={() =>
                                                    handleDelete(
                                                        course._id
                                                    )
                                                }
                                            >
                                                <DeleteIcon />
                                            </IconButton>
                                        </TableCell>
                                    </TableRow>
                                )
                            )
                        )}
                    </TableBody>
                </Table>
            </TableContainer>
        </Box>
    );
}

export default ManageCourses;