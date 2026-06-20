import {
    Box,
    Paper,
    Typography,
    List,
    ListItemButton,
    ListItemText,
    CircularProgress,
} from "@mui/material";

import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../../api/API";

function StudentCourseDetails() {
    const { courseId } = useParams();

    const [topics, setTopics] = useState([]);
    const [selectedTopic, setSelectedTopic] =
        useState(null);

    const [loading, setLoading] =
        useState(false);

    const getDriveEmbedUrl = (url) => {
        if (!url) return "";

        const match =
            url.match(/\/d\/(.*?)\//);

        if (!match) return "";

        return `https://drive.google.com/file/d/${match[1]}/preview`;
    };

    const getTopics = async () => {
        try {
            setLoading(true);

            const response = await API.get(
                `/student/courses/${courseId}/topics`
            );

            setTopics(
                response.data.topics || []
            );

            if (
                response.data.topics &&
                response.data.topics.length > 0
            ) {
                setSelectedTopic(
                    response.data.topics[0]
                );
            }
        } catch (error) {
            console.log(error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        getTopics();
    }, [courseId]);

    if (loading) {
        return (
            <Box
                display="flex"
                justifyContent="center"
                alignItems="center"
                height="80vh"
            >
                <CircularProgress />
            </Box>
        );
    }

    return (
        <Box
            sx={{
                display: "flex",
                gap: 2,
                height: "calc(100vh - 80px)",
                p: 2,
            }}
        >
            {/* Left Side */}
            <Paper
                elevation={2}
                sx={{
                    width: "30%",
                    overflowY: "auto",
                }}
            >
                <Typography
                    variant="h6"
                    sx={{
                        p: 2,
                        borderBottom:
                            "1px solid #eee",
                    }}
                >
                    Course Topics
                </Typography>

                <List>
                    {topics.map((topic) => (
                        <ListItemButton
                            key={topic._id}
                            selected={
                                selectedTopic?._id ===
                                topic._id
                            }
                            onClick={() =>
                                setSelectedTopic(
                                    topic
                                )
                            }
                        >
                            <ListItemText
                                primary={`${topic.order}. ${topic.topicName}`}
                            />
                        </ListItemButton>
                    ))}
                </List>
            </Paper>

            {/* Right Side */}
            <Paper
                elevation={2}
                sx={{
                    flex: 1,
                    p: 3,
                    overflowY: "auto",
                }}
            >
                {selectedTopic ? (
                    <>
                        <Typography
                            variant="h4"
                            gutterBottom
                        >
                            {
                                selectedTopic.topicName
                            }
                        </Typography>

                        {/* Video */}
                        <Box
                            sx={{
                                mb: 3,
                            }}
                        >
                            <iframe
                                width="100%"
                                height="500"
                                src={getDriveEmbedUrl(
                                    selectedTopic.videoUrl
                                )}
                                title={
                                    selectedTopic.topicName
                                }
                                frameBorder="0"
                                allow="autoplay"
                                allowFullScreen
                            />
                        </Box>

                        {/* Description */}
                        <Typography
                            variant="h6"
                            gutterBottom
                        >
                            Description
                        </Typography>

                        <Typography
                            sx={{
                                whiteSpace:
                                    "pre-wrap",
                            }}
                        >
                            {
                                selectedTopic.description
                            }
                        </Typography>
                    </>
                ) : (
                    <Typography>
                        No topics available.
                    </Typography>
                )}
            </Paper>
        </Box>
    );
}

export default StudentCourseDetails;