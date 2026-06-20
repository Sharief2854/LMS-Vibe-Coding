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
} from "@mui/material";

import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

import { useEffect, useState } from "react";
import {
    useNavigate,
    useParams,
} from "react-router-dom";

import API from "../../api/API";

function CourseTopics() {
    const navigate = useNavigate();

    const { courseId } = useParams();

    const [topics, setTopics] = useState([]);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(false);

    const getTopics = async () => {
        try {
            setLoading(true);

            const response = await API.get(
                `/trainer/topics/course/${courseId}`
            );

            setTopics(response.data.topics);
        } catch (error) {
            console.log(error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        getTopics();
    }, []);

    const handleDelete = async (id) => {
        const confirmDelete =
            window.confirm(
                "Are you sure you want to delete this topic?"
            );

        if (!confirmDelete) return;

        try {
            await API.delete(
                `/trainer/topics/${id}`
            );

            getTopics();
        } catch (error) {
            console.log(error);
        }
    };

    const filteredTopics =
        topics.filter((topic) =>
            topic.topicName
                .toLowerCase()
                .includes(search.toLowerCase())
        );

    return (
        <Box>
            {/* Header */}
            <Box
                display="flex"
                justifyContent="space-between"
                alignItems="center"
                mb={3}
            >
                <Typography
                    variant="h4"
                    fontWeight="bold"
                >
                    Manage Topics
                </Typography>

                <Button
                    variant="contained"
                    onClick={() =>
                        navigate(
                            `/trainer/dashboard/courses/${courseId}/topics/add`
                        )
                    }
                >
                    Add Topic
                </Button>
            </Box>

            {/* Search */}
            <Card sx={{ mb: 3 }}>
                <CardContent>
                    <TextField
                        fullWidth
                        label="Search Topic"
                        value={search}
                        onChange={(e) =>
                            setSearch(e.target.value)
                        }
                    />
                </CardContent>
            </Card>

            {/* Topics Table */}
            <TableContainer
                component={Paper}
            >
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell>
                                Order
                            </TableCell>

                            <TableCell>
                                Topic Name
                            </TableCell>

                            <TableCell>
                                Video URL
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
                        ) : filteredTopics.length ===
                            0 ? (
                            <TableRow>
                                <TableCell
                                    colSpan={4}
                                    align="center"
                                >
                                    No Topics Found
                                </TableCell>
                            </TableRow>
                        ) : (
                            filteredTopics.map(
                                (topic) => (
                                    <TableRow
                                        key={topic._id}
                                    >
                                        <TableCell>
                                            {topic.order}
                                        </TableCell>

                                        <TableCell>
                                            {
                                                topic.topicName
                                            }
                                        </TableCell>

                                        <TableCell>
                                            <a
                                                href={
                                                    topic.videoUrl
                                                }
                                                target="_blank"
                                                rel="noreferrer"
                                            >
                                                View Video
                                            </a>
                                        </TableCell>

                                        <TableCell>
                                            <IconButton
                                                onClick={() =>
                                                    navigate(
                                                        `/trainer/dashboard/topics/edit/${topic._id}`
                                                    )
                                                }
                                            >
                                                <EditIcon />
                                            </IconButton>

                                            <IconButton
                                                color="error"
                                                onClick={() =>
                                                    handleDelete(
                                                        topic._id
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

export default CourseTopics;