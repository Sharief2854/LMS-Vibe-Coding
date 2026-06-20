import { useState, useEffect } from "react";
import {
    Box,
    Container,
    Typography,
    Button,
    Grid,
    Card,
    CardContent,
    CardActions,
    IconButton,
    Chip,
    useMediaQuery,
    useTheme,
    Fade,
    Zoom,
    Slide,
    Avatar,
    Divider
} from "@mui/material";
import {
    School,
    EmojiEvents,
    SupportAgent,
    ArrowForward,
    PlayCircle,
    TrendingUp,
    Security,
    Speed,
    Star,
    ChevronRight
} from "@mui/icons-material";

function Home() {
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
    const isTablet = useMediaQuery(theme.breakpoints.between('sm', 'md'));
    const [animated, setAnimated] = useState(false);

    useEffect(() => {
        setAnimated(true);
    }, []);

    const features = [
        {
            title: "Easy Learning",
            description: "Access high-quality courses and learn at your own pace with interactive content.",
            icon: <School sx={{ fontSize: 40, color: "#667eea" }} />,
            color: "#667eea",
            bgColor: "#f0f0ff"
        },
        {
            title: "Expert Trainers",
            description: "Learn from industry professionals with real-world experience and mentorship.",
            icon: <SupportAgent sx={{ fontSize: 40, color: "#f093fb" }} />,
            color: "#f093fb",
            bgColor: "#fff0f8"
        },
        {
            title: "Placement Support",
            description: "Get interview preparation, resume building, and placement assistance.",
            icon: <EmojiEvents sx={{ fontSize: 40, color: "#f5576c" }} />,
            color: "#f5576c",
            bgColor: "#fff0f2"
        },
        {
            title: "Live Projects",
            description: "Work on real-world projects and build an impressive portfolio.",
            icon: <TrendingUp sx={{ fontSize: 40, color: "#4facfe" }} />,
            color: "#4facfe",
            bgColor: "#f0f8ff"
        },
        {
            title: "24/7 Support",
            description: "Get round-the-clock support from our dedicated team.",
            icon: <Security sx={{ fontSize: 40, color: "#43e97b" }} />,
            color: "#43e97b",
            bgColor: "#f0fff4"
        },
        {
            title: "Fast Track",
            description: "Accelerate your learning with our intensive bootcamps.",
            icon: <Speed sx={{ fontSize: 40, color: "#fa709a" }} />,
            color: "#fa709a",
            bgColor: "#fff0f5"
        }
    ];

    const stats = [
        { number: "10K+", label: "Students Trained" },
        { number: "500+", label: "Projects Completed" },
        { number: "95%", label: "Placement Rate" },
        { number: "50+", label: "Expert Trainers" }
    ];

    return (
        <>
            {/* Hero Section with Gradient Background */}
            <Box
                sx={{
                    minHeight: "90vh",
                    display: "flex",
                    alignItems: "center",
                    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                    position: "relative",
                    overflow: "hidden",
                    "&::before": {
                        content: '""',
                        position: "absolute",
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        background: "url('data:image/svg+xml,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 1440 320\"><path fill=\"rgba(255,255,255,0.1)\" fill-opacity=\"1\" d=\"M0,96L48,112C96,128,192,160,288,160C384,160,480,128,576,122.7C672,117,768,139,864,154.7C960,171,1056,181,1152,165.3C1248,149,1344,107,1392,85.3L1440,64L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z\"></path></svg>')",
                        backgroundRepeat: "no-repeat",
                        backgroundPosition: "bottom",
                        backgroundSize: "cover",
                        opacity: 0.3
                    }
                }}
            >
                <Container maxWidth="lg">
                    <Grid container spacing={isMobile ? 3 : 5} alignItems="center">
                        <Grid size={{ xs: 12, md: 6 }}>
                            <Fade in timeout={1000}>
                                <Box>
                                    <Chip
                                        label="Welcome to MyApp"
                                        sx={{
                                            bgcolor: "rgba(255,255,255,0.2)",
                                            color: "white",
                                            mb: 3,
                                            backdropFilter: "blur(10px)",
                                            fontWeight: "bold"
                                        }}
                                    />
                                    <Typography
                                        variant={isMobile ? "h3" : "h1"}
                                        sx={{
                                            fontWeight: "bold",
                                            color: "white",
                                            fontSize: isMobile ? "2.5rem" : isTablet ? "3.5rem" : "4.5rem",
                                            lineHeight: 1.2,
                                            mb: 2,
                                            textShadow: "2px 2px 4px rgba(0,0,0,0.1)"
                                        }}
                                    >
                                        Learn Skills.
                                        <br />
                                        Build Projects.
                                        <br />
                                        Get Hired.
                                    </Typography>

                                    <Typography
                                        variant="h6"
                                        sx={{
                                            color: "rgba(255,255,255,0.9)",
                                            mb: 4,
                                            fontSize: isMobile ? "1rem" : "1.25rem"
                                        }}
                                    >
                                        Master Frontend, MERN Stack, Java Full Stack, and modern
                                        technologies through hands-on projects and expert guidance.
                                    </Typography>

                                    <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
                                        <Button
                                            variant="contained"
                                            size="large"
                                            endIcon={<ArrowForward />}
                                            sx={{
                                                bgcolor: "white",
                                                color: "#667eea",
                                                "&:hover": {
                                                    bgcolor: "rgba(255,255,255,0.9)",
                                                    transform: "translateY(-2px)"
                                                },
                                                transition: "all 0.3s ease"
                                            }}
                                        >
                                            Explore Courses
                                        </Button>

                                        <Button
                                            variant="outlined"
                                            size="large"
                                            startIcon={<PlayCircle />}
                                            sx={{
                                                color: "white",
                                                borderColor: "white",
                                                "&:hover": {
                                                    borderColor: "white",
                                                    bgcolor: "rgba(255,255,255,0.1)",
                                                    transform: "translateY(-2px)"
                                                },
                                                transition: "all 0.3s ease"
                                            }}
                                        >
                                            Watch Demo
                                        </Button>
                                    </Box>
                                </Box>
                            </Fade>
                        </Grid>

                        <Grid size={{ xs: 12, md: 6 }}>
                            <Zoom in timeout={1000}>
                                <Box
                                    sx={{
                                        position: "relative",
                                        "&::before": {
                                            content: '""',
                                            position: "absolute",
                                            top: -20,
                                            left: -20,
                                            right: 20,
                                            bottom: 20,
                                            border: "2px solid rgba(255,255,255,0.2)",
                                            borderRadius: "24px",
                                            zIndex: 0
                                        }
                                    }}
                                >
                                    <img
                                        src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f"
                                        alt="Learning"
                                        style={{
                                            width: "100%",
                                            borderRadius: "24px",
                                            position: "relative",
                                            zIndex: 1,
                                            boxShadow: "0 20px 40px rgba(0,0,0,0.2)"
                                        }}
                                    />
                                </Box>
                            </Zoom>
                        </Grid>
                    </Grid>
                </Container>
            </Box>

            {/* Stats Section */}
            <Box sx={{ py: 6, bgcolor: "#f8fafc" }}>
                <Container>
                    <Grid container spacing={3}>
                        {stats.map((stat, index) => (
                            <Grid size={{ xs: 6, sm: 3 }} key={index}>
                                <Slide direction="up" in={animated} timeout={500 + index * 100}>
                                    <Box sx={{ textAlign: "center" }}>
                                        <Typography
                                            variant="h3"
                                            sx={{
                                                fontWeight: "bold",
                                                background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                                                backgroundClip: "text",
                                                WebkitBackgroundClip: "text",
                                                color: "transparent",
                                                fontSize: isMobile ? "2rem" : "2.5rem"
                                            }}
                                        >
                                            {stat.number}
                                        </Typography>
                                        <Typography color="text.secondary" sx={{ mt: 1 }}>
                                            {stat.label}
                                        </Typography>
                                    </Box>
                                </Slide>
                            </Grid>
                        ))}
                    </Grid>
                </Container>
            </Box>

            {/* Features Section */}
            <Container sx={{ py: 8 }}>
                <Typography
                    variant="h2"
                    align="center"
                    gutterBottom
                    sx={{
                        fontWeight: "bold",
                        fontSize: isMobile ? "2rem" : "3rem",
                        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                        backgroundClip: "text",
                        WebkitBackgroundClip: "text",
                        color: "transparent"
                    }}
                >
                    Why Choose Us?
                </Typography>

                <Typography
                    variant="h6"
                    align="center"
                    color="text.secondary"
                    sx={{ mb: 6, maxWidth: "600px", mx: "auto" }}
                >
                    Everything you need to start your tech career in one place
                </Typography>

                <Grid container spacing={4}>
                    {features.map((feature, index) => (
                        <Grid
                            size={{ xs: 12, sm: 6, md: 4 }}
                            key={index}
                        >
                            <Fade in timeout={500 + index * 100}>
                                <Card
                                    sx={{
                                        height: "100%",
                                        borderRadius: "20px",
                                        transition: "all 0.3s ease",
                                        cursor: "pointer",
                                        "&:hover": {
                                            transform: "translateY(-10px)",
                                            boxShadow: "0 20px 40px rgba(0,0,0,0.1)"
                                        }
                                    }}
                                >
                                    <CardContent sx={{ textAlign: "center", p: 4 }}>
                                        <Avatar
                                            sx={{
                                                width: 80,
                                                height: 80,
                                                bgcolor: feature.bgColor,
                                                color: feature.color,
                                                margin: "0 auto 20px",
                                                boxShadow: `0 10px 20px ${feature.color}20`
                                            }}
                                        >
                                            {feature.icon}
                                        </Avatar>
                                        <Typography
                                            variant="h5"
                                            gutterBottom
                                            fontWeight="bold"
                                            sx={{ mb: 2 }}
                                        >
                                            {feature.title}
                                        </Typography>
                                        <Typography color="text.secondary" sx={{ lineHeight: 1.6 }}>
                                            {feature.description}
                                        </Typography>
                                    </CardContent>
                                </Card>
                            </Fade>
                        </Grid>
                    ))}
                </Grid>
            </Container>

            {/* CTA Section with Gradient */}
            <Box
                sx={{
                    py: 12,
                    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                    color: "white",
                    textAlign: "center",
                    position: "relative",
                    overflow: "hidden"
                }}
            >
                <Container>
                    <Slide direction="up" in={animated} timeout={800}>
                        <Box>
                            <Typography
                                variant="h2"
                                sx={{
                                    fontWeight: "bold",
                                    fontSize: isMobile ? "2rem" : "3rem",
                                    mb: 2
                                }}
                            >
                                Ready to Start Your Career?
                            </Typography>

                            <Typography
                                variant="h5"
                                sx={{
                                    mb: 4,
                                    opacity: 0.95,
                                    maxWidth: "600px",
                                    mx: "auto"
                                }}
                            >
                                Join thousands of students who transformed their careers with us
                            </Typography>

                            <Box sx={{ display: "flex", gap: 2, justifyContent: "center", flexWrap: "wrap" }}>
                                <Button
                                    variant="contained"
                                    size="large"
                                    sx={{
                                        bgcolor: "white",
                                        color: "#667eea",
                                        px: 4,
                                        py: 1.5,
                                        fontSize: "1.1rem",
                                        "&:hover": {
                                            bgcolor: "rgba(255,255,255,0.9)",
                                            transform: "translateY(-2px)"
                                        },
                                        transition: "all 0.3s ease"
                                    }}
                                >
                                    Enroll Now
                                </Button>

                                <Button
                                    variant="outlined"
                                    size="large"
                                    sx={{
                                        color: "white",
                                        borderColor: "white",
                                        px: 4,
                                        py: 1.5,
                                        fontSize: "1.1rem",
                                        "&:hover": {
                                            borderColor: "white",
                                            bgcolor: "rgba(255,255,255,0.1)",
                                            transform: "translateY(-2px)"
                                        }
                                    }}
                                >
                                    Contact Us
                                </Button>
                            </Box>
                        </Box>
                    </Slide>
                </Container>
            </Box>

            {/* Testimonial Section */}
            <Container sx={{ py: 8 }}>
                <Typography
                    variant="h3"
                    align="center"
                    gutterBottom
                    fontWeight="bold"
                >
                    What Our Students Say
                </Typography>

                <Typography
                    align="center"
                    color="text.secondary"
                    sx={{ mb: 6 }}
                >
                    Real success stories from our alumni
                </Typography>

                <Grid container spacing={3}>
                    {[1, 2, 3].map((item) => (
                        <Grid size={{ xs: 12, md: 4 }} key={item}>
                            <Card sx={{
                                p: 3,
                                borderRadius: "20px",
                                height: "100%",
                                background: "#f8fafc"
                            }}>
                                <Box sx={{ display: "flex", mb: 2 }}>
                                    {[...Array(5)].map((_, i) => (
                                        <Star key={i} sx={{ color: "#ffc107", fontSize: 20 }} />
                                    ))}
                                </Box>
                                <Typography sx={{ mb: 3, fontStyle: "italic" }}>
                                    "Excellent program! The instructors are knowledgeable and supportive.
                                    Got placed in my dream company within 3 months of completing the course."
                                </Typography>
                                <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                                    <Avatar src={`https://i.pravatar.cc/150?img=${item}`} />
                                    <Box>
                                        <Typography fontWeight="bold">Student {item}</Typography>
                                        <Typography variant="body2" color="text.secondary">
                                            Software Engineer
                                        </Typography>
                                    </Box>
                                </Box>
                            </Card>
                        </Grid>
                    ))}
                </Grid>
            </Container>
        </>
    );
}

export default Home;