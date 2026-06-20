import { useState } from "react";
import {
    Box,
    Paper,
    TextField,
    Typography,
    Button,
    Link,
    CircularProgress,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    InputAdornment,
} from "@mui/material";
import VerifiedIcon from "@mui/icons-material/Verified";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import API from "../../api/API";

function Register() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
    });

    const [loading, setLoading] = useState(false);
    const [otpLoading, setOtpLoading] = useState(false);
    const [otpOpen, setOtpOpen] = useState(false);
    const [otp, setOtp] = useState("");
    const [emailVerified, setEmailVerified] = useState(false);

    const navigate = useNavigate();


    const handleChange = (e) => {
        setFormData((prev) => ({
            ...prev,
            [e.target.name]: e.target.value,
        }));

        if (e.target.name === "email") {
            setEmailVerified(false);
        }
    };

    const handleSendOtp = async () => {
        if (!formData.email) {
            alert("Please enter email first");
            return;
        }

        try {
            setOtpLoading(true);

            const response = await API.post("/otp/send-otp", {
                email: formData.email,
            });

            alert(response.data.message);

            setOtpOpen(true);
        } catch (error) {
            alert(
                error.response?.data?.message ||
                "Failed to send OTP"
            );
        } finally {
            setOtpLoading(false);
        }
    };

    const handleVerifyOtp = async () => {
        try {
            const response = await API.post("/otp/verify-otp", {
                email: formData.email,
                otp,
            });

            alert(response.data.message);

            setEmailVerified(true);
            setOtpOpen(false);
            setOtp("");
        } catch (error) {
            alert(
                error.response?.data?.message ||
                "Invalid OTP"
            );
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!emailVerified) {
            alert("Please verify your email first");
            return;
        }

        if (formData.password !== formData.confirmPassword) {
            alert("Passwords do not match");
            return;
        }

        try {
            setLoading(true);

            const response = await API.post("/auth/register", {
                name: formData.name,
                email: formData.email,
                password: formData.password,
            });

            alert(response.data.message);

            setFormData({
                name: "",
                email: "",
                password: "",
                confirmPassword: "",
            });

            navigate("/login");
        } catch (error) {
            alert(
                error.response?.data?.message ||
                "Registration failed"
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <Box
            sx={{
                minHeight: "90vh",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                bgcolor: "#f5f5f5",
                px: 2,
            }}
        >
            <Paper
                elevation={3}
                sx={{
                    p: 4,
                    width: "100%",
                    maxWidth: 500,
                    borderRadius: 3,
                }}
            >
                <Typography
                    variant="h4"
                    align="center"
                    fontWeight="bold"
                    gutterBottom
                >
                    Create Account
                </Typography>

                <Typography
                    variant="body2"
                    align="center"
                    color="text.secondary"
                    sx={{ mb: 3 }}
                >
                    Register to get started
                </Typography>

                <form onSubmit={handleSubmit}>
                    <TextField
                        fullWidth
                        label="Full Name"
                        name="name"
                        margin="normal"
                        value={formData.name}
                        onChange={handleChange}
                        required
                    />

                    <Box
                        sx={{
                            display: "flex",
                            gap: 1,
                            alignItems: "center",
                            mt: 2,
                        }}
                    >
                        <TextField
                            fullWidth
                            label="Email Address"
                            name="email"
                            type="email"
                            value={formData.email}
                            onChange={handleChange}
                            disabled={emailVerified}
                            required
                            InputProps={{
                                endAdornment: emailVerified && (
                                    <InputAdornment position="end">
                                        <VerifiedIcon color="success" />
                                    </InputAdornment>
                                ),
                            }}
                        />

                        <Button
                            variant="outlined"
                            onClick={handleSendOtp}
                            disabled={
                                !formData.email ||
                                emailVerified ||
                                otpLoading
                            }
                            sx={{ height: 56, minWidth: 110 }}
                        >
                            {otpLoading ? (
                                <CircularProgress size={20} />
                            ) : emailVerified ? (
                                "Verified"
                            ) : (
                                "Verify"
                            )}
                        </Button>
                    </Box>

                    <TextField
                        fullWidth
                        label="Password"
                        name="password"
                        type="password"
                        margin="normal"
                        value={formData.password}
                        onChange={handleChange}
                        required
                    />

                    <TextField
                        fullWidth
                        label="Confirm Password"
                        name="confirmPassword"
                        type="password"
                        margin="normal"
                        value={formData.confirmPassword}
                        onChange={handleChange}
                        required
                    />

                    <Button
                        fullWidth
                        variant="contained"
                        size="large"
                        type="submit"
                        disabled={!emailVerified || loading}
                        sx={{ mt: 3 }}
                    >
                        {loading ? (
                            <CircularProgress
                                size={24}
                                color="inherit"
                            />
                        ) : (
                            "Register"
                        )}
                    </Button>
                </form>

                <Typography
                    align="center"
                    sx={{ mt: 3 }}
                >
                    Already have an account?{" "}
                    <Link
                        component={RouterLink}
                        to="/login"
                        underline="hover"
                    >
                        Login
                    </Link>
                </Typography>
            </Paper>

            {/* otp component */}
            <Dialog
                open={otpOpen}
                onClose={() => setOtpOpen(false)}
                maxWidth="xs"
                fullWidth
            >
                <DialogTitle>
                    Verify Your Email
                </DialogTitle>

                <DialogContent>
                    <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{ mb: 2 }}
                    >
                        Enter the OTP sent to:
                        <br />
                        <strong>{formData.email}</strong>
                    </Typography>

                    <TextField
                        fullWidth
                        label="Enter OTP"
                        value={otp}
                        onChange={(e) => setOtp(e.target.value)}
                        margin="normal"
                    />
                </DialogContent>

                <DialogActions>
                    <Button
                        onClick={() => setOtpOpen(false)}
                    >
                        Cancel
                    </Button>

                    <Button
                        variant="contained"
                        onClick={handleVerifyOtp}
                    >
                        Verify OTP
                    </Button>
                </DialogActions>
            </Dialog>
        </Box>
    );
}

export default Register;