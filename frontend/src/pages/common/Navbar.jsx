import { useState, useEffect } from "react";
import {
    AppBar,
    Toolbar,
    Typography,
    Button,
    IconButton,
    Drawer,
    List,
    ListItem,
    ListItemText,
    Box,
    useMediaQuery,
    useTheme,
    Slide,
    useScrollTrigger
} from "@mui/material";
import { Link, useLocation } from "react-router-dom";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";

function Navbar() {
    const [mobileOpen, setMobileOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
    const location = useLocation();
    const trigger = useScrollTrigger();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const handleDrawerToggle = () => {
        setMobileOpen(!mobileOpen);
    };

    useEffect(() => {
        setMobileOpen(false);
    }, [location]);

    const navItems = [
        { text: "Home", path: "/" },
        { text: "Login", path: "/login" },
        { text: "Register", path: "/register" },
    ];

    const isActive = (path) => location.pathname === path;

    const drawer = (
        <Box sx={{
            width: '100%',
            height: '100%',
            bgcolor: "#ffffff",
            display: 'flex',
            flexDirection: 'column'
        }}>
            <Box sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                p: 2.5,
                borderBottom: "1px solid #e0e0e0"
            }}>
                <Typography
                    variant="h6"
                    sx={{
                        fontWeight: 800,
                        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                        backgroundClip: "text",
                        WebkitBackgroundClip: "text",
                        color: "transparent",
                    }}
                >
                    MyApp
                </Typography>
                <IconButton onClick={handleDrawerToggle} edge="end">
                    <CloseIcon />
                </IconButton>
            </Box>
            <List sx={{ flex: 1, pt: 2 }}>
                {navItems.map((item) => (
                    <ListItem
                        key={item.text}
                        component={Link}
                        to={item.path}
                        onClick={handleDrawerToggle}
                        sx={{
                            textAlign: "center",
                            my: 0.5,
                            mx: 1.5,
                            borderRadius: "12px",
                            bgcolor: isActive(item.path) ? "#f0f0ff" : "transparent",
                            '&:hover': {
                                bgcolor: '#f5f5ff',
                            },
                        }}
                    >
                        <ListItemText
                            primary={item.text}
                            primaryTypographyProps={{
                                sx: {
                                    fontWeight: isActive(item.path) ? 700 : 500,
                                    color: isActive(item.path) ? "#667eea" : "#333",
                                    fontSize: "1.1rem"
                                }
                            }}
                        />
                    </ListItem>
                ))}
            </List>
        </Box>
    );

    return (
        <>
            <Slide appear={false} direction="down" in={!trigger}>
                <AppBar
                    position="fixed"
                    elevation={scrolled ? 3 : 0}
                    sx={{
                        bgcolor: scrolled ? "#ffffff" : "rgba(255, 255, 255, 0.98)",
                        borderBottom: "1px solid #e0e0e0",
                        transition: "all 0.3s ease",
                    }}
                >
                    <Box sx={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        px: { xs: 2, sm: 3, md: 4, lg: 6 },
                        py: { xs: 1, sm: 1.5 },
                        maxWidth: '1400px',
                        margin: '0 auto',
                        width: '100%'
                    }}>
                        {/* Logo */}
                        <Typography
                            component={Link}
                            to="/"
                            sx={{
                                fontWeight: 800,
                                fontSize: { xs: "1.4rem", sm: "1.6rem", md: "1.8rem" },
                                background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                                backgroundClip: "text",
                                WebkitBackgroundClip: "text",
                                color: "transparent",
                                textDecoration: "none",
                                letterSpacing: "-0.5px",
                                '&:hover': {
                                    opacity: 0.8,
                                },
                                cursor: "pointer"
                            }}
                        >
                            MyApp
                        </Typography>

                        {/* Desktop Menu */}
                        <Box sx={{
                            display: { xs: 'none', sm: 'flex' },
                            gap: { sm: 1, md: 2, lg: 3 },
                            alignItems: "center"
                        }}>
                            {navItems.map((item) => (
                                <Button
                                    key={item.text}
                                    component={Link}
                                    to={item.path}
                                    sx={{
                                        color: isActive(item.path) ? "#667eea" : "#555",
                                        fontWeight: isActive(item.path) ? 700 : 600,
                                        fontSize: { sm: "0.9rem", md: "1rem" },
                                        textTransform: "none",
                                        px: { sm: 2, md: 3 },
                                        py: 1,
                                        borderRadius: "8px",
                                        transition: "all 0.2s ease",
                                        '&:hover': {
                                            backgroundColor: "rgba(102, 126, 234, 0.1)",
                                            color: "#667eea",
                                        },
                                        position: 'relative',
                                        '&::after': isActive(item.path) ? {
                                            content: '""',
                                            position: 'absolute',
                                            bottom: -8,
                                            left: '50%',
                                            transform: 'translateX(-50%)',
                                            width: '30px',
                                            height: '3px',
                                            backgroundColor: '#667eea',
                                            borderRadius: '2px',
                                        } : {}
                                    }}
                                >
                                    {item.text}
                                </Button>
                            ))}
                        </Box>

                        {/* Mobile Menu Icon */}
                        <IconButton
                            onClick={handleDrawerToggle}
                            sx={{
                                display: { xs: 'flex', sm: 'none' },
                                color: "#667eea",
                                '&:hover': {
                                    backgroundColor: "rgba(102, 126, 234, 0.1)",
                                }
                            }}
                            aria-label="menu"
                        >
                            <MenuIcon />
                        </IconButton>
                    </Box>
                </AppBar>
            </Slide>

            {/* Mobile Drawer */}
            <Drawer
                anchor="right"
                open={mobileOpen}
                onClose={handleDrawerToggle}
                sx={{
                    display: { xs: 'block', sm: 'none' },
                    '& .MuiDrawer-paper': {
                        width: '280px',
                        boxSizing: 'border-box',
                    },
                }}
            >
                {drawer}
            </Drawer>

            {/* Spacer */}
            <Box sx={{ height: { xs: '64px', sm: '72px' } }} />
        </>
    );
}

export default Navbar;